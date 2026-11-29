package com.dro.modules.expedition.api;

import com.dro.modules.expedition.domain.ExpeditionRules.*;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.*;

public final class ExpeditionDtos {
    private ExpeditionDtos() {}
    public record Create(@NotBlank String difficulty,boolean publicRoom,@NotNull UUID digimonId) {}
    public record Join(@NotNull UUID digimonId) {}
    public record Ready(@NotNull UUID digimonId,boolean ready) {}
    public record Start(@NotNull UUID requestId,@Min(0) long expectedVersion) {}
    public record Candidate(UUID id,String name,String stage,int level,boolean busy) {}
    public record Member(UUID playerId,String username,UUID digimonId,String digimonName,boolean ready,
            String stage,int level,long baseHp,long baseAttack,long baseDefense) {
        public Member(UUID playerId,String username,UUID digimonId,String digimonName,boolean ready) {
            this(playerId,username,digimonId,digimonName,ready,null,0,0,0,0);
        }
    }
    public record Health(UUID playerId,String username,UUID digimonId,String name,long maxHp,long remainingHp) {}
    public record Result(UUID requestId,boolean won,int bits,int chests,List<Health> members,List<Wave> waves) {}
    public record Brief(String code,String difficulty,String leader,int members,Instant expiresAt) {}
    public record Room(String code,UUID leaderId,String difficulty,boolean publicRoom,String status,long version,
                       Instant expiresAt,List<Member> members,Result result) {}
    public record Overview(UUID playerId,List<Definition> catalog,List<Candidate> candidates,List<Brief> publicRooms,
                           Room currentRoom,List<Brief> recent,int attemptsToday,int dailyLimit) {}
}
