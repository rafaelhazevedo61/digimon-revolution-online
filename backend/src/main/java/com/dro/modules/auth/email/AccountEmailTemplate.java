package com.dro.modules.auth.email;

/** Table-based, inline-styled email; no external images, scripts or tracking. */
final class AccountEmailTemplate {
  private AccountEmailTemplate() {}

  static String html(String language, String purpose, String url) {
    boolean reset = "RESET".equals(purpose);
    String lang = "en".equals(language) ? "en" : "es".equals(language) ? "es" : "pt";
    String[] copy = switch (lang) {
      case "en" -> new String[] {
        reset ? "ACCOUNT SECURITY" : "WELCOME, TAMER",
        reset ? "A fresh start for your account." : "Your next adventure starts here.",
        reset ? "We received a request to reset your password. Use the button below to choose a new password and regain access to your account." : "You are one step away from exploring the Digital World. Confirm your email to complete this step of your registration in Digimon Revolution Online.",
        reset ? "Set new password" : "Confirm my email",
        reset ? "Valid for 30 minutes · Single use" : "Valid for 24 hours · Single use",
        "If the button does not work, copy and paste this link into your browser:",
        reset ? "Did not request a password reset? Ignore this email. Your password will stay the same." : "Did not create this account? You can safely ignore this email.",
        "Automatic account security message. Never share this link."
      };
      case "es" -> new String[] {
        reset ? "SEGURIDAD DE LA CUENTA" : "BIENVENIDO, ENTRENADOR",
        reset ? "Un nuevo comienzo para tu cuenta." : "Tu próxima aventura empieza aquí.",
        reset ? "Recibimos una solicitud para restablecer tu contraseña. Usa el botón para elegir una nueva contraseña y recuperar el acceso a tu cuenta." : "Estás a un paso de explorar el Mundo Digital. Confirma tu correo para completar este paso de tu registro en Digimon Revolution Online.",
        reset ? "Establecer nueva contraseña" : "Confirmar mi correo",
        reset ? "Válido durante 30 minutos · Un solo uso" : "Válido durante 24 horas · Un solo uso",
        "Si el botón no funciona, copia y pega este enlace en tu navegador:",
        reset ? "¿No solicitaste restablecer tu contraseña? Ignora este correo. Tu contraseña seguirá siendo la misma." : "¿No creaste esta cuenta? Puedes ignorar este correo.",
        "Mensaje automático de seguridad. Nunca compartas este enlace."
      };
      default -> new String[] {
        reset ? "SEGURANÇA DA CONTA" : "BOAS-VINDAS, TREINADOR",
        reset ? "Um novo começo para sua conta." : "Sua próxima aventura começa aqui.",
        reset ? "Recebemos uma solicitação para redefinir sua senha. Use o botão abaixo para escolher uma nova senha e recuperar o acesso à sua conta." : "Você está a um passo de explorar o Mundo Digital. Confirme seu e-mail para concluir esta etapa do seu cadastro no Digimon Revolution Online.",
        reset ? "Definir nova senha" : "Confirmar meu e-mail",
        reset ? "Válido por 30 minutos · Uso único" : "Válido por 24 horas · Uso único",
        "Se o botão não funcionar, copie e cole este link no navegador:",
        reset ? "Não solicitou a redefinição? Ignore este e-mail. Sua senha continuará a mesma." : "Não criou esta conta? Você pode ignorar este e-mail com segurança.",
        "Mensagem automática de segurança da conta. Nunca compartilhe este link."
      };
    };
    String link = escape(url);
    return """
        <!doctype html><html lang="%s"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="light"></head>
        <body style="margin:0;padding:0;background-color:#080e1c;font-family:Arial,Helvetica,sans-serif;color:#e2e8f0;">
        <div style="display:none;font-size:1px;color:#080e1c;max-height:0;overflow:hidden;mso-hide:all;">%s</div>
        <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0" bgcolor="#080e1c"><tr><td align="center" style="padding:32px 12px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%%;max-width:600px;">
        <tr><td style="padding:0 8px 22px;color:#94a3b8;font-size:11px;letter-spacing:3px;font-weight:bold;">DIGIMON REVOLUTION ONLINE</td></tr>
        <tr><td style="height:5px;background-color:#22d3ee;background-image:linear-gradient(90deg,#22d3ee,#2563eb);font-size:1px;line-height:5px;">&nbsp;</td></tr>
        <tr><td bgcolor="#111c30" style="padding:32px 28px 26px;border:1px solid #263650;border-bottom:0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="#22d3ee" style="padding:10px 14px;color:#081222;font-size:28px;font-weight:900;letter-spacing:-1px;">DRO<span style="color:#1d4ed8;">›</span></td></tr></table>
        <p style="margin:26px 0 12px;color:#67e8f9;font-size:11px;line-height:18px;letter-spacing:2px;font-weight:bold;">%s</p>
        <h1 style="margin:0;color:#ffffff;font-size:30px;line-height:38px;font-weight:800;">%s</h1>
        <p style="margin:18px 0 0;color:#cbd5e1;font-size:16px;line-height:26px;">%s</p>
        </td></tr>
        <tr><td bgcolor="#111c30" style="padding:8px 28px 28px;border-left:1px solid #263650;border-right:1px solid #263650;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="#0891b2" style="border-radius:8px;background-color:#0891b2;"><a href="%s" style="display:inline-block;padding:17px 25px;border:1px solid #22d3ee;border-radius:8px;color:#ffffff;text-decoration:none;font-size:16px;font-weight:bold;line-height:22px;">%s&nbsp; &#8594;</a></td></tr></table>
        <p style="margin:16px 0 0;color:#94a3b8;font-size:12px;line-height:20px;">%s</p>
        </td></tr>
        <tr><td bgcolor="#0d1627" style="padding:24px 28px;border:1px solid #263650;border-top:1px solid #263650;">
        <p style="margin:0 0 10px;color:#94a3b8;font-size:12px;line-height:20px;">%s</p>
        <p style="margin:0;font-size:12px;line-height:20px;word-break:break-all;overflow-wrap:anywhere;"><a href="%s" style="color:#67e8f9;text-decoration:underline;word-break:break-all;">%s</a></p>
        </td></tr>
        <tr><td style="padding:24px 8px 0;color:#94a3b8;font-size:12px;line-height:20px;">%s</td></tr>
        <tr><td style="padding:16px 8px 0;color:#64748b;font-size:11px;line-height:18px;">%s<br><strong style="color:#94a3b8;">DRO · Digimon Revolution Online</strong></td></tr>
        </table></td></tr></table></body></html>
        """.formatted(lang, escape(copy[1]), escape(copy[0]), escape(copy[1]), escape(copy[2]), link, escape(copy[3]), escape(copy[4]), escape(copy[5]), link, link, escape(copy[6]), escape(copy[7]));
  }

  private static String escape(String value) {
    return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
  }
}
