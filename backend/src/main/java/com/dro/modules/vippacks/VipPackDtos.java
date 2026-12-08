package com.dro.modules.vippacks;

import jakarta.validation.constraints.*;

public final class VipPackDtos {
 private VipPackDtos() {}
 public record Save(@NotBlank @Pattern(regexp="^[A-Z][A-Z0-9_]{2,59}$") String code,
                    @NotBlank @Size(max=100) String chestCode,
                    @Min(1) @Max(999) int quantity,
                    @Min(1) @Max(100000000) Integer priceInCents,
                    @Min(1) @Max(1000000) Integer purchaseLimit,
                    @NotNull Boolean active,@Min(0) @Max(10000) int sortOrder,
                    @Min(0) Integer version, Boolean ordersEnabled, @Size(max=1000) String qrImageUrl) {
  public Save(String code,String chestCode,int quantity,Integer priceInCents,Integer purchaseLimit,Boolean active,int sortOrder,Integer version){this(code,chestCode,quantity,priceInCents,purchaseLimit,active,sortOrder,version,false,null);}
 }
 public record Pack(String code,String chestCode,String chestName,String chestDescription,int quantity,
                    Integer priceInCents,Integer purchaseLimit,boolean active,int sortOrder,int version,boolean ordersEnabled,String qrImageUrl) {
  public Pack(String code,String chestCode,String chestName,String chestDescription,int quantity,Integer priceInCents,Integer purchaseLimit,boolean active,int sortOrder,int version){this(code,chestCode,chestName,chestDescription,quantity,priceInCents,purchaseLimit,active,sortOrder,version,false,null);}
 }
 public record Chest(String code,String name) {}
 public record Catalog(boolean purchaseEnabled,java.util.List<Pack> packs) {}
}
