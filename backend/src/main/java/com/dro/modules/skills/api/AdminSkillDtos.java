package com.dro.modules.skills.api;

import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.UUID;

public final class AdminSkillDtos {
    private AdminSkillDtos() {}
    public record Definition(String code,String species,String stage,String kind,String name,int power,int growth,int cooldown,int duration,long version) {}
    public record Save(@NotBlank @Size(max=120) String name,@Min(1) @Max(300) int power,
        @Min(0) @Max(30) int growth,@Min(0) @Max(20) int cooldown,@Min(1) @Max(5) int duration,
        @NotNull @Min(0) Long expectedVersion) {}
    public record Change(long id,UUID actorId,String actorName,Instant createdAt,Definition before,Definition after) {}
}
