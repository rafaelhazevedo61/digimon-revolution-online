package com.dro.modules.auth.email;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import java.util.*;
import java.util.function.Consumer;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.transaction.TransactionStatus;
import org.springframework.transaction.support.TransactionTemplate;

class AccountEmailDeliveryTest {
  @Test
  void deliveryPersistsHashAndSendsSecretOnlyToRecipient() {
    JdbcTemplate db = mock(JdbcTemplate.class);
    PlayerRepository players = mock(PlayerRepository.class);
    TransactionTemplate tx = mock(TransactionTemplate.class);
    AccountEmailProperties config = new AccountEmailProperties();
    config.enabled = true;
    config.frontendUrl = "https://game.example";
    config.from = "noreply@example.com";
    @SuppressWarnings("unchecked")
    ObjectProvider<JavaMailSender> provider = mock(ObjectProvider.class);
    JavaMailSender sender = mock(JavaMailSender.class);
    when(provider.getObject()).thenReturn(sender);
    when(sender.createMimeMessage()).thenReturn(new jakarta.mail.internet.MimeMessage(jakarta.mail.Session.getInstance(new java.util.Properties())));
    UUID job = UUID.randomUUID(), id = UUID.randomUUID();
    var player =
        Player.createPlayer(
            id, "tamer", "person@example.com", "encoded-password", java.time.LocalDateTime.now());
    when(db.queryForList(
            "SELECT id FROM account_email_queue WHERE available_at<=CURRENT_TIMESTAMP AND"
                + " attempts<5 ORDER BY created_at LIMIT 10"))
        .thenReturn(List.of(Map.of("id", job)));
    when(db.queryForList("SELECT email FROM account_email_queue WHERE id=?", job))
        .thenReturn(List.of(Map.of("email", "person@example.com")));
    when(db.queryForList("SELECT id FROM players WHERE lower(trim(email))=?", "person@example.com"))
        .thenReturn(List.of(Map.of("id", id)));
    when(players.findByIdForUpdate(id)).thenReturn(Optional.of(player));
    when(db.queryForList(
            "SELECT * FROM account_email_queue WHERE id=? FOR UPDATE SKIP LOCKED", job))
        .thenReturn(List.of(Map.of("purpose", "RESET", "language", "en")));
    doAnswer(
            inv -> {
              Consumer<TransactionStatus> callback = inv.getArgument(0);
              callback.accept(mock(TransactionStatus.class));
              return null;
            })
        .when(tx)
        .executeWithoutResult(any());
    new AccountEmailDelivery(db, players, tx, config, provider).deliver();
    ArgumentCaptor<jakarta.mail.internet.MimeMessage> mail = ArgumentCaptor.forClass(jakarta.mail.internet.MimeMessage.class);
    verify(sender).send(mail.capture());
    String raw;
    try {
      assertEquals("person@example.com", mail.getValue().getAllRecipients()[0].toString());
      var outer = (jakarta.mail.Multipart) mail.getValue().getContent();
      var related = (jakarta.mail.Multipart) outer.getBodyPart(0).getContent();
      var alternative = (jakarta.mail.Multipart) related.getBodyPart(0).getContent();
      String plain = (String) alternative.getBodyPart(0).getContent();
      String html = (String) alternative.getBodyPart(1).getContent();
      assertFalse(plain.contains("encoded-password"));
      assertTrue(html.contains("Set new password"));
      raw = plain.split("&token=")[1].split("&")[0];
      assertTrue(html.contains("&amp;token=" + raw));
    } catch (Exception failure) { throw new AssertionError(failure); }
    assertTrue(raw.matches("[A-Za-z0-9_-]{43}"));
    verify(db)
        .update(
            eq(
                "INSERT INTO"
                    + " account_email_tokens(token_hash,player_id,email,purpose,token_version,expires_at)"
                    + " VALUES(?,?,?,?,?,CURRENT_TIMESTAMP+CAST(? AS interval))"),
            eq(EmailLinkTokens.hash(raw)),
            eq(id),
            eq("person@example.com"),
            eq("RESET"),
            eq(0),
            eq("30 minutes"));
    verify(db).update("DELETE FROM account_email_queue WHERE id=?", job);
  }

  @Test
  void deliveryFailureSchedulesRetryWithoutDroppingQueue() {
    JdbcTemplate db = mock(JdbcTemplate.class);
    TransactionTemplate tx = mock(TransactionTemplate.class);
    AccountEmailProperties config = new AccountEmailProperties();
    config.enabled = true;
    UUID id = UUID.randomUUID();
    when(db.queryForList(anyString())).thenReturn(List.of(Map.of("id", id)));
    doThrow(new RuntimeException("sensitive SMTP details")).when(tx).executeWithoutResult(any());
    @SuppressWarnings("unchecked")
    ObjectProvider<JavaMailSender> provider = mock(ObjectProvider.class);
    new AccountEmailDelivery(db, mock(PlayerRepository.class), tx, config, provider).deliver();
    verify(db)
        .update(
            "UPDATE account_email_queue SET"
                + " attempts=attempts+1,available_at=CURRENT_TIMESTAMP+INTERVAL '2 minutes' WHERE"
                + " id=?",
            id);
    verifyNoInteractions(provider);
  }
}
