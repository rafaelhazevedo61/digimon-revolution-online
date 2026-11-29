package com.dro.modules.activityhistory.application;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.*;
import com.dro.modules.activityhistory.infra.ActivityHistoryRepository;
import com.dro.shared.exception.BadRequestException;
import org.junit.jupiter.api.Test;
import java.time.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ActivityHistoryServiceTest {
    final ActivityHistoryRepository repository=mock(ActivityHistoryRepository.class);
    final ActivityHistoryService service=new ActivityHistoryService(repository,90);
    final UUID player=UUID.randomUUID();
    @Test void paginationUsesAccountBoundCursorAndExtraRow(){
        var rows=List.of(new Entry("12",Type.CHEST,"Baú","",List.of(),Instant.now()),new Entry("11",Type.CHEST,"Baú","",List.of(),Instant.now()));
        when(repository.list(eq(player),eq(Type.CHEST),any(),any(),eq(20L),eq(2),eq(""))).thenReturn(rows);
        var page=service.page(player,"CHEST",null,null,"20",1);assertEquals(1,page.entries().size());assertEquals("12",page.nextCursor());verify(repository).list(eq(player),eq(Type.CHEST),any(),any(),eq(20L),eq(2),eq(""));
    }
    @Test void periodIncludesWholeEndDayInSaoPaulo(){
        LocalDate date=LocalDate.now(ActivityHistoryService.ZONE).minusDays(1);
        service.page(player,"ALL",date.toString(),date.toString(),null,20);
        verify(repository).list(eq(player),isNull(),eq(date.atStartOfDay(ActivityHistoryService.ZONE).toInstant()),eq(date.plusDays(1).atStartOfDay(ActivityHistoryService.ZONE).toInstant()),eq(Long.MAX_VALUE),eq(21),eq(""));
    }
    @Test void invalidFilterDateCursorAndPageSizeAreRejectedBeforeQuery(){
        assertThrows(BadRequestException.class,()->service.page(player,"ADMIN",null,null,null,20));
        assertThrows(BadRequestException.class,()->service.page(player,"ALL","2026-99-99",null,null,20));
        assertThrows(BadRequestException.class,()->service.page(player,"ALL","2026-11-29","2026-11-28",null,20));
        assertThrows(BadRequestException.class,()->service.page(player,"ALL",null,null,"-1",20));
        assertThrows(BadRequestException.class,()->service.page(player,"ALL",null,null,"1 OR 1=1",20));
        assertThrows(BadRequestException.class,()->service.page(player,"ALL",null,null,null,51));verifyNoInteractions(repository);
    }
    @Test void emptyPageHasNoNextCursor(){var page=service.page(player,"ALL",null,null,null,20);assertTrue(page.entries().isEmpty());assertNull(page.nextCursor());}
    @Test void retentionIsBoundedAndCleanupStopsWhenBatchIsSmall(){
        assertEquals(1,new ActivityHistoryService(repository,0).retentionDays());when(repository.purge(any())).thenReturn(2);
        new ActivityHistoryCleanup(repository,service).purge();verify(repository,times(1)).purge(any());
    }
    @Test void cleanupBoundsWorkPerTick(){when(repository.purge(any())).thenReturn(5000);new ActivityHistoryCleanup(repository,service).purge();verify(repository,times(4)).purge(any());}

    @Test void searchIsTrimmedAndBoundToAuthenticatedAccount(){
        service.page(player,"ALL",null,null,null,20,"  Agumon%_!  ");
        verify(repository).list(eq(player),isNull(),any(),any(),eq(Long.MAX_VALUE),eq(21),eq("Agumon%_!"));
    }
    @Test void longSearchIsRejectedBeforeQuery(){
        assertThrows(BadRequestException.class,()->service.page(player,"ALL",null,null,null,20,"x".repeat(101)));
        verifyNoInteractions(repository);
    }

}
