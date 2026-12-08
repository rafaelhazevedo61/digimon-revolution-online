package com.dro.modules.skills.api;

import jakarta.validation.constraints.*;
import java.util.*;
public final class SkillDtos {
    private SkillDtos() {}
    public record Partner(UUID id,String name,int level,String stage,int rebirths,boolean active) {}
    public record Entry(String code,String name,String species,String kind,int trainedLevel,int effectiveLevel,int cap,int nextCost,int cooldown,int power,int growth,int duration,Integer priority) {}
    public record Overview(UUID digimonId,String name,int level,int rebirths,int cap,int bits,List<Entry> skills,int trainingDiscs) {
        public Overview(UUID digimonId,String name,int level,int rebirths,int cap,int bits,List<Entry> skills){this(digimonId,name,level,rebirths,cap,bits,skills,0);}
    }
    public record Loadout(@NotNull @Size(max=4) List<@NotBlank String> skills) {}
    public record Train(@NotNull UUID requestId,@NotBlank String code,@Min(1) @Max(9) int expectedLevel) {}
}
