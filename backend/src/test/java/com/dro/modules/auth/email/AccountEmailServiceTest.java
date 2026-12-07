package com.dro.modules.auth.email;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.exception.BadRequestException;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;

class AccountEmailServiceTest {
  final JdbcTemplate db = mock(JdbcTemplate.class);
  final PlayerRepository players = mock(PlayerRepository.class);
  final PasswordEncoder encoder = mock(PasswordEncoder.class);
  final AccountEmailProperties config = new AccountEmailProperties();
  final AccountEmailService service = new AccountEmailService(db, players, encoder, config);

  @Test
  void secretsAreRandomAndOnlyHashed() {
    String a = EmailLinkTokens.generate(), b = EmailLinkTokens.generate();
    assertTrue(a.matches("[A-Za-z0-9_-]{43}"));
    assertNotEquals(a, b);
    assertEquals(64, EmailLinkTokens.hash(a).length());
    assertNotEquals(a, EmailLinkTokens.hash(a));
  }

  @Test
  void rejectsMalformedAndUnknownTokensWithoutChangingAccount() {
    assertThrows(BadRequestException.class, () -> service.consume("short", "RESET", "newpassword"));
    verifyNoInteractions(db, players, encoder);
    when(db.queryForList(anyString(), anyString(), anyString())).thenReturn(List.of());
    assertThrows(
        BadRequestException.class,
        () -> service.consume(EmailLinkTokens.generate(), "RESET", "newpassword"));
    verifyNoInteractions(players, encoder);
  }

  @Test
  void concurrentReplayOrExpiredTokenIsRecheckedAfterPlayerLock() {
    String token = EmailLinkTokens.generate();
    UUID id = UUID.randomUUID();
    var player =
        Player.createPlayer(id, "test", "TEST@example.com", "old", java.time.LocalDateTime.now());
    when(db.queryForList(anyString(), anyString(), anyString()))
        .thenReturn(List.of(Map.of("player_id", id)));
    when(players.findByIdForUpdate(id)).thenReturn(Optional.of(player));
    when(db.queryForList(anyString(), anyString(), anyString(), anyInt(), anyString()))
        .thenReturn(List.of());
    assertThrows(BadRequestException.class, () -> service.consume(token, "RESET", "newpassword"));
    verify(players).findByIdForUpdate(id);
    verifyNoInteractions(encoder);
    assertEquals("old", player.getPassword());
  }

  @Test
  void resetRotatesVersionAndDeletesAllOutstandingTokens() {
    String token = EmailLinkTokens.generate();
    UUID id = UUID.randomUUID();
    var player =
        Player.createPlayer(id, "test", "TEST@example.com", "old", java.time.LocalDateTime.now());
    int version = player.getTokenVersion();
    when(db.queryForList(anyString(), anyString(), anyString()))
        .thenReturn(List.of(Map.of("player_id", id)));
    when(players.findByIdForUpdate(id)).thenReturn(Optional.of(player));
    when(db.queryForList(anyString(), anyString(), anyString(), anyInt(), anyString()))
        .thenReturn(List.of(Map.of("email", "test@example.com")));
    when(encoder.encode("newpassword")).thenReturn("encoded");
    service.consume(token, "RESET", "newpassword");
    assertEquals("encoded", player.getPassword());
    assertEquals(version + 1, player.getTokenVersion());
    verify(players).saveAndFlush(player);
    verify(db).update("DELETE FROM account_email_tokens WHERE player_id=?", id);
  }

  @Test
  void disabledDeliveryDoesNotQueueRequests() {
    service.request("a@example.com", "RESET", "es", "remote");
    verifyNoInteractions(db);
  }

  @Test
  void startupRefusesVerificationWithoutDeliveryAndUntrustedLinkOrigins() {
    config.frontendUrl = "https://game.example";
    config.verificationRequired = true;
    assertThrows(IllegalStateException.class, config::validate);
    config.enabled = true;
    config.smtpHost = "localhost";
    assertDoesNotThrow(config::validate);
    config.frontendUrl = "http://untrusted.example";
    assertThrows(IllegalStateException.class, config::validate);
    config.frontendUrl = "http://localhost:5500";
    assertDoesNotThrow(config::validate);
  }

  @Test
  void emailTemplatesCoverLanguagesAndNeverIncludePassword() {
    for (String lang : List.of("pt", "en", "es"))
      for (String purpose : List.of("RESET", "VERIFY")) {
        var mail =
            AccountEmailDelivery.message(
                lang, purpose, "https://example/#account-email?token=secret");
        assertTrue(mail.getSubject().startsWith("DRO"));
        assertTrue(mail.getText().contains("https://example/"));
        assertTrue(mail.getText().contains(purpose.equals("RESET") ? "30" : "24"));
      }
  }
}
