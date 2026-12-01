package com.dro.modules.merchant.api;

import com.dro.modules.digimon.domain.enums.Stage;
import jakarta.validation.constraints.*;
import java.util.List;

public final class AdminMerchantDtos {
    private AdminMerchantDtos() {}
    public enum Group { BASIC, PROGRESSION, SPECIAL }
    public record Save(@NotBlank @Size(max=80) String itemCode,@NotNull Group group,
                       @Min(1) int priceBits,@Min(1) @Max(99) int purchaseLimit,
                       @NotNull Stage requiredStage,@NotNull Boolean active) {}
    public record Active(@NotNull Boolean active) {}
    public record Entry(int id,String itemCode,String name,String rarity,Group group,
                        int priceBits,int purchaseLimit,Stage requiredStage,boolean active) {}
    public record Item(String code,String name,String category,String rarity) {}
}
