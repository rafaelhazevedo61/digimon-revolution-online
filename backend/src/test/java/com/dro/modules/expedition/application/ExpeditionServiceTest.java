package com.dro.modules.expedition.application;

import com.dro.modules.expedition.api.ExpeditionDtos.*;
import com.dro.modules.expedition.infra.ExpeditionRepository;
import com.dro.modules.expedition.infra.ExpeditionRepository.State;
import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.*;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.arena.application.DigimonPowerService;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.modules.inventory.domain.ItemDefinition;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.mission.infra.MissionInstanceRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.junit.jupiter.api.Test;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.atomic.AtomicReference;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ExpeditionServiceTest {
    final ExpeditionRepository rooms=mock(ExpeditionRepository.class);final PlayerRepository players=mock(PlayerRepository.class);
    final DigimonRepository digimons=mock(DigimonRepository.class);final DigimonPowerService power=mock(DigimonPowerService.class);
    final MissionInstanceRepository missions=mock(MissionInstanceRepository.class);final AddItemUseCase grant=mock(AddItemUseCase.class);
    final ItemDefinitionRepository items=mock(ItemDefinitionRepository.class);final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
    final ExpeditionService service=new ExpeditionService(rooms,players,digimons,power,missions,grant,items,audit);
    final UUID leader=UUID.randomUUID(),guest=UUID.randomUUID(),roomId=UUID.randomUUID(),d1=UUID.randomUUID(),d2=UUID.randomUUID();
    final String code="ABCDEF123456";
    final List<Member> members=List.of(new Member(leader,"A",d1,"Agumon",true),new Member(guest,"B",d2,"Gabumon",true));
    final AtomicReference<State> state=new AtomicReference<>(new State(roomId,code,leader,"NORMAL",false,"OPEN",2,Instant.now().plusSeconds(300),null));
    final Start request=new Start(UUID.randomUUID(),2);
    void setup(){
        when(rooms.room(eq(code),anyBoolean())).thenAnswer(i->Optional.of(state.get()));when(rooms.members(roomId)).thenReturn(members);when(rooms.allActive(roomId,2)).thenReturn(true);
        for(var m:members){var p=Player.builder().id(m.playerId()).bits(0).build();when(players.findByIdForUpdate(m.playerId())).thenReturn(Optional.of(p));var d=mock(Digimon.class);when(d.getPlayerId()).thenReturn(m.playerId());when(d.getStatus()).thenReturn(DigimonStatus.ACTIVE);when(d.getStage()).thenReturn(Stage.ROOKIE);when(d.getLevel()).thenReturn(10);when(d.getName()).thenReturn(m.digimonName());when(digimons.findByIdForUpdate(m.digimonId())).thenReturn(Optional.of(d));when(digimons.findById(m.digimonId())).thenReturn(Optional.of(d));when(power.effectiveStats(eq(d),isNull())).thenReturn(new DigimonPowerService.CombatStats(10000,10000,1000));}
        when(items.findByCode("CHEST_COOPERATIVE_EXPEDITION")).thenReturn(Optional.of(ItemDefinition.builder().code("CHEST_COOPERATIVE_EXPEDITION").build()));
        doAnswer(i->{var r=(Result)i.getArgument(1);state.set(new State(roomId,code,leader,"NORMAL",false,"FINISHED",3,Instant.now().plusSeconds(300),r));return null;}).when(rooms).finish(eq(roomId),any());
    }
    @Test void creditsEachParticipantOnceAndReplayReturnsOriginalResult(){
        setup();var first=service.start(leader,code,request);var second=service.start(leader,code,request);
        assertTrue(first.result().won());assertEquals(first.result(),second.result());assertEquals(2,first.result().members().size());
        verify(grant,times(1)).addMaterialToPlayer(eq(leader),any(),eq(1));verify(grant,times(1)).addMaterialToPlayer(eq(guest),any(),eq(1));verify(rooms,times(1)).countAttempt(eq(leader),any());verify(rooms,times(1)).countAttempt(eq(guest),any());
    }
    @Test void rejectsNonLeaderAndStaleFormation(){setup();assertThrows(ForbiddenException.class,()->service.start(guest,code,request));assertThrows(ConflictException.class,()->service.start(leader,code,new Start(UUID.randomUUID(),1)));verifyNoInteractions(grant);}
    @Test void requiresTwoPlayersAndAllReady(){setup();when(rooms.members(roomId)).thenReturn(List.of(members.get(0)));assertThrows(ConflictException.class,()->service.start(leader,code,request));when(rooms.members(roomId)).thenReturn(List.of(members.get(0),new Member(guest,"B",d2,"Gabumon",false)));assertThrows(ConflictException.class,()->service.start(leader,code,request));verifyNoInteractions(grant);}
    @Test void revalidatesOwnershipAtStart(){setup();when(digimons.findByIdForUpdate(d2).orElseThrow().getPlayerId()).thenReturn(leader);assertThrows(ConflictException.class,()->service.start(leader,code,request));verifyNoInteractions(grant);}
    @Test void rejectsBusyPartnersAndDailyLimit(){setup();when(missions.existsByPlayerIdAndAnyDigimonIdAndStatusIn(eq(guest),anyList(),anyList())).thenReturn(true);assertThrows(ConflictException.class,()->service.start(leader,code,request));when(missions.existsByPlayerIdAndAnyDigimonIdAndStatusIn(eq(guest),anyList(),anyList())).thenReturn(false);when(rooms.attempts(eq(guest),any())).thenReturn(3);assertThrows(ConflictException.class,()->service.start(leader,code,request));verifyNoInteractions(grant);}
    @Test void rewardFailureNeverFinishesOrConsumesAnAttempt(){setup();doThrow(new ConflictException("Estoque cheio")).when(grant).addMaterialToPlayer(any(),any(),anyInt());assertThrows(ConflictException.class,()->service.start(leader,code,request));verify(rooms,never()).finish(any(),any());verify(rooms,never()).countAttempt(any(),any());}
    @Test void privateRoomAndResultsAreRestricted(){setup();assertThrows(ForbiddenException.class,()->service.room(UUID.randomUUID(),code));}
    @Test void fullRoomCannotAcceptFourthAccount(){setup();when(rooms.members(roomId)).thenReturn(List.of(members.get(0),members.get(1),new Member(UUID.randomUUID(),"C",UUID.randomUUID(),"Tentomon",false)));UUID fourth=UUID.randomUUID();when(players.findByIdForUpdate(fourth)).thenReturn(Optional.of(Player.builder().id(fourth).build()));assertThrows(ConflictException.class,()->service.join(fourth,code,new Join(UUID.randomUUID())));verify(rooms,never()).join(any(),any(),any());}
    @Test void expiredRoomCannotStart(){setup();state.set(new State(roomId,code,leader,"NORMAL",false,"OPEN",2,Instant.now().minusSeconds(1),null));assertThrows(ConflictException.class,()->service.start(leader,code,request));verifyNoInteractions(grant);}
    @Test void defeatConsumesAttemptButNeverGivesRewards(){
        setup();when(power.effectiveStats(any(),any())).thenReturn(new DigimonPowerService.CombatStats(1,1,0));
        var response=service.start(leader,code,request);assertFalse(response.result().won());assertEquals(0,response.result().bits());
        verifyNoInteractions(grant);verify(rooms).countAttempt(eq(leader),any());verify(rooms).countAttempt(eq(guest),any());
    }
    @Test void leaderLeavingCancelsAndGuestLeavingResetsReadiness(){
        setup();service.leave(leader,code);verify(rooms).cancel(roomId);
        service.leave(guest,code);verify(rooms).leave(roomId,guest);
    }
    @Test void resultSerializationPreservesWaveAndHealthSnapshots() throws Exception {
        setup();var result=service.start(leader,code,request).result();
        var mapper=new com.fasterxml.jackson.databind.ObjectMapper().findAndRegisterModules();
        assertEquals(result,mapper.readValue(mapper.writeValueAsString(result),Result.class));
    }
    @Test void allowsThreeDistinctParticipantsAndRewardsEach(){
        setup();UUID third=UUID.randomUUID(),dig=UUID.randomUUID();var member=new Member(third,"C",dig,"Tentomon",true);
        when(rooms.members(roomId)).thenReturn(List.of(members.get(0),members.get(1),member));when(rooms.allActive(roomId,3)).thenReturn(true);
        when(players.findByIdForUpdate(third)).thenReturn(Optional.of(Player.builder().id(third).bits(0).build()));
        var d=mock(Digimon.class);when(d.getPlayerId()).thenReturn(third);when(d.getStatus()).thenReturn(DigimonStatus.STORED);when(d.getStage()).thenReturn(Stage.ROOKIE);when(d.getLevel()).thenReturn(10);when(d.getName()).thenReturn("Tentomon");when(digimons.findByIdForUpdate(dig)).thenReturn(Optional.of(d));when(power.effectiveStats(eq(d),isNull())).thenReturn(new DigimonPowerService.CombatStats(10000,10000,1000));
        var result=service.start(leader,code,request).result();assertTrue(result.won());assertEquals(3,result.members().size());verify(grant).addMaterialToPlayer(eq(third),any(),eq(1));verify(rooms).countAttempt(eq(third),any());
    }

}
