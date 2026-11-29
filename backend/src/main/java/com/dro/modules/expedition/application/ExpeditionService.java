package com.dro.modules.expedition.application;

import com.dro.modules.expedition.api.ExpeditionDtos.*;
import com.dro.modules.expedition.domain.ExpeditionRules;
import com.dro.modules.expedition.domain.ExpeditionRules.Stats;
import com.dro.modules.expedition.infra.ExpeditionRepository;
import com.dro.modules.expedition.infra.ExpeditionRepository.State;
import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.*;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.arena.application.DigimonPowerService;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.mission.domain.MissionStatus;
import com.dro.modules.mission.infra.MissionInstanceRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.util.*;

@Service
public class ExpeditionService {
    private final ExpeditionRepository rooms;private final PlayerRepository players;private final DigimonRepository digimons;
    private final DigimonPowerService power;private final MissionInstanceRepository missions;private final AddItemUseCase grant;
    private final ItemDefinitionRepository items;private final TransactionAuditPublisher audit;
    private static final Set<DigimonStatus> USABLE=Set.of(DigimonStatus.ACTIVE,DigimonStatus.HATCHED,DigimonStatus.STORED);
    public ExpeditionService(ExpeditionRepository rooms,PlayerRepository players,DigimonRepository digimons,DigimonPowerService power,
            MissionInstanceRepository missions,AddItemUseCase grant,ItemDefinitionRepository items,TransactionAuditPublisher audit){
        this.rooms=rooms;this.players=players;this.digimons=digimons;this.power=power;this.missions=missions;this.grant=grant;this.items=items;this.audit=audit;
    }
    private LocalDate today(){return LocalDate.now(ZoneId.of("America/Sao_Paulo"));}
    private Player player(UUID id){return players.findByIdForUpdate(id).orElseThrow(()->new NotFoundException("Jogador não encontrado"));}
    private State state(String code,boolean lock){
        if(code==null||!code.matches("(?i)[a-f0-9]{12}"))throw new BadRequestException("Código de sala inválido");
        return rooms.room(code.toUpperCase(Locale.ROOT),lock).orElseThrow(()->new NotFoundException("Sala não encontrada"));
    }
    private void open(State r){if(!r.status().equals("OPEN")||!Instant.now().isBefore(r.expiresAt()))throw new ConflictException("Esta sala foi encerrada ou expirou");}
    private Member member(State r,UUID id){return rooms.members(r.id()).stream().filter(m->m.playerId().equals(id)).findFirst().orElseThrow(()->new ForbiddenException("Você não participa desta sala"));}
    private void free(UUID id){rooms.releaseExpired(id);if(rooms.current(id).isPresent())throw new ConflictException("Você já participa de uma sala aberta");}
    private Digimon usable(UUID playerId,UUID id,String difficulty,boolean lock){
        var d=(lock?digimons.findByIdForUpdate(id):digimons.findById(id)).orElseThrow(()->new NotFoundException("Digimon não encontrado"));
        if(!playerId.equals(d.getPlayerId())||d.isBot()||!USABLE.contains(d.getStatus()))throw new ConflictException("Parceiro indisponível ou de outro jogador");
        var def=ExpeditionRules.definition(difficulty,2);
        if(d.getStage()==null||d.getStage().ordinal()<Stage.valueOf(def.stage()).ordinal()||d.getLevel()<def.level())throw new ConflictException("Requer estágio "+def.stage()+" e nível "+def.level());
        if(missions.existsByPlayerIdAndAnyDigimonIdAndStatusIn(playerId,List.of(id),List.of(MissionStatus.RUNNING,MissionStatus.COMPLETED)))throw new ConflictException("O parceiro está em missão. Resgate o resultado antes de participar");
        return d;
    }
    private String difficulty(String code){if(!Set.of("NORMAL","ADVANCED").contains(code))throw new BadRequestException("Dificuldade inválida");return code;}
    @Transactional(readOnly=true)
    public Overview overview(UUID id){
        if(!players.existsById(id))throw new NotFoundException("Jogador não encontrado");
        var busy=rooms.busy(id);
        var candidates=digimons.findByPlayerId(id).stream().filter(d->!d.isBot()&&USABLE.contains(d.getStatus()))
            .sorted(Comparator.comparing(Digimon::getLevel).reversed().thenComparing(Digimon::getId))
            .map(d->new Candidate(d.getId(),d.getName(),d.getStage().name(),d.getLevel(),busy.contains(d.getId()))).toList();
        return new Overview(id,ExpeditionRules.catalog(2),candidates,rooms.publicRooms(),rooms.current(id).map(c->room(id,c)).orElse(null),rooms.recent(id),rooms.attempts(id,today()),ExpeditionRules.DAILY_ATTEMPTS);
    }
    @Transactional(readOnly=true)
    public Room room(UUID id,String code){
        var r=state(code,false);var members=rooms.members(r.id());
        if(members.stream().noneMatch(m->m.playerId().equals(id))&&(!r.publicRoom()||!r.status().equals("OPEN")))throw new ForbiddenException("Sala privada ou resultado restrito aos participantes");
        String status=r.status().equals("OPEN")&&!Instant.now().isBefore(r.expiresAt())?"EXPIRED":r.status();
        return new Room(r.code(),r.leaderId(),r.difficulty(),r.publicRoom(),status,r.version(),r.expiresAt(),members,r.result());
    }
    @Transactional
    public Room create(UUID id,Create request){
        difficulty(request.difficulty());player(id);free(id);usable(id,request.digimonId(),request.difficulty(),false);
        if(rooms.attempts(id,today())>=ExpeditionRules.DAILY_ATTEMPTS)throw new ConflictException("Limite diário de 3 tentativas atingido");
        String code=UUID.randomUUID().toString().replace("-","").substring(0,12).toUpperCase(Locale.ROOT);UUID roomId=UUID.randomUUID();
        rooms.create(roomId,code,id,request.difficulty(),request.publicRoom(),Instant.now().plusSeconds(1800));rooms.join(roomId,id,request.digimonId());return room(id,code);
    }
    @Transactional
    public Room join(UUID id,String code,Join request){
        var r=state(code,true);open(r);player(id);
        if(rooms.members(r.id()).stream().anyMatch(m->m.playerId().equals(id)))return room(id,code);
        free(id);if(rooms.members(r.id()).size()>=3)throw new ConflictException("Sala lotada");
        if(rooms.attempts(id,today())>=ExpeditionRules.DAILY_ATTEMPTS)throw new ConflictException("Limite diário de 3 tentativas atingido");
        usable(id,request.digimonId(),r.difficulty(),false);rooms.join(r.id(),id,request.digimonId());return room(id,code);
    }
    @Transactional
    public Room ready(UUID id,String code,Ready request){
        var r=state(code,true);open(r);var m=member(r,id);player(id);usable(id,request.digimonId(),r.difficulty(),false);
        if(!m.digimonId().equals(request.digimonId()))rooms.reset(r.id());
        rooms.ready(r.id(),id,request.digimonId(),request.ready());return room(id,code);
    }
    @Transactional
    public void leave(UUID id,String code){var r=state(code,true);open(r);member(r,id);if(r.leaderId().equals(id))rooms.cancel(r.id());else rooms.leave(r.id(),id);}

    @Transactional
    public Room start(UUID id,String code,Start request){
        var r=state(code,true);
        if(!r.leaderId().equals(id))throw new ForbiddenException("Apenas o líder pode iniciar");
        if(r.result()!=null&&r.result().requestId().equals(request.requestId()))return room(id,code);
        open(r);if(r.version()!=request.expectedVersion())throw new ConflictException("A formação mudou. Atualize a sala antes de iniciar");
        var members=rooms.members(r.id());
        if(members.size()<2||members.size()>3||members.stream().anyMatch(m->!m.ready()))throw new ConflictException("São necessários 2–3 participantes e todos devem estar prontos");
        Map<UUID,Player> accounts=new HashMap<>();
        members.stream().map(Member::playerId).sorted().forEach(p->accounts.put(p,player(p)));
        LocalDate day=today();
        Map<UUID,Digimon> partners=new HashMap<>();
        members.stream().sorted(Comparator.comparing(Member::digimonId)).forEach(m->partners.put(m.digimonId(),usable(m.playerId(),m.digimonId(),r.difficulty(),true)));
        open(r);if(!rooms.allActive(r.id(),members.size()))throw new ConflictException("A sala expirou. Monte uma nova expedição");
        for(var m:members)if(rooms.attempts(m.playerId(),day)>=ExpeditionRules.DAILY_ATTEMPTS)throw new ConflictException("Um participante atingiu o limite diário de 3 tentativas");
        var stats=members.stream().map(m->power.effectiveStats(partners.get(m.digimonId()),accounts.get(m.playerId()).getClanId())).map(s->new Stats(s.hp(),s.attack(),s.defense())).toList();
        var def=ExpeditionRules.definition(r.difficulty(),members.size());var battle=ExpeditionRules.fight(stats,def.encounters());
        if(battle.won()) {
            var chest=items.findByCode("CHEST_COOPERATIVE_EXPEDITION").orElseThrow(()->new ConflictException("Baú da expedição indisponível"));
            for(var m:members){var p=accounts.get(m.playerId());if((long)p.getBits()+def.bits()>Integer.MAX_VALUE)throw new ConflictException("Um participante atingiu o limite de Bits");grant.addMaterialToPlayer(p.getId(),chest,def.chests());p.addBits(def.bits());players.save(p);}
        }
        List<Health> health=new ArrayList<>();
        for(int i=0;i<members.size();i++){var m=members.get(i);health.add(new Health(m.playerId(),m.username(),m.digimonId(),partners.get(m.digimonId()).getName(),stats.get(i).hp(),battle.remainingHp().get(i)));rooms.countAttempt(m.playerId(),day);}
        var result=new Result(request.requestId(),battle.won(),battle.won()?def.bits():0,battle.won()?def.chests():0,List.copyOf(health),battle.waves());rooms.finish(r.id(),result);
        audit.success("cooperative-expedition:"+r.id(),"COOPERATIVE_EXPEDITION_FINISHED","Expedition",r.id().toString(),Map.of("leaderId",id.toString(),"difficulty",r.difficulty(),"participants",members.size(),"participantIds",members.stream().map(m->m.playerId().toString()).toList(),"bits",result.bits(),"itemCode","CHEST_COOPERATIVE_EXPEDITION","quantity",result.chests(),"won",battle.won()));
        return room(id,code);
    }
}
