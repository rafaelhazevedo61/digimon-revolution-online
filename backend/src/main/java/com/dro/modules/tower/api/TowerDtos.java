package com.dro.modules.tower.api;

import com.dro.modules.tower.domain.TowerRules.*;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.UUID;
import java.util.List;

public final class TowerDtos {
    private TowerDtos() {}
    public record Challenge(@NotNull UUID teamId, @NotNull UUID requestId, @PositiveOrZero long expectedAttempts) {}
    public record MemberHealth(UUID digimonId, String name, int remainingHp, int maxHp) {}
    public record Result(UUID requestId, long floor, boolean won, int rounds, String teamName, String enemyName,
                         Reward reward, List<MemberHealth> members, com.dro.modules.tower.domain.TowerCombat.Result combat) {
        public Result { members = List.copyOf(members); }
        public Result(UUID requestId,long floor,boolean won,int rounds,String teamName,String enemyName,Reward reward,List<MemberHealth> members){this(requestId,floor,won,rounds,teamName,enemyName,reward,members,null);}
    }
    public record Page(long highestFloor, long attempts, Instant serverTime, Instant availableAt, Floor nextFloor, Result lastResult, boolean cooldownEnabled) {}
}
