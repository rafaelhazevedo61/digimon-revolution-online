package com.dro.modules.vippacks;

import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.player.domain.*;
import com.dro.shared.security.*;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import java.time.Instant;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class VipOrderControllerTest {
 final VipOrderService service=mock(VipOrderService.class);
 final UUID player=UUID.randomUUID(),order=UUID.randomUUID();
 String token(UUID id){return JwtTokenCodec.create(Map.of("sub",id.toString(),"iss",JwtSettings.getIssuer(),"exp",Instant.now().plusSeconds(3600).getEpochSecond()),JwtSettings.getSecret());}
 @Test void playerEndpointsAlwaysUseAuthenticatedOwner()throws Exception{
  var mvc=MockMvcBuilders.standaloneSetup(new VipOrderController(service)).build();String auth=token(player);
  mvc.perform(get("/players/me/vip/orders").header("Authorization",auth)).andExpect(status().isOk());verify(service).list(player,0);
  mvc.perform(post("/players/me/vip/orders/"+order+"/payment-submitted").header("Authorization",auth)).andExpect(status().isOk());verify(service).submit(player,order);
  mvc.perform(post("/players/me/vip/orders/"+order+"/cancel").header("Authorization",auth)).andExpect(status().isOk());verify(service).cancel(player,order);
 }
 @Test void orderCreateRejectsMissingPriceAndRequestId()throws Exception{
  var mvc=MockMvcBuilders.standaloneSetup(new VipOrderController(service)).build();mvc.perform(post("/players/me/vip/orders").header("Authorization",token(player)).contentType("application/json").content("{\"packCode\":\"VIP_PACK_MEGA\"}")).andExpect(status().isBadRequest());verifyNoInteractions(service);
 }
 @Test void commonPlayerCannotListApproveOrCancelAdminOrders()throws Exception{
  var players=mock(PlayerRepository.class);var account=mock(Player.class);when(account.getUserType()).thenReturn(UserType.PLAYER);when(players.findById(player)).thenReturn(Optional.of(account));
  var mvc=MockMvcBuilders.standaloneSetup(new AdminVipOrderController(service)).addInterceptors(new AdminAuthInterceptor(players)).build();String auth=token(player);
  mvc.perform(get("/admin/vip-orders").header("Authorization",auth)).andExpect(status().isForbidden());
  mvc.perform(post("/admin/vip-orders/"+order+"/approve").header("Authorization",auth).contentType("application/json").content("{\"paymentReference\":\"TXID-1\"}")).andExpect(status().isForbidden());
  mvc.perform(post("/admin/vip-orders/"+order+"/cancel").header("Authorization",auth).contentType("application/json").content("{\"reason\":\"test\"}")).andExpect(status().isForbidden());verifyNoInteractions(service);
 }
 @Test void approvalRequiresPaymentIdentifier()throws Exception{
  var players=mock(PlayerRepository.class);var account=mock(Player.class);when(account.getUserType()).thenReturn(UserType.ADMIN);when(players.findById(player)).thenReturn(Optional.of(account));
  var mvc=MockMvcBuilders.standaloneSetup(new AdminVipOrderController(service)).addInterceptors(new AdminAuthInterceptor(players)).build();
  mvc.perform(post("/admin/vip-orders/"+order+"/approve").header("Authorization",token(player)).contentType("application/json").content("{}")).andExpect(status().isBadRequest());verifyNoInteractions(service);
 }
}
