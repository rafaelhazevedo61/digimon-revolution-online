package com.dro.modules.skills.application;

import com.dro.modules.skills.api.AdminSkillDtos.*;
import com.dro.modules.skills.infra.AdminSkillRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import jakarta.validation.Validation;
import org.junit.jupiter.api.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AdminSkillServiceTest {
    final AdminSkillRepository repository=mock(AdminSkillRepository.class);
    final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
    final AdminSkillService service=new AdminSkillService(repository,audit);
    final UUID actor=UUID.randomUUID();
    final Definition before=new Definition("FIRE","Agumon","ROOKIE","DAMAGE","Fogo",140,10,2,1,0);
    @BeforeEach void setup(){lenient().when(repository.lock("FIRE")).thenReturn(Optional.of(before));}
    Save save(long version){return new Save(" Novo fogo ",150,12,3,1,version);}
    @Test void updatePreservesIdentityAndPublishesBeforeAfterWithActor(){
        var after=service.save(actor,"FIRE",save(0));
        assertEquals("FIRE",after.code());assertEquals("Agumon",after.species());assertEquals("DAMAGE",after.kind());assertEquals("Novo fogo",after.name());assertEquals(1,after.version());
        var order=inOrder(repository,audit);order.verify(repository).lock("FIRE");order.verify(repository).update(after);order.verify(repository).history(actor,before,after);
        order.verify(audit).success(eq("admin:skill:FIRE:1"),eq("ADMIN_SKILL_UPDATED"),eq("SKILL"),eq("FIRE"),argThat(m->m.get("actorId").equals(actor.toString())&&m.get("before").equals(before)&&m.get("after").equals(after)));
    }
    @Test void staleVersionRejectsWithoutWriting(){assertThrows(ConflictException.class,()->service.save(actor,"FIRE",save(1)));verify(repository,never()).update(any());verify(repository,never()).history(any(),any(),any());verifyNoInteractions(audit);}
    @Test void unchangedPayloadDoesNotCreateAuditOrVersion(){assertEquals(before,service.save(actor,"FIRE",new Save("Fogo",140,10,2,1,0L)));verify(repository,never()).update(any());verifyNoInteractions(audit);}
    @Test void missingAndBlankNameAreRejected(){assertThrows(NotFoundException.class,()->service.save(actor,"X",save(0)));assertThrows(BadRequestException.class,()->service.save(actor,"FIRE",new Save("  ",140,10,2,1,0L)));verify(repository,never()).update(any());}
    @Test void listValidatesFilters(){service.list(" Agumon ","DAMAGE");verify(repository).list("Agumon","DAMAGE");assertThrows(BadRequestException.class,()->service.list("a".repeat(101),""));assertThrows(BadRequestException.class,()->service.list("","INVALID"));}
    @Test void validationRejectsOutOfBoundsAndMissingVersion(){try(var f=Validation.buildDefaultValidatorFactory()){var v=f.getValidator();assertFalse(v.validate(new Save("",0,31,21,6,null)).isEmpty());assertTrue(v.validate(new Save("Fogo",300,30,20,5,0L)).isEmpty());}}
}
