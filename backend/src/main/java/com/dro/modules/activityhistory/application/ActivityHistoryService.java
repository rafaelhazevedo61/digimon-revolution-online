package com.dro.modules.activityhistory.application;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.*;
import com.dro.modules.activityhistory.infra.ActivityHistoryRepository;
import com.dro.shared.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.util.*;

@Service
public class ActivityHistoryService {
    public static final ZoneId ZONE=ZoneId.of("America/Sao_Paulo");
    private final ActivityHistoryRepository repository;private final int retentionDays;
    public ActivityHistoryService(ActivityHistoryRepository repository,@Value("${dro.activity-history.retention-days:90}")int days){this.repository=repository;this.retentionDays=Math.max(1,Math.min(3650,days));}
    public int retentionDays(){return retentionDays;}
    @Transactional(readOnly=true)
    public Page page(UUID player,String type,String from,String to,String cursor,int size){
        return page(player,type,from,to,cursor,size,"");
    }
    @Transactional(readOnly=true)
    public Page page(UUID player,String type,String from,String to,String cursor,int size,String query){
        String search=query==null?"":query.strip();
        if(search.length()>100)throw new BadRequestException("Busca deve ter no máximo 100 caracteres");
        if(size<1||size>50)throw new BadRequestException("Tamanho da página deve estar entre 1 e 50");
        Type category;
        LocalDate end,start;long before=Long.MAX_VALUE;
        try{
            category=type==null||type.isBlank()||type.equals("ALL")?null:Type.valueOf(type);
            end=to==null||to.isBlank()?LocalDate.now(ZONE):LocalDate.parse(to);
            start=from==null||from.isBlank()?end.minusDays(29):LocalDate.parse(from);
            if(cursor!=null&&!cursor.isBlank()){if(!cursor.matches("[0-9]{1,19}"))throw new IllegalArgumentException();before=Long.parseLong(cursor);if(before<1)throw new IllegalArgumentException();}
        }catch(RuntimeException e){throw new BadRequestException("Tipo, período ou cursor inválido");}
        if(start.getYear()<1 || end.getYear()>9999) throw new BadRequestException("Período fora do intervalo permitido");
        if(start.isAfter(end))throw new BadRequestException("A data inicial deve ser anterior ou igual à final");
        Instant cutoff=Instant.now().minus(Duration.ofDays(retentionDays));
        Instant first=start.atStartOfDay(ZONE).toInstant();if(first.isBefore(cutoff))first=cutoff;
        List<Entry> rows=repository.list(player,category,first,end.plusDays(1).atStartOfDay(ZONE).toInstant(),before,size+1,search);
        boolean more=rows.size()>size;List<Entry> entries=List.copyOf(rows.subList(0,Math.min(rows.size(),size)));
        return new Page(entries,more?entries.get(entries.size()-1).id():null,retentionDays,start,end);
    }
}
