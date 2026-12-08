package com.dro.modules.loot.application;

import org.junit.jupiter.api.Test;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import static org.junit.jupiter.api.Assertions.*;

class ChestBonusDropServiceTest {
    final ChestBonusDropService.Bonus disc=new ChestBonusDropService.Bonus("SKILL_TRAINING_DISC","Disco de Técnica","SKILL_TRAINING_DISC","LEGENDARY",100,1);
    @Test void exactlyOnePercentOfTheTenThousandPossibleRollsWins(){
        AtomicInteger value=new AtomicInteger();var service=new ChestBonusDropService(null,bound->{assertEquals(10000,bound);return value.getAndIncrement();});
        int count=0;for(int i=0;i<10000;i++){var drops=service.roll(List.of(disc));count+=drops.size();if(!drops.isEmpty()){assertEquals(1,drops.get(0).quantity());assertEquals("SKILL_TRAINING_DISC",drops.get(0).itemType().name());}}
        assertEquals(100,count);
    }
    @Test void noConfiguredBonusDoesNotRoll(){var service=new ChestBonusDropService(null,bound->{fail("must not roll");return 0;});assertTrue(service.roll(List.of()).isEmpty());}
}
