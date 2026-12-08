package com.dro.modules.skills.application;
import com.dro.modules.skills.api.SkillDtos.*;
import com.dro.modules.skills.infra.SkillRepository;
import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.*;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.junit.jupiter.api.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
class SkillServiceTest {
 final SkillRepository repository=mock(SkillRepository.class);final DigimonRepository digimons=mock(DigimonRepository.class);final PlayerRepository players=mock(PlayerRepository.class);final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
 final SkillService service=new SkillService(repository,digimons,players,audit);final UUID owner=UUID.randomUUID(),id=UUID.randomUUID(),request=UUID.randomUUID();
 final Player player=Player.builder().id(owner).bits(10000).build();final Digimon digimon=Digimon.builder().id(id).playerId(owner).name("Agumon").status(DigimonStatus.ACTIVE).level(30).rebirthCount(0).build();
 Entry entry(int trained,int cap){return new Entry("FIRE","Fogo","Agumon","DAMAGE",trained,Math.min(trained,cap),cap,1000,2,100,10,1,1);}
 @BeforeEach void setup(){lenient().when(players.findByIdForUpdate(owner)).thenReturn(Optional.of(player));lenient().when(digimons.findByIdForUpdate(id)).thenReturn(Optional.of(digimon));lenient().when(repository.list(digimon)).thenReturn(List.of(entry(1,4)));}
 @Test void partnersPutSelectedActiveFirstThenSortByNameAndExcludeUnavailable(){
  var active=Digimon.builder().id(UUID.randomUUID()).playerId(owner).name("Zudomon").stage(Stage.ULTIMATE).status(DigimonStatus.STORED).build();
  var alpha=Digimon.builder().id(UUID.randomUUID()).playerId(owner).name("Agumon").stage(Stage.ROOKIE).status(DigimonStatus.STORED).build();
  var beta=Digimon.builder().id(UUID.randomUUID()).playerId(owner).name("Botamon").stage(Stage.BABY).status(DigimonStatus.HATCHED).build();
  player.setActiveDigimonId(active.getId());when(players.findById(owner)).thenReturn(Optional.of(player));
  when(digimons.findByPlayerId(owner)).thenReturn(List.of(beta,alpha,active));
  var result=service.partners(owner);
  assertEquals(List.of(active.getId(),alpha.getId(),beta.getId()),result.stream().map(Partner::id).toList());
  assertTrue(result.get(0).active());assertFalse(result.get(1).active());
  player.setActiveDigimonId(null);assertTrue(service.partners(owner).stream().noneMatch(Partner::active));
 }
 @Test void trainingLocksOwnerDebitsAndRecordsReceipt(){service.train(owner,id,new Train(request,"FIRE",1));assertEquals(9000,player.getBits());verify(repository).train(id,"FIRE");verify(repository).receipt(owner,request,id,"FIRE",1,1000);verify(audit).success(anyString(),eq("SKILL_TRAINED"),eq("DIGIMON"),eq(id.toString()),anyMap());}
 @Test void replayNeverChargesTwiceAndRejectsDifferentFingerprint(){when(repository.receipt(owner,request)).thenReturn(Optional.of(id+":FIRE:1:BITS"));service.train(owner,id,new Train(request,"FIRE",1));assertEquals(10000,player.getBits());assertThrows(ConflictException.class,()->service.train(owner,id,new Train(request,"FIRE",2)));verify(repository,never()).train(any(),any());}
 @Test void cannotTrainAtCapOrStaleLevel(){when(repository.list(digimon)).thenReturn(List.of(entry(4,4)));assertThrows(BadRequestException.class,()->service.train(owner,id,new Train(request,"FIRE",4)));assertThrows(ConflictException.class,()->service.train(owner,id,new Train(request,"FIRE",1)));verifyNoInteractions(audit);}
 @Test void insufficientBitsNeverWritesTraining(){player.setBits(0);assertThrows(UnprocessableException.class,()->service.train(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).train(any(),any());}
 @Test void noOtherAccountsDigimonCanBeChanged(){digimon.setPlayerId(UUID.randomUUID());assertThrows(NotFoundException.class,()->service.equip(owner,id,List.of("FIRE")));verify(repository,never()).equip(any(),any());}
 @Test void loadoutRejectsDuplicateUnknownAndMoreThanFour(){assertThrows(BadRequestException.class,()->service.equip(owner,id,List.of("FIRE","FIRE")));assertThrows(BadRequestException.class,()->service.equip(owner,id,List.of("UNKNOWN")));assertThrows(BadRequestException.class,()->service.equip(owner,id,List.of("A","B","C","D","E")));}
 @Test void emptyLoadoutAndOrderedKnownSkillsAreAccepted(){service.equip(owner,id,List.of());verify(repository).equip(id,List.of());service.equip(owner,id,List.of("FIRE"));verify(repository).equip(id,List.of("FIRE"));}
 @Test void rebirthCopiesLearnedLevelsAndPriorityBeforeLearningNewForm(){Digimon next=Digimon.builder().id(UUID.randomUUID()).build();service.inherit(digimon,next);var order=inOrder(repository);order.verify(repository).learn(digimon);order.verify(repository).inherit(id,next.getId());order.verify(repository).learn(next);}
 @Test void discRaisesOneLevelWithoutSpendingBitsAndUsesDiscReceipt(){when(repository.consumeDisc(owner)).thenReturn(true);player.setBits(0);service.trainWithDisc(owner,id,new Train(request,"FIRE",1));assertEquals(0,player.getBits());verify(repository).consumeDisc(owner);verify(repository).train(id,"FIRE");verify(repository).receipt(owner,request,id,"FIRE",1,0,"DISC");verify(players,never()).save(any());verify(audit).success(anyString(),eq("SKILL_TRAINED"),anyString(),anyString(),anyMap());}
 @Test void discRetryNeverConsumesTwiceAndCannotReplayBitPayment(){when(repository.receipt(owner,request)).thenReturn(Optional.of(id+":FIRE:1:DISC"));service.trainWithDisc(owner,id,new Train(request,"FIRE",1));verify(repository,never()).consumeDisc(any());verify(repository,never()).train(any(),any());assertThrows(ConflictException.class,()->service.train(owner,id,new Train(request,"FIRE",1)));}
 @Test void bitReceiptCannotBeUsedForDiscRequest(){when(repository.receipt(owner,request)).thenReturn(Optional.of(id+":FIRE:1:BITS"));assertThrows(ConflictException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).consumeDisc(any());}
 @Test void capOrStaleLevelNeverConsumesDisc(){when(repository.list(digimon)).thenReturn(List.of(entry(4,4)));assertThrows(BadRequestException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",4)));assertThrows(ConflictException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).consumeDisc(any());}
 @Test void unavailableDiscDoesNotTrain(){when(repository.consumeDisc(owner)).thenReturn(false);assertThrows(UnprocessableException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).train(any(),any());verifyNoInteractions(audit);}
 @Test void otherOwnersAndUnknownTechniquesCannotConsumeDisc(){assertThrows(BadRequestException.class,()->service.trainWithDisc(owner,id,new Train(request,"UNKNOWN",1)));digimon.setPlayerId(UUID.randomUUID());assertThrows(NotFoundException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).consumeDisc(any());}
 @Test void failedTrainingDoesNotRecordReceiptOrPositiveAudit(){when(repository.consumeDisc(owner)).thenReturn(true);doThrow(new IllegalStateException("write failed")).when(repository).train(id,"FIRE");assertThrows(IllegalStateException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",1)));verify(repository,never()).receipt(any(),any(),any(),any(),anyInt(),anyInt(),any());verifyNoInteractions(audit);}
 @Test void maxRebirthCapStillRejectsDiscAboveLevelTen(){when(repository.list(digimon)).thenReturn(List.of(entry(10,10)));assertThrows(BadRequestException.class,()->service.trainWithDisc(owner,id,new Train(request,"FIRE",10)));verify(repository,never()).consumeDisc(any());}
}
