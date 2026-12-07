package com.dro.modules.auth.email;

import com.dro.modules.player.infra.PlayerRepository;
import jakarta.annotation.PostConstruct;
import java.util.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

/** Queue contains no link secrets: raw tokens exist only in memory and outgoing email. */
@Component
public class AccountEmailDelivery {
  private static final Logger log = LoggerFactory.getLogger(AccountEmailDelivery.class);
  private final JdbcTemplate db;
  private final PlayerRepository players;
  private final TransactionTemplate tx;
  private final AccountEmailProperties config;
  private final ObjectProvider<JavaMailSender> senders;

  public AccountEmailDelivery(
      JdbcTemplate db,
      PlayerRepository players,
      TransactionTemplate tx,
      AccountEmailProperties config,
      ObjectProvider<JavaMailSender> senders) {
    this.db = db;
    this.players = players;
    this.tx = tx;
    this.config = config;
    this.senders = senders;
  }

  @PostConstruct
  void validate() {
    if (config.enabled && senders.getIfAvailable() == null)
      throw new IllegalStateException("Enabled account email requires spring.mail.host");
  }

  @Scheduled(fixedDelayString = "${dro.account-email.poll-ms:10000}")
  public void deliver() {
    if (!config.enabled) return;
    var jobs =
        db.queryForList(
            "SELECT id FROM account_email_queue WHERE available_at<=CURRENT_TIMESTAMP AND"
                + " attempts<5 ORDER BY created_at LIMIT 10");
    for (var job : jobs) {
      UUID id = (UUID) job.get("id");
      try {
        tx.executeWithoutResult(ignored -> send(id));
      } catch (RuntimeException failure) {
        log.warn(
            "Account email delivery failed; retry scheduled ({})",
            failure.getClass().getSimpleName());
        db.update(
            "UPDATE account_email_queue SET"
                + " attempts=attempts+1,available_at=CURRENT_TIMESTAMP+INTERVAL '2 minutes' WHERE"
                + " id=?",
            id);
      }
    }
  }

  private void send(UUID id) {
    var initial = db.queryForList("SELECT email FROM account_email_queue WHERE id=?", id);
    if (initial.isEmpty()) return;
    String address = (String) initial.get(0).get("email");
    var candidates = db.queryForList("SELECT id FROM players WHERE lower(trim(email))=?", address);
    if (candidates.size() != 1) {
      db.update("DELETE FROM account_email_queue WHERE id=?", id);
      return;
    }
    var player = players.findByIdForUpdate((UUID) candidates.get(0).get("id")).orElseThrow();
    var locked =
        db.queryForList("SELECT * FROM account_email_queue WHERE id=? FOR UPDATE SKIP LOCKED", id);
    if (locked.isEmpty()) return;
    if (!AccountEmailService.normalize(player.getEmail()).equals(address)) {
      db.update("DELETE FROM account_email_queue WHERE id=?", id);
      return;
    }
    var job = locked.get(0);
    String purpose = (String) job.get("purpose");
    if ("VERIFY".equals(purpose)
        && Boolean.TRUE.equals(
            db.queryForObject(
                "SELECT EXISTS(SELECT 1 FROM account_email_state WHERE player_id=? AND email=? AND"
                    + " verified_at IS NOT NULL)",
                Boolean.class,
                player.getId(),
                address))) {
      db.update("DELETE FROM account_email_queue WHERE id=?", id);
      return;
    }
    String raw = EmailLinkTokens.generate();
    db.update(
        "DELETE FROM account_email_tokens WHERE player_id=? AND purpose=?",
        player.getId(),
        purpose);
    db.update(
        "INSERT INTO"
            + " account_email_tokens(token_hash,player_id,email,purpose,token_version,expires_at)"
            + " VALUES(?,?,?,?,?,CURRENT_TIMESTAMP+CAST(? AS interval))",
        EmailLinkTokens.hash(raw),
        player.getId(),
        address,
        purpose,
        player.getTokenVersion(),
        "RESET".equals(purpose) ? "30 minutes" : "24 hours");
    String url =
        config.frontendUrl.replaceAll("/$", "")
            + "/#account-email?mode="
            + ("RESET".equals(purpose) ? "reset" : "verify")
            + "&token="
            + raw
            + "&lang="
            + job.get("language");
    SimpleMailMessage mail = message((String) job.get("language"), purpose, url);
    var sender = senders.getObject();
    var mime = sender.createMimeMessage();
    try {
      MimeMessageHelper helper = new MimeMessageHelper(mime, true, "UTF-8");
      helper.setFrom(config.from);
      helper.setTo(address);
      helper.setSubject(mail.getSubject());
      helper.setText(mail.getText(), AccountEmailTemplate.html((String) job.get("language"), purpose, url));
      sender.send(mime);
    } catch (jakarta.mail.MessagingException failure) {
      throw new IllegalStateException("Could not compose account email", failure);
    }
    db.update("DELETE FROM account_email_queue WHERE id=?", id);
  }

  static SimpleMailMessage message(String language, String purpose, String url) {
    boolean reset = "RESET".equals(purpose);
    String subject =
        switch (language) {
          case "en" -> reset ? "Reset your password" : "Confirm your email";
          case "es" -> reset ? "Restablece tu contraseña" : "Confirma tu correo";
          default -> reset ? "Redefina sua senha" : "Confirme seu e-mail";
        };
    String body =
        switch (language) {
          case "en" ->
              "Use the link below. It can be used once and expires in "
                  + (reset ? "30 minutes" : "24 hours")
                  + ". If you did not request this, ignore this email.";
          case "es" ->
              "Usa el enlace siguiente. Es de un solo uso y caduca en "
                  + (reset ? "30 minutos" : "24 horas")
                  + ". Si no lo solicitaste, ignora este correo.";
          default ->
              "Use o link abaixo. Ele só pode ser usado uma vez e expira em "
                  + (reset ? "30 minutos" : "24 horas")
                  + ". Se não solicitou, ignore este e-mail.";
        };
    SimpleMailMessage mail = new SimpleMailMessage();
    mail.setSubject("DRO — " + subject);
    mail.setText(body + "\n\n" + url);
    return mail;
  }

  @Scheduled(fixedDelayString = "${dro.account-email.cleanup-ms:3600000}")
  public void cleanup() {
    db.update("DELETE FROM account_email_tokens WHERE expires_at<CURRENT_TIMESTAMP");
    db.update(
        "DELETE FROM account_email_queue WHERE created_at<CURRENT_TIMESTAMP-INTERVAL '1 day'");
    db.update(
        "DELETE FROM account_email_rate WHERE window_start<CURRENT_TIMESTAMP-INTERVAL '1 day'");
  }
}
