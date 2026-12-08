package com.dro.modules.skills.application;

import com.dro.modules.skills.api.SkillDtos.*;
import com.dro.modules.skills.infra.SkillRepository;
import com.dro.modules.skills.domain.*;
import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.DigimonStatus;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.player.domain.Player;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class SkillService {
    private final SkillRepository repository;private final DigimonRepository digimons;private final PlayerRepository players;private final TransactionAuditPublisher audit;
    public SkillService(SkillRepository repository,DigimonRepository digimons,PlayerRepository players,TransactionAuditPublisher audit){this.repository=repository;this.digimons=digimons;this.players=players;this.audit=audit;}
    private boolean playable(Digimon d){return Set.of(DigimonStatus.ACTIVE,DigimonStatus.STORED,DigimonStatus.HATCHED).contains(d.getStatus());}
    @Transactional(readOnly=true) public List<Partner> partners(UUID player){
        UUID activeId=players.findById(player).orElseThrow(()->new NotFoundException("Jogador não encontrado")).getActiveDigimonId();
        return digimons.findByPlayerId(player).stream().filter(this::playable)
            .sorted(Comparator.comparing((Digimon d)->!d.getId().equals(activeId))
                .thenComparing(Digimon::getName,String.CASE_INSENSITIVE_ORDER).thenComparing(Digimon::getId))
            .map(d->new Partner(d.getId(),d.getName(),d.getLevel(),d.getStage().name(),d.getRebirthCount(),d.getId().equals(activeId))).toList();
    }
    private Player player(UUID id){return players.findByIdForUpdate(id).orElseThrow(()->new NotFoundException("Jogador não encontrado"));}
    private Digimon owned(UUID player,UUID id){return digimons.findByIdForUpdate(id).filter(d->player.equals(d.getPlayerId())&&playable(d)).orElseThrow(()->new NotFoundException("Digimon indisponível para esta conta"));}
    @Transactional public Overview overview(UUID player,UUID id){Player p=player(player);Digimon d=owned(player,id);repository.learn(d);return view(p,d);}
    private Overview view(Player p,Digimon d){return new Overview(d.getId(),d.getName(),d.getLevel(),d.getRebirthCount(),SkillRules.cap(d.getLevel(),d.getRebirthCount()),p.getBits(),repository.list(d),repository.discCount(p.getId()));}
    @Transactional public Overview equip(UUID player,UUID id,List<String> codes){
        if(codes==null||codes.size()>4||new HashSet<>(codes).size()!=codes.size()||codes.stream().anyMatch(Objects::isNull))throw new BadRequestException("Selecione até quatro técnicas distintas");
        Player p=player(player);Digimon d=owned(player,id);repository.learn(d);
        Set<String> learned=new HashSet<>(repository.list(d).stream().map(Entry::code).toList());
        if(!learned.containsAll(codes))throw new BadRequestException("Equipe apenas técnicas aprendidas por este Digimon");
        repository.equip(id,codes);return view(p,d);
    }
    @Transactional public Overview train(UUID player,UUID id,Train request){
        Player p=player(player);Digimon d=owned(player,id);repository.learn(d);
        String fingerprint=id+":"+request.code()+":"+request.expectedLevel()+":BITS";var prior=repository.receipt(player,request.requestId());
        if(prior.isPresent()){if(!prior.get().equals(fingerprint))throw new ConflictException("Identificador já utilizado em outro treinamento");return view(p,d);}
        Entry skill=repository.list(d).stream().filter(s->s.code().equals(request.code())).findFirst().orElseThrow(()->new BadRequestException("Técnica não aprendida"));
        if(skill.trainedLevel()!=request.expectedLevel())throw new ConflictException("O nível foi atualizado. Recarregue as técnicas");
        if(skill.trainedLevel()>=skill.cap())throw new BadRequestException("Limite atual da técnica atingido");
        int cost=SkillRules.cost(skill.trainedLevel());if(!p.spendBits(cost))throw new UnprocessableException("Bits insuficientes");
        repository.train(id,skill.code());players.save(p);repository.receipt(player,request.requestId(),id,skill.code(),skill.trainedLevel(),cost);
        audit.success("skill-train:"+player+":"+request.requestId(),"SKILL_TRAINED","DIGIMON",id.toString(),Map.of("playerId",player.toString(),"skillName",skill.name(),"level",skill.trainedLevel()+1,"costBits",cost));
        return view(p,d);
    }
    @Transactional public Overview trainWithDisc(UUID player,UUID id,Train request){
        Player p=player(player);Digimon d=owned(player,id);repository.learn(d);
        String fingerprint=id+":"+request.code()+":"+request.expectedLevel()+":DISC";
        var prior=repository.receipt(player,request.requestId());
        if(prior.isPresent()){if(!prior.get().equals(fingerprint))throw new ConflictException("Identificador já utilizado em outro treinamento");return view(p,d);}
        Entry skill=repository.list(d).stream().filter(s->s.code().equals(request.code())).findFirst().orElseThrow(()->new BadRequestException("Técnica não aprendida"));
        if(skill.trainedLevel()!=request.expectedLevel())throw new ConflictException("O nível foi atualizado. Recarregue as técnicas");
        if(skill.trainedLevel()>=skill.cap())throw new BadRequestException("Limite atual da técnica atingido");
        if(!repository.consumeDisc(player))throw new UnprocessableException("Você não possui um Disco de Técnica disponível");
        repository.train(id,skill.code());repository.receipt(player,request.requestId(),id,skill.code(),skill.trainedLevel(),0,"DISC");
        audit.success("skill-train:"+player+":"+request.requestId(),"SKILL_TRAINED","DIGIMON",id.toString(),Map.of("playerId",player.toString(),"digimonName",d.getName(),"skillName",skill.name(),"level",skill.trainedLevel()+1,"costBits",0,"itemCode","SKILL_TRAINING_DISC","quantity",1,"paymentMethod","DISC"));
        return view(p,d);
    }
    @Transactional public void learnCurrent(Digimon d){if(d!=null&&d.getDigimonInfoId()!=null)repository.learn(d);}
    @Transactional public void inherit(Digimon previous,Digimon next){repository.learn(previous);repository.inherit(previous.getId(),next.getId());repository.learn(next);}
    @Transactional(readOnly=true) public List<SkillCombat.Technique> loadout(Digimon d){return repository.loadout(d);}
    @Transactional public void saveBattle(UUID match,SkillCombat.Result result){repository.saveBattle(match,result);}
    @Transactional(readOnly=true) public SkillCombat.Result battle(UUID player,UUID match){return repository.battle(player,match);}
}
