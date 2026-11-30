package com.dro.modules.merchant.application;

import com.dro.modules.merchant.infra.MerchantRepository.Stock;
import org.junit.jupiter.api.Test;
import java.util.*;
import java.util.stream.*;
import static org.junit.jupiter.api.Assertions.*;

class MerchantSelectionTest {
    List<Stock> catalog(){return IntStream.range(1,18).mapToObj(i->new Stock(i,"ITEM_"+i,"Item",null,"COMMON",i<=8?"BASIC":i<=13?"PROGRESSION":"SPECIAL",100,2,0)).toList();}
    @Test void rotationsAlwaysHaveSixDistinctItemsWithGuaranteedGroups(){
        for(int i=0;i<100;i++){
            var offers=MerchantSelection.select(catalog(),"rotation-"+i);
            assertEquals(6,offers.size());assertEquals(6,offers.stream().map(Stock::code).distinct().count());
            assertEquals(3,offers.stream().filter(s->s.group().equals("BASIC")).count());
            assertEquals(2,offers.stream().filter(s->s.group().equals("PROGRESSION")).count());
            assertEquals(1,offers.stream().filter(s->s.group().equals("SPECIAL")).count());
        }
    }
    @Test void selectionIsRepeatableAndOffersVaryBetweenWindows(){
        var first=MerchantSelection.select(catalog(),"a");assertEquals(first,MerchantSelection.select(catalog(),"a"));
        assertTrue(IntStream.range(0,20).anyMatch(i->!first.equals(MerchantSelection.select(catalog(),"window-"+i))));
    }
    @Test void incompleteCatalogCannotPublishPartialRotation(){assertThrows(IllegalStateException.class,()->MerchantSelection.select(List.of(),"a"));}
}
