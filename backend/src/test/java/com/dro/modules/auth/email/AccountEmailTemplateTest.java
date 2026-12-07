package com.dro.modules.auth.email;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class AccountEmailTemplateTest {
  @Test void rendersBothPurposesInAllLanguagesWithSameActionAndFallbackLink() {
    String url="https://example.invalid/#account-email?token=EXAMPLE&lang=pt";
    for(String lang:new String[]{"pt","en","es"})for(String purpose:new String[]{"VERIFY","RESET"}) {
      String html=AccountEmailTemplate.html(lang,purpose,url);
      assertTrue(html.contains("lang=\""+lang+"\""));
      assertTrue(html.contains("Digimon Revolution Online"));
      assertEquals(2,html.split("href=\"https://example.invalid/#account-email\\?token=EXAMPLE&amp;lang=pt\"",-1).length-1);
      assertTrue(html.contains(purpose.equals("RESET")?"30":"24"));
      assertFalse(html.contains("<script"));assertFalse(html.contains("<img"));
    }
  }
  @Test void escapesActionUrlBeforePuttingItInHtml() {
    String html=AccountEmailTemplate.html("pt","VERIFY","https://example.invalid/?x=\"<tag>&");
    assertTrue(html.contains("&quot;&lt;tag&gt;&amp;"));assertFalse(html.contains("<tag>"));
  }
}
