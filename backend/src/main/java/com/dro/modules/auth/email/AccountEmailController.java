package com.dro.modules.auth.email;

import com.dro.shared.util.TokenExtractor;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
public class AccountEmailController {
  private final AccountEmailService service;

  public AccountEmailController(AccountEmailService service) {
    this.service = service;
  }

  public record EmailRequest(@NotBlank @Email @Size(max = 320) String email) {}

  public record LinkRequest(@NotBlank @Size(max = 100) String token) {}

  public record ResetRequest(
      @NotBlank @Size(max = 100) String token,
      @NotBlank @Size(min = 8, max = 60) String password) {}

  @GetMapping("/auth/email/config")
  public Map<String, Boolean> config() {
    return Map.of("enabled", service.deliveryEnabled());
  }

  @PostMapping("/auth/password/forgot")
  public Map<String, Boolean> forgot(
      @Valid @RequestBody EmailRequest body, HttpServletRequest request) {
    return request(body, "RESET", request);
  }

  @PostMapping("/auth/email/resend")
  public Map<String, Boolean> resend(
      @Valid @RequestBody EmailRequest body, HttpServletRequest request) {
    return request(body, "VERIFY", request);
  }

  private Map<String, Boolean> request(
      EmailRequest body, String purpose, HttpServletRequest request) {
    service.request(
        body.email(), purpose, request.getHeader("Accept-Language"), request.getRemoteAddr());
    return Map.of("accepted", true);
  }

  @PostMapping("/auth/password/reset")
  public Map<String, Boolean> reset(@Valid @RequestBody ResetRequest body) {
    service.consume(body.token(), "RESET", body.password());
    return Map.of("completed", true);
  }

  @PostMapping("/auth/email/verify")
  public Map<String, Boolean> verify(@Valid @RequestBody LinkRequest body) {
    service.consume(body.token(), "VERIFY", null);
    return Map.of("completed", true);
  }

  @GetMapping("/players/me/email-status")
  public Map<String, Object> status(@RequestHeader("Authorization") String auth) {
    return service.status(TokenExtractor.extractPlayerId(auth));
  }
}
