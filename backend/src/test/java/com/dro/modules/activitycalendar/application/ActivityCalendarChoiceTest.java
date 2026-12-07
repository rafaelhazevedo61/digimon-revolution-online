package com.dro.modules.activitycalendar.application;
import com.dro.modules.activitycalendar.domain.*;
import com.dro.modules.activitycalendar.infra.*;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.inventory.domain.ItemDefinition;
import com.dro.modules.loot.infra.ChestDefinitionRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.config.GameplayConfig;
import com.dro.shared.exception.*;
import com.dro.shared.security.*;
import org.junit.jupiter.api.Test;
import java.time.*;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;
class ActivityCalendarChoiceTest {
 final ActivityCalendarDailyRepository days=mock(ActivityCalendarDailyRepository.class);
 final ActivityCalendarMonthlyRepository months=mock(ActivityCalendarMonthlyRepository.class);
 final ActivityPointEventRepository events=mock(ActivityPointEventRepository.class);
 final PlayerRepository players=mock(PlayerRepository.class);
 final ChestDefinitionRepository chests=mock(ChestDefinitionRepository.class);
 final AddItemUseCase inventory=mock(AddItemUseCase.class);
 final ItemDefinitionRepository items=mock(ItemDefinitionRepository.class);
 final GameplayConfig config=new GameplayConfig();
 final ActivityCalendarService service=new ActivityCalendarService(days,months,events,players,chests,inventory,config,items);
 final UUID id=UUID.randomUUID();final LocalDate today=LocalDate.now(ZoneId.of("America/Sao_Paulo"));
 String token() {return JwtTokenCodec.create(Map.of("sub",id.toString(),"iss",JwtSettings.getIssuer(),"exp",Instant.now().getEpochSecond()+3600),JwtSettings.getSecret());}
 ActivityCalendarDaily ready() {
  var player=Player.createPlayer(id,"test","test@example.com","encoded",LocalDateTime.now());when(players.findByIdForUpdate(id)).thenReturn(Optional.of(player));
  var day=ActivityCalendarDaily.create(id,today,Instant.now());day.addPoints(10,10,Instant.now());when(days.findByPlayerIdAndActivityDate(id,today)).thenReturn(Optional.of(day));return day;
 }
 @Test void grantsOnlyChosenItemAndPersistsSnapshotAndMonthlyCountOnce() {
  var day=ready();var choice=CalendarRewardRules.options(today).get(1);
  var item=ItemDefinition.builder().code(choice.itemCode()).name("Chosen item").description("description").build();when(items.findByCode(choice.itemCode())).thenReturn(Optional.of(item));
  when(days.findByPlayerIdAndActivityDateBetweenOrderByActivityDateAsc(any(),any(),any())).thenReturn(List.of(day));
  var month=ActivityCalendarMonthly.create(id,YearMonth.from(today).toString(),today.lengthOfMonth(),Instant.now());when(months.findByPlayerIdAndYearMonth(any(),any())).thenReturn(Optional.of(month));
  var response=service.claimDay(token(),today,choice.code());
  verify(inventory).addMaterialToPlayer(id,item,choice.quantity());verifyNoInteractions(chests);
  assertEquals(choice.itemCode(),day.getRewardItemCode());assertEquals(choice.quantity(),day.getRewardQuantity());assertEquals(1,month.getClaimedDays());
  assertEquals("Chosen item",response.days().get(today.getDayOfMonth()-1).claimedReward().name());
  assertThrows(ConflictException.class,()->service.claimDay(token(),today,CalendarRewardRules.options(today).get(0).code()));
  verify(inventory,times(1)).addMaterialToPlayer(any(),any(),anyInt());assertEquals(1,month.getClaimedDays());
 }
 @Test void invalidChoiceCannotGrantAnything() {ready();assertThrows(BadRequestException.class,()->service.claimDay(token(),today,"VIP_FAKE"));verifyNoInteractions(inventory);}
 @Test void missingGoalCannotGrantAnything() {var day=ready();when(days.findByPlayerIdAndActivityDate(id,today)).thenReturn(Optional.of(ActivityCalendarDaily.create(id,today,Instant.now())));assertThrows(BadRequestException.class,()->service.claimDay(token(),today,"ENERGY"));verifyNoInteractions(inventory);}
 @Test void pastAndFutureDatesAreRejected() {ready();assertThrows(BadRequestException.class,()->service.claimDay(token(),today.minusDays(1),"ENERGY"));assertThrows(BadRequestException.class,()->service.claimDay(token(),today.plusDays(1),"ENERGY"));verifyNoInteractions(inventory,days);}
 @Test void oldClaimWithoutSnapshotCannotBeClaimedAgain() {var day=ready();day.markRewardClaimed(Instant.now());assertNull(day.getRewardOptionCode());assertThrows(ConflictException.class,()->service.claimDay(token(),today,"ENERGY"));verifyNoInteractions(inventory);}
 @Test void inventoryFailureDoesNotMarkTheDayOrIncrementMonth() {
  var day=ready();var choice=CalendarRewardRules.options(today).get(0);var item=ItemDefinition.builder().code(choice.itemCode()).name("Item").build();when(items.findByCode(choice.itemCode())).thenReturn(Optional.of(item));
  doThrow(new ConflictException("full")).when(inventory).addMaterialToPlayer(any(),any(),anyInt());
  assertThrows(ConflictException.class,()->service.claimDay(token(),today,choice.code()));assertFalse(day.isRewardClaimed());verifyNoInteractions(months);
 }
 @Test void disabledCalendarCannotBeClaimed() {config.getActivityCalendar().setEnabled(false);assertThrows(BadRequestException.class,()->service.claimDay(token(),today,"ENERGY"));verifyNoInteractions(inventory,players);}
 @Test void monthlyCompletionStillGrantsConfiguredChest() {
  var player=Player.createPlayer(id,"test","test@example.com","encoded",LocalDateTime.now());var digimonId=UUID.randomUUID();player.setActiveDigimonId(digimonId);when(players.findByIdForUpdate(id)).thenReturn(Optional.of(player));
  var month=ActivityCalendarMonthly.create(id,YearMonth.from(today).toString(),today.lengthOfMonth(),Instant.now());for(int i=0;i<today.lengthOfMonth();i++)month.incrementClaimedDays(Instant.now());when(months.findByPlayerIdAndYearMonth(any(),any())).thenReturn(Optional.of(month));
  var chest=mock(com.dro.modules.loot.domain.ChestDefinitionEntity.class,RETURNS_DEEP_STUBS);when(chest.isActive()).thenReturn(true);when(chest.getLootTable().isActive()).thenReturn(true);when(chests.findWithCatalogByCode(config.getActivityCalendar().getMonthlyCompletionChestCode())).thenReturn(Optional.of(chest));
  service.claimMonthly(token(),YearMonth.from(today));verify(inventory).addMaterial(digimonId,chest.getItemDefinition(),1);verify(inventory,never()).addMaterialToPlayer(any(),any(),anyInt());assertTrue(month.isRewardClaimed());
 }
}
