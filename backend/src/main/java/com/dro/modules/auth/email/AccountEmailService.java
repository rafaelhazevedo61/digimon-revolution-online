package com.dro.modules.auth.email;

import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.exception.BadRequestException;
import com.dro.shared.exception.ForbiddenException;
import java.util.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AccountEmailService {
  private final JdbcTemplate db;
  private final PlayerRepository players;
  private final PasswordEncoder encoder;
  private final AccountEmailProperties config;

  public AccountEmailService(
      JdbcTemplate db,
      PlayerRepository players,
      PasswordEncoder encoder,
      AccountEmailProperties config) {
    this.db = db;
    this.players = players;
    this.encoder = encoder;
    this.config = config;
  }

  @Transactional
  public void lockEmail(String email) {
    db.queryForList("SELECT pg_advisory_xact_lock(hashtextextended(?,0))", normalize(email));
  }

  public static String normalize(String email) {
    return email.trim().toLowerCase(Locale.ROOT);
  }

  @Transactional
  public void registered(Player player, String language) {
    players.flush();
    db.update(
        "INSERT INTO account_email_state(player_id,email,verification_required) VALUES(?,?,?)",
        player.getId(),
        normalize(player.getEmail()),
        config.verificationRequired);
    if (config.enabled) enqueue(player.getEmail(), "VERIFY", language);
  }

  public boolean deliveryEnabled() {
    return config.enabled;
  }

  public boolean requiredForRegistration() {
    return config.verificationRequired;
  }

  public void checkLogin(Player player) {
    if (blocked(player.getId())) throw new ForbiddenException("EMAIL_VERIFICATION_REQUIRED");
  }

  public boolean blocked(UUID id) {
    return Boolean.TRUE.equals(
        db.queryForObject(
            "SELECT EXISTS(SELECT 1 FROM account_email_state s JOIN players p ON p.id=s.player_id"
                + " WHERE s.player_id=? AND s.verification_required AND (s.verified_at IS NULL OR"
                + " s.email<>lower(trim(p.email))))",
            Boolean.class,
            id));
  }

  public Map<String, Object> status(UUID id) {
    var player = players.findById(id).orElseThrow(() -> new BadRequestException("Invalid account"));
    boolean verified =
        Boolean.TRUE.equals(
            db.queryForObject(
                "SELECT EXISTS(SELECT 1 FROM account_email_state WHERE player_id=? AND email=? AND"
                    + " verified_at IS NOT NULL)",
                Boolean.class,
                id,
                normalize(player.getEmail())));
    return Map.of(
        "email", player.getEmail(), "verified", verified, "deliveryEnabled", config.enabled);
  }

  @Transactional
  public void emailChanged(Player player) {
    // The settings flow already requires the password and rotates JWT version.
    db.update(
        "INSERT INTO account_email_state(player_id,email,verification_required) VALUES(?,?,false)"
            + " ON CONFLICT(player_id) DO UPDATE SET"
            + " email=excluded.email,verified_at=NULL,verification_required=false",
        player.getId(),
        normalize(player.getEmail()));
    db.update("DELETE FROM account_email_tokens WHERE player_id=?", player.getId());
    if (config.enabled)
      enqueue(
          player.getEmail(),
          "VERIFY",
          org.springframework.context.i18n.LocaleContextHolder.getLocale().getLanguage());
  }

  @Transactional
  public void request(String email, String purpose, String language, String remoteAddress) {
    if (!config.enabled) return;
    // Count all requests, including unknown addresses, using DB-atomic buckets across instances.
    if (!allow("ip:" + remoteAddress, 20) || !allow("email:" + normalize(email), 3)) return;
    enqueue(email, purpose, language);
  }

  private boolean allow(String key, int limit) {
    Integer hits =
        db.queryForObject(
            "INSERT INTO account_email_rate(bucket_hash) VALUES(?) ON CONFLICT(bucket_hash) DO"
                + " UPDATE SET hits=CASE WHEN"
                + " account_email_rate.window_start<CURRENT_TIMESTAMP-INTERVAL '15 minutes' THEN 1"
                + " ELSE account_email_rate.hits+1 END,window_start=CASE WHEN"
                + " account_email_rate.window_start<CURRENT_TIMESTAMP-INTERVAL '15 minutes' THEN"
                + " CURRENT_TIMESTAMP ELSE account_email_rate.window_start END RETURNING hits",
            Integer.class,
            EmailLinkTokens.hash(key));
    return hits != null && hits <= limit;
  }

  private void enqueue(String email, String purpose, String language) {
    String lang = language == null ? "pt" : language.toLowerCase(Locale.ROOT).split("[-,;]", 2)[0];
    if (!Set.of("pt", "en", "es").contains(lang)) lang = "pt";
    db.update(
        "INSERT INTO account_email_queue(id,email,purpose,language) VALUES(?,?,?,?) ON"
            + " CONFLICT(email,purpose) DO UPDATE SET"
            + " attempts=0,available_at=CURRENT_TIMESTAMP,language=excluded.language WHERE"
            + " account_email_queue.attempts>=5",
        UUID.randomUUID(),
        normalize(email),
        purpose,
        lang);
  }

  @Transactional
  public void consume(String token, String purpose, String password) {
    if (token == null || !token.matches("[A-Za-z0-9_-]{43}")) throw invalid();
    String hash = EmailLinkTokens.hash(token);
    var rows =
        db.queryForList(
            "SELECT player_id FROM account_email_tokens WHERE token_hash=? AND purpose=?",
            hash,
            purpose);
    if (rows.isEmpty()) throw invalid();
    UUID id = (UUID) rows.get(0).get("player_id");
    Player player = players.findByIdForUpdate(id).orElseThrow(AccountEmailService::invalid);
    // Lock player first, recheck token afterwards: concurrent use succeeds exactly once.
    var valid =
        db.queryForList(
            "SELECT email FROM account_email_tokens WHERE token_hash=? AND purpose=? AND"
                + " expires_at>CURRENT_TIMESTAMP AND token_version=? AND email=? FOR UPDATE",
            hash,
            purpose,
            player.getTokenVersion(),
            normalize(player.getEmail()));
    if (valid.isEmpty()) throw invalid();
    if ("RESET".equals(purpose)) {
      if (password == null || password.length() < 8 || password.length() > 60)
        throw new BadRequestException("A senha deve ter entre 8 e 60 caracteres.");
      player.setPassword(encoder.encode(password));
      player.incrementTokenVersion();
      players.saveAndFlush(player);
      db.update("DELETE FROM account_email_tokens WHERE player_id=?", id);
    } else {
      db.update(
          "INSERT INTO account_email_state(player_id,email,verified_at)"
              + " VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(player_id) DO UPDATE SET"
              + " email=excluded.email,verified_at=CURRENT_TIMESTAMP",
          id,
          normalize(player.getEmail()));
      db.update("DELETE FROM account_email_tokens WHERE player_id=? AND purpose='VERIFY'", id);
    }
    db.update(
        "DELETE FROM account_email_queue WHERE email=? AND purpose=?",
        normalize(player.getEmail()),
        purpose);
  }

  private static BadRequestException invalid() {
    return new BadRequestException("EMAIL_LINK_INVALID");
  }
}
