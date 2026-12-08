package com.dro.modules.activityhistory.application;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.*;
import com.dro.modules.activityhistory.infra.ActivityHistoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

/** Allowlist explícita: nunca retorna/copía payload bruto, IDs de outros jogadores ou campos técnicos. */
@Service
public class PlayerActivityRecorder {
    private final ActivityHistoryRepository repository;
    public PlayerActivityRecorder(ActivityHistoryRepository repository){this.repository=repository;}
    @Transactional(propagation=Propagation.MANDATORY)
    public void record(String eventId,String eventType,Map<String,Object> payload){
        if(payload==null)return;
        Type type=switch(eventType){
            case "MERCHANT_PURCHASED"->Type.MERCHANT;
            case "VIP_ORDER_DELIVERED"->Type.VIP_SHOP;
            case "DIGIMON_BORN"->Type.BIRTH;case "DIGIMON_EVOLVED"->Type.EVOLUTION;
            case "DIGIMON_REBORN"->Type.REBIRTH;case "EVOLUTION_FRAGMENTS_EXCHANGED"->Type.FRAGMENT_EXCHANGE;
            case "MISSION_CLAIMED"->Type.MISSION;case "CHEST_OPENED"->Type.CHEST;
            case "BOSS_CHALLENGED","WORLD_BOSS_ATTACKED"->Type.BOSS;
            case "TOWER_CHALLENGED"->Type.TOWER;case "ACHIEVEMENT_CLAIMED"->Type.ACHIEVEMENT;
            case "EQUIPMENT_REFINED","EQUIPMENT_ASCENDED","EQUIPMENT_ENHANCED"->Type.EQUIPMENT;
            case "COOPERATIVE_EXPEDITION_FINISHED"->Type.EXPEDITION;case "CLAN_MISSION_CLAIMED"->Type.CLAN;
            default->null;
        };
        if(type==null)return;
        LinkedHashSet<UUID> owners=new LinkedHashSet<>();
        if(type==Type.EXPEDITION){if(payload.get("participantIds") instanceof Collection<?> ids)ids.stream().limit(3).map(PlayerActivityRecorder::uuid).filter(Objects::nonNull).forEach(owners::add);}
        else{UUID id=uuid(payload.get(type==Type.EQUIPMENT?"actorId":"playerId"));if(id!=null)owners.add(id);}
        if(owners.isEmpty())return;
        View view=describe(eventType,type,payload);
        for(UUID owner:owners)repository.record(owner,eventId,view);
    }
    private View describe(String event,Type type,Map<String,Object> p){
        List<Map<?,?>> rewards=new ArrayList<>();
        String listKey=type==Type.BOSS?(event.equals("BOSS_CHALLENGED")?"drops":"rewards"):"items";
        if(p.get(listKey) instanceof Collection<?> list)for(Object row:list)if(row instanceof Map<?,?> map)rewards.add(map);
        Set<String> codes=new LinkedHashSet<>();
        rewards.stream().limit(100).forEach(r->{String code=rewardCode(r);if(!code.isBlank())codes.add(code);});
        for(String key:List.of("chestCode","itemCode","coreCode")){String c=text(p,key);if(!c.isBlank())codes.add(c);}
        Map<String,String> names=repository.itemNames(codes);
        List<String> details=new ArrayList<>();
        long bits=number(p,p.containsKey("bitsGained")?"bitsGained":"bits");if(bits>0)details.add("+"+bits+" Bits");
        long xp=number(p,"xpGained");if(xp>0)details.add("+"+xp+" XP");
        String title,summary;
        switch(type){
            case VIP_SHOP->{title="Pack da Loja VIP recebido";summary=number(p,"quantity")+" × "+label(p,"itemName","Baú");details.add("Pedido: "+text(p,"orderId"));}
            case MERCHANT->{title="Compra no Comerciante Itinerante";summary=number(p,"quantity")+" × "+label(p,"itemName","Item");details.add("Custo: "+number(p,"costBits")+" Bits");}
            case BIRTH->{title="Digimon nasceu";summary=label(p,"digimonName","Digimon");details.add("Raridade: "+rarityLabel(text(p,"rarity")));details.add("Grade: "+label(p,"grade","Não informada"));details.add("Digitama: "+label(p,"digitamaName","Digitama"));}
            case EVOLUTION->{title="Digievolução concluída";summary=label(p,"previousName","Digimon")+" → "+label(p,"targetName",label(p,"digimonName","Digimon"));details.add("Parceiro: "+label(p,"digimonName","Digimon"));details.add("Nível: "+number(p,"level"));}
            case REBIRTH->{title="Renascimento concluído";summary=label(p,"previousName","Digimon")+" → "+label(p,"digimonName","Digimon");details.add("Renascimentos: "+number(p,"rebirthCount"));details.add("Raridade: "+rarityLabel(text(p,"rarity")));details.add("Grade: "+label(p,"grade","Não informada"));details.add("Custo: "+number(p,"costBits")+" Bits e "+number(p,"digitalDataCost")+" Dados Digitais");if(Boolean.TRUE.equals(p.get("preserveRarity")))details.add("Raridade preservada com cristal");}
            case FRAGMENT_EXCHANGE->{title="Troca de fragmentos";summary=number(p,"receivedQuantity")+" × "+label(p,"targetName","Fragmento de evolução");}
            case MISSION->{title="Missão resgatada";summary=label(p,"missionName","Recompensas da missão recebidas.");}
            case CHEST->{title="Baú aberto";summary=number(p,"chestQuantity")+" × "+names.getOrDefault(text(p,"chestCode"),"Baú");}
            case BOSS->{title=event.equals("WORLD_BOSS_ATTACKED")?"Ataque ao Chefe Mundial":"Desafio de chefe";summary=label(p,"bossName","Chefe")+" · "+(event.equals("WORLD_BOSS_ATTACKED")?"Ataque realizado":text(p,"status").equals("VICTORY")?"Vitória":"Derrota");long damage=number(p,event.equals("WORLD_BOSS_ATTACKED")?"damage":"damageDealt");details.add("Dano causado: "+damage);}
            case TOWER->{title="Torre Infinita · Andar "+number(p,"floor");summary=Boolean.TRUE.equals(p.get("won"))?"Vitória! Recompensa recebida.":"Derrota nesta tentativa.";details.add("Rodadas: "+number(p,"rounds"));}
            case ACHIEVEMENT->{title="Conquista resgatada";summary=repository.achievementName(text(p,"achievementCode"));}
            case EXPEDITION->{title="Expedição Cooperativa";summary=(text(p,"difficulty").equals("ADVANCED")?"Avançada":"Normal")+" · "+(Boolean.TRUE.equals(p.get("won"))?"Vitória! Recompensa recebida.":"Derrota nesta tentativa.");}
            case CLAN->{title="Missão de clã resgatada";summary=label(p,"missionName","Contribuição concluída");details.add("Para o clã: +"+number(p,"clanXp")+" XP e +"+number(p,"honorMarks")+" HM");}
            case EQUIPMENT->{
                String name=label(p,"equipmentName","Equipamento");
                if(event.equals("EQUIPMENT_REFINED")){title="Refinamento de equipamento";summary=name+" · "+(Boolean.TRUE.equals(p.get("success"))?"Sucesso +"+number(p,"newLevel"):Boolean.TRUE.equals(p.get("destroyed"))?"Falhou; peça destruída":"Falhou; peça preservada");}
                else if(event.equals("EQUIPMENT_ASCENDED")){title="Ascensão de equipamento";summary=name+" · Ascensão "+number(p,"newLevel");}
                else{title="Forja de equipamento";summary=name+" · T"+number(p,"previousTier")+" → T"+number(p,"newTier");details.add("Cópias consumidas: "+number(p,"materialCopies"));String core=text(p,"coreCode");if(!core.isBlank())details.add("Núcleo consumido: "+names.getOrDefault(core,"Núcleo de aprimoramento"));}
                long cost=number(p,"costBits");if(cost>0)details.add("Custo: "+cost+" Bits");
            }
            default->throw new IllegalStateException();
        }
        for(Map<?,?> reward:rewards.stream().limit(100).toList()){
            long quantity=reward.get("quantity") instanceof Number n?n.longValue():reward.containsKey("chestCode")?1:0;
            if(quantity<=0)continue;
            String code=rewardCode(reward);String equipment=value(reward.get("equipmentTemplateName"));
            boolean equip=!equipment.isBlank()||"EQUIPMENT".equals(value(reward.get("type")))||"EQUIPMENT".equals(value(reward.get("itemType")));
            String name=!equipment.isBlank()?equipment:equip?code:names.getOrDefault(code,"Item de recompensa");
            String rarity=value(reward.containsKey("equipmentRarity")?reward.get("equipmentRarity"):reward.get("rarity"));
            details.add(((type==Type.EVOLUTION||type==Type.REBIRTH||type==Type.FRAGMENT_EXCHANGE)?"Consumido: ":"")+quantity+" × "+clip(name,160)+(rarity.isBlank()?"":" · "+rarityLabel(rarity)));
        }
        if(rewards.size()>100)details.add("Há mais itens neste resultado; consulte o inventário e a auditoria com o suporte.");
        String item=text(p,"itemCode");long quantity=number(p,"quantity");
        if(!item.isBlank()&&quantity>0)details.add(quantity+" × "+names.getOrDefault(item,"Item de recompensa"));
        if(p.get("itemsAtStackLimit") instanceof Collection<?> discarded&&!discarded.isEmpty())details.add("Houve excedentes descartados por limite de estoque, conforme a opção de abertura escolhida.");
        return new View(type,clip(title,200),clip(summary,500),List.copyOf(details));
    }
    private static String rarityLabel(String code){return switch(code){case "COMMON"->"Comum";case "RARE"->"Raro";case "EPIC"->"Épico";case "LEGENDARY"->"Lendário";default->"Raridade especial";};}
    private static String rewardCode(Map<?,?> r){for(String key:List.of("materialCode","itemCode","chestCode","code","itemType")){String v=value(r.get(key));if(!v.isBlank())return v;}return "";}
    private static UUID uuid(Object value){try{return UUID.fromString(String.valueOf(value));}catch(RuntimeException e){return null;}}
    private static String value(Object v){return v instanceof String s?clip(s,160):"";}
    private static String text(Map<String,Object> p,String key){return value(p.get(key));}
    private static String label(Map<String,Object> p,String key,String fallback){String value=text(p,key);return value.isBlank()?fallback:value;}
    private static long number(Map<String,Object> p,String key){return p.get(key) instanceof Number n?Math.max(0,n.longValue()):0;}
    private static String clip(String text,int max){return text.length()>max?text.substring(0,max):text;}
}
