package com.dro.modules.activityhistory.application;

import com.dro.modules.digimon.domain.Digimon;
import com.dro.shared.audit.TransactionAuditPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

/** Snapshots de progressão emitidos somente depois da operação, na mesma transação. */
@Service
@Transactional(propagation=Propagation.MANDATORY)
public class ProgressionActivityPublisher {
    private final TransactionAuditPublisher audit;
    public ProgressionActivityPublisher(TransactionAuditPublisher audit){this.audit=audit;}
    public void birth(Digimon digimon,String digitamaName){
        Map<String,Object> p=snapshot(digimon);
        p.put("digitamaName",digitamaLabel(digitamaName));
        emit("birth:"+digimon.getId(),"DIGIMON_BORN",digimon.getId(),p);
    }
    public void evolution(Digimon digimon,String previousName,String nextName,List<Map<String,Object>> materials){
        Map<String,Object> p=snapshot(digimon);p.put("previousName",previousName);
        p.put("targetName",nextName);p.put("items",List.copyOf(materials));
        emit("evolution:"+UUID.randomUUID(),"DIGIMON_EVOLVED",digimon.getId(),p);
    }
    public void rebirth(Digimon oldDigimon,Digimon digimon,int bits,int digitalData,
                        int dataCores,int infiniteCodes,boolean preserveRarity){
        Map<String,Object> p=snapshot(digimon);
        p.put("previousName",oldDigimon.getName());p.put("rebirthCount",digimon.getRebirthCount());
        p.put("costBits",bits);p.put("digitalDataCost",digitalData);p.put("preserveRarity",preserveRarity);
        List<Map<String,Object>> items=new ArrayList<>();items.add(material("DATA_CORE",dataCores));
        if(infiniteCodes>0)items.add(material("CODE_INFINITE",infiniteCodes));
        if(preserveRarity)items.add(material("RARITY_PRESERVATION",1));
        p.put("items",items);
        emit("rebirth:"+digimon.getId(),"DIGIMON_REBORN",digimon.getId(),p);
    }
    public void fragments(UUID playerId,UUID digimonId,String targetName,int received,Map<String,Integer> inputs){
        Map<String,Object> p=new LinkedHashMap<>();
        p.put("playerId",playerId.toString());p.put("targetName",targetName);p.put("receivedQuantity",received);
        p.put("items",inputs.entrySet().stream().sorted(Map.Entry.comparingByKey())
                .map(e->material(e.getKey(),e.getValue())).toList());
        emit("fragments:"+UUID.randomUUID(),"EVOLUTION_FRAGMENTS_EXCHANGED",digimonId,p);
    }
    private Map<String,Object> snapshot(Digimon d){
        Map<String,Object> p=new LinkedHashMap<>();
        p.put("playerId",d.getPlayerId().toString());p.put("digimonName",d.getName());
        p.put("rarity",d.getRarity()==null?"":d.getRarity().name());
        p.put("grade",d.getGrade()==null?"Não informada":d.getGrade().name());p.put("level",d.getLevel());
        return p;
    }
    private static String digitamaLabel(String type){
        if(type==null)return "Digitama";
        return switch(type){
            case "STARTER"->"Inicial";case "FIRE"->"Fogo";case "WATER"->"Água";
            case "NATURE"->"Natureza";case "EARTH"->"Terra";case "WIND"->"Vento";
            case "LIGHT"->"Luz";case "DARK"->"Trevas";case "THUNDER"->"Trovão";
            case "NEUTRAL"->"Neutra";case "ICE"->"Gelo";case "STEEL"->"Aço";
            default->"Digitama";
        };
    }
    private static Map<String,Object> material(String code,int quantity){return Map.of("itemCode",code,"quantity",quantity);}
    private void emit(String key,String event,UUID digimonId,Map<String,Object> p){
        audit.success(key,event,"DIGIMON",digimonId.toString(),p);
    }
}
