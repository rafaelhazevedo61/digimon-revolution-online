package com.dro.modules.skills.application;

import com.dro.modules.skills.api.AdminSkillDtos.*;
import com.dro.modules.skills.domain.SkillCombat;
import com.dro.modules.skills.infra.AdminSkillRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class AdminSkillService {
    private final AdminSkillRepository repository;private final TransactionAuditPublisher audit;
    public AdminSkillService(AdminSkillRepository repository,TransactionAuditPublisher audit){this.repository=repository;this.audit=audit;}
    @Transactional(readOnly=true) public List<Definition> list(String query,String kind){
        String q=query==null?"":query.strip(),k=kind==null?"":kind.strip();
        if(q.length()>100)throw new BadRequestException("Busca deve ter no máximo 100 caracteres");
        if(!k.isEmpty())try{SkillCombat.Kind.valueOf(k);}catch(IllegalArgumentException e){throw new BadRequestException("Tipo de técnica inválido");}
        return repository.list(q,k);
    }
    @Transactional(readOnly=true) public List<Change> history(String code){return repository.history(code);}
    @Transactional public Definition save(UUID actor,String code,Save request){
        Definition before=repository.lock(code).orElseThrow(()->new NotFoundException("Técnica não encontrada"));
        if(request.expectedVersion()==null||request.expectedVersion()!=before.version())throw new ConflictException("Esta técnica foi alterada. Recarregue antes de salvar");
        String name=request.name().strip();if(name.isEmpty())throw new BadRequestException("Informe o nome da técnica");
        if(before.name().equals(name)&&before.power()==request.power()&&before.growth()==request.growth()&&before.cooldown()==request.cooldown()&&before.duration()==request.duration())return before;
        Definition after=new Definition(before.code(),before.species(),before.stage(),before.kind(),name,request.power(),request.growth(),request.cooldown(),request.duration(),before.version()+1);
        repository.update(after);repository.history(actor,before,after);
        audit.success("admin:skill:"+code+":"+after.version(),"ADMIN_SKILL_UPDATED","SKILL",code,Map.of("actorId",actor.toString(),"adminId",actor.toString(),"before",before,"after",after));
        return after;
    }
}
