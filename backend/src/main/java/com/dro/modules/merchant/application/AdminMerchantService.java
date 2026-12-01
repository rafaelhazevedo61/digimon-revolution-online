package com.dro.modules.merchant.application;

import com.dro.modules.merchant.api.AdminMerchantDtos.*;
import com.dro.modules.merchant.infra.AdminMerchantRepository;
import com.dro.modules.merchant.infra.MerchantRepository;
import org.springframework.beans.factory.annotation.Value;
import java.time.Instant;
import com.dro.modules.digimon.domain.enums.Stage;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class AdminMerchantService {
    private final AdminMerchantRepository repository;
    private final ItemDefinitionRepository items;
    private final TransactionAuditPublisher audit;
    private final MerchantRepository stock;
    private final int hours;
    public AdminMerchantService(AdminMerchantRepository repository,ItemDefinitionRepository items,TransactionAuditPublisher audit,
                                MerchantRepository stock,@Value("${dro.merchant.rotation-hours:6}")int hours){
        this.repository=repository;this.items=items;this.audit=audit;this.stock=stock;this.hours=hours;
    }
    @Transactional(readOnly=true)
    public List<Entry> list(){return repository.list();}
    @Transactional(readOnly=true)
    public List<Item> search(String query){
        String value=query==null?"":query.strip();
        if(value.length()>100)throw new BadRequestException("Busca deve ter no máximo 100 caracteres");
        return repository.items(value);
    }
    @Transactional
    public Entry save(UUID actor,Integer id,Save input){
        validate(input);
        Save request=new Save(input.itemCode(),input.group(),input.priceBits(),input.purchaseLimit(),Stage.BABY,input.active());
        repository.lockCatalog();
        List<Entry> rows=repository.list();
        if(id!=null)find(rows,id);
        if(rows.stream().anyMatch(e->e.itemCode().equals(request.itemCode())&&(id==null||e.id()!=id)))
            throw new ConflictException("Este item já está cadastrado no comerciante, inclusive se estiver inativo");
        var definition=items.findByCode(request.itemCode()).orElseThrow(()->new NotFoundException("Item não encontrado no catálogo"));
        Entry candidate=new Entry(id==null?-1:id,request.itemCode(),definition.getName(),definition.getRarity(),
                request.group(),request.priceBits(),request.purchaseLimit(),request.requiredStage(),request.active());
        requireMinimums(rows,id,candidate);
        freezeCurrentRotation();
        int savedId;
        if(id==null)savedId=repository.create(request);
        else{repository.update(id,request);savedId=id;}
        Entry saved=new Entry(savedId,candidate.itemCode(),candidate.name(),candidate.rarity(),candidate.group(),
                candidate.priceBits(),candidate.purchaseLimit(),candidate.requiredStage(),candidate.active());
        publish(actor,id==null?"CREATED":"UPDATED",saved);
        return saved;
    }
    @Transactional
    public Entry active(UUID actor,int id,Boolean active){
        if(active==null)throw new BadRequestException("Informe o status da oferta");
        repository.lockCatalog();List<Entry> rows=repository.list();Entry old=find(rows,id);
        if(old.active()==active)return old;
        Entry next=new Entry(old.id(),old.itemCode(),old.name(),old.rarity(),old.group(),old.priceBits(),
                old.purchaseLimit(),Stage.BABY,active);
        requireMinimums(rows,id,next);
        freezeCurrentRotation();
        repository.update(id,new Save(next.itemCode(),next.group(),next.priceBits(),next.purchaseLimit(),next.requiredStage(),next.active()));
        publish(actor,"ACTIVE_CHANGED",next);return next;
    }
    private void freezeCurrentRotation(){stock.stock(MerchantRotation.at(Instant.now(),hours));}
    private Entry find(List<Entry> rows,int id){
        return rows.stream().filter(e->e.id()==id).findFirst().orElseThrow(()->new NotFoundException("Oferta não encontrada no catálogo"));
    }
    private void validate(Save r){
        if(r==null||r.itemCode()==null||r.itemCode().isBlank()||r.itemCode().length()>80||r.group()==null||
           r.priceBits()<1||r.purchaseLimit()<1||r.purchaseLimit()>99||r.active()==null)
            throw new BadRequestException("Confira item, grupo, preço, limite e status");
    }
    private void requireMinimums(List<Entry> rows,Integer replacing,Entry candidate){
        EnumMap<Group,Integer> counts=new EnumMap<>(Group.class);
        rows.stream().filter(e->replacing==null||e.id()!=replacing).filter(Entry::active)
                .forEach(e->counts.merge(e.group(),1,Integer::sum));
        if(candidate.active())counts.merge(candidate.group(),1,Integer::sum);
        if(counts.getOrDefault(Group.BASIC,0)<3||counts.getOrDefault(Group.PROGRESSION,0)<2||counts.getOrDefault(Group.SPECIAL,0)<1)
            throw new ConflictException("Mantenha pelo menos 3 essenciais, 2 de progressão e 1 especial ativos. Cadastre ou ative uma substituição antes.");
    }
    private void publish(UUID actor,String action,Entry entry){
        audit.success("merchant-admin:"+UUID.randomUUID(),"ADMIN_MERCHANT_CATALOG_"+action,"MERCHANT_CATALOG",String.valueOf(entry.id()),
                Map.of("actorId",actor.toString(),"itemCode",entry.itemCode(),"group",entry.group().name(),
                        "priceBits",entry.priceBits(),"purchaseLimit",entry.purchaseLimit(),
                        "requiredStage",entry.requiredStage().name(),"active",entry.active()));
    }
}
