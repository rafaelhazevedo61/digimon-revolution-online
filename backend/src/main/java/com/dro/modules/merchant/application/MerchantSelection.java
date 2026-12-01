package com.dro.modules.merchant.application;

import com.dro.modules.merchant.infra.MerchantRepository.Stock;
import java.util.*;

public final class MerchantSelection {
    private MerchantSelection() {}
    public static List<Stock> select(List<Stock> catalog,String rotationId){
        List<Stock> selected=new ArrayList<>();Random random=new Random(rotationId.hashCode());
        for(String group:List.of("BASIC","PROGRESSION","SPECIAL")){
            List<Stock> pool=new ArrayList<>(catalog.stream().filter(s->s.group().equals(group)).toList());
            Collections.shuffle(pool,random);int count=group.equals("BASIC")?3:group.equals("PROGRESSION")?2:1;
            if(pool.size()<count)throw new IllegalStateException("Catálogo do comerciante incompleto: "+group);
            selected.addAll(pool.subList(0,count));
        }
        return selected.stream().sorted(Comparator.comparingInt(Stock::id)).toList();
    }
}
