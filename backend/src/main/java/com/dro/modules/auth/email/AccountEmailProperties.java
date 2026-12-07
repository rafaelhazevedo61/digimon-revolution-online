package com.dro.modules.auth.email;

import jakarta.annotation.PostConstruct;
import java.net.URI;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AccountEmailProperties {
  @Value("${dro.account-email.enabled:false}")
  boolean enabled;

  @Value("${dro.account-email.verification-required:false}")
  boolean verificationRequired;

  @Value("${dro.account-email.frontend-url:http://localhost:5500}")
  String frontendUrl;

  @Value("${dro.account-email.from:noreply@localhost}")
  String from;

  @Value("${spring.mail.host:}")
  String smtpHost;

  @PostConstruct
  void validate() {
    if (verificationRequired && !enabled)
      throw new IllegalStateException("Email verification requires email delivery to be enabled");
    if (enabled && (smtpHost == null || smtpHost.isBlank()))
      throw new IllegalStateException("Enabled account email requires an SMTP host");
    URI uri = URI.create(frontendUrl);
    boolean local = "localhost".equals(uri.getHost()) || "127.0.0.1".equals(uri.getHost());
    if (uri.getHost() == null
        || uri.getUserInfo() != null
        || uri.getFragment() != null
        || uri.getQuery() != null
        || !("https".equals(uri.getScheme()) || local && "http".equals(uri.getScheme())))
      throw new IllegalStateException(
          "Account email frontend URL must be HTTPS (HTTP allowed only on localhost)");
  }
}
