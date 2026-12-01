package com.dro.modules.merchant.api;

import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.*;

public final class MerchantDtos {
    private MerchantDtos() {}
    public record Buy(@NotNull UUID requestId,@NotBlank @Size(max=80) String rotationId,
                      @Min(1) int offerId,@Min(1) @Max(99) int quantity) {}
    public record Offer(int id,String itemCode,String name,String description,String rarity,String group,
                        int priceBits,int limit,int remaining,String requiredStage,boolean unlocked) {}
    public record PoolItem(String itemCode,String name,String description,String rarity,String group,
                           String requiredStage,boolean unlocked) {}
    public record Overview(String rotationId,Instant serverTime,Instant startsAt,Instant endsAt,
                           int rotationHours,int bits,List<Offer> offers,List<PoolItem> pool) {}
    public record Receipt(UUID requestId,String rotationId,int offerId,String itemName,int quantity,
                          int totalBits,int bitsAfter,Instant purchasedAt) {}
}
