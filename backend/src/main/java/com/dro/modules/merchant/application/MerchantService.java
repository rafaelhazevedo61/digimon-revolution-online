package com.dro.modules.merchant.application;

import com.dro.modules.merchant.api.MerchantDtos.*;
import com.dro.modules.merchant.infra.MerchantRepository;
import com.dro.modules.merchant.infra.MerchantRepository.Stock;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.digimon.domain.enums.Stage;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.util.*;

@Service
public class MerchantService {
    private final MerchantRepository repository;
    private final PlayerRepository players;
    private final ItemDefinitionRepository items;
    private final AddItemUseCase grant;
    private final TransactionAuditPublisher audit;
    private final int hours;
    private final Clock clock;
    @Autowired
    public MerchantService(MerchantRepository repository,PlayerRepository players,ItemDefinitionRepository items,
                           AddItemUseCase grant,TransactionAuditPublisher audit,
                           @Value("${dro.merchant.rotation-hours:6}")int hours){
        this(repository,players,items,grant,audit,hours,Clock.systemUTC());
    }
    MerchantService(MerchantRepository repository,PlayerRepository players,ItemDefinitionRepository items,
                    AddItemUseCase grant,TransactionAuditPublisher audit,int hours,Clock clock){
        MerchantRotation.at(clock.instant(),hours);
        this.repository=repository;this.players=players;this.items=items;this.grant=grant;
        this.audit=audit;this.hours=hours;this.clock=clock;
    }
    @Transactional
    public Overview overview(UUID playerId){
        Player player=players.findById(playerId).orElseThrow(()->new NotFoundException("Jogador não encontrado"));
        Instant now=clock.instant();MerchantRotation rotation=MerchantRotation.at(now,hours);
        List<Stock> stock=repository.stock(rotation);Map<Integer,Integer> used=repository.used(playerId,rotation.id());
        int stage=repository.stage(playerId);
        List<Offer> offers=stock.stream().map(s->new Offer(s.id(),s.code(),s.name(),s.description(),s.rarity(),s.group(),s.price(),s.limit(),Math.max(0,s.limit()-used.getOrDefault(s.id(),0)),Stage.values()[s.stage()].name(),stage>=s.stage())).toList();
        return new Overview(rotation.id(),now,rotation.startsAt(),rotation.endsAt(),hours,player.getBits(),offers,repository.pool(stage));
    }
    @Transactional
    public Receipt buy(UUID playerId,Buy request){
        if(request==null||request.requestId()==null||request.rotationId()==null||request.rotationId().length()>80||request.offerId()<1||request.quantity()<1||request.quantity()>99)throw new BadRequestException("Compra inválida");
        Player player=players.findByIdForUpdate(playerId).orElseThrow(()->new NotFoundException("Jogador não encontrado"));
        var previous=repository.receipt(playerId,request.requestId());
        if(previous.isPresent()){
            Receipt r=previous.get();
            if(!r.rotationId().equals(request.rotationId())||r.offerId()!=request.offerId()||r.quantity()!=request.quantity())throw new ConflictException("Identificador já utilizado em outra compra");
            return r;
        }
        MerchantRotation rotation=MerchantRotation.at(clock.instant(),hours);
        if(!rotation.id().equals(request.rotationId()))throw new ConflictException("O estoque foi renovado. Atualize as ofertas.");
        Stock offer=repository.stock(rotation).stream().filter(s->s.id()==request.offerId()).findFirst().orElseThrow(()->new NotFoundException("Oferta não encontrada nesta rotação"));
        if(!clock.instant().isBefore(rotation.endsAt()))throw new ConflictException("O estoque foi renovado. Atualize as ofertas.");
        if(repository.stage(playerId)<offer.stage())throw new BadRequestException("Seu Digimon ainda não atingiu o estágio exigido");
        int used=repository.used(playerId,rotation.id()).getOrDefault(offer.id(),0);
        if(request.quantity()>offer.limit()-used)throw new ConflictException("Estoque individual insuficiente nesta rotação");
        long cost=(long)offer.price()*request.quantity();
        if(cost>Integer.MAX_VALUE||player.getBits()<cost)throw new UnprocessableException("Bits insuficientes");
        var item=items.findByCode(offer.code()).orElseThrow(()->new NotFoundException("Item da oferta indisponível"));
        grant.addMaterialToPlayer(playerId,item,request.quantity());
        if(!player.spendBits((int)cost))throw new UnprocessableException("Bits insuficientes");
        players.save(player);
        Receipt receipt=new Receipt(request.requestId(),rotation.id(),offer.id(),offer.name(),request.quantity(),(int)cost,player.getBits(),clock.instant());
        repository.save(playerId,receipt);
        audit.success("merchant:"+playerId+":"+request.requestId(),"MERCHANT_PURCHASED","PLAYER",playerId.toString(),Map.of("playerId",playerId.toString(),"itemName",offer.name(),"quantity",request.quantity(),"costBits",cost));
        return receipt;
    }
}
