package com.dro.modules.vippacks;

import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.*;

public final class VipOrderDtos {
 private VipOrderDtos() {}
 public enum Status { WAITING_PAYMENT, UNDER_REVIEW, DELIVERED, CANCELLED }
 public record Create(@NotNull UUID requestId,@NotBlank @Size(max=60) String packCode,
                      @Min(1) @Max(100000000) int expectedPriceInCents,@Min(0) int expectedVersion) {
  public Create(UUID requestId,String packCode,int expectedPriceInCents){this(requestId,packCode,expectedPriceInCents,0);}
 }
 public record Approve(@NotBlank @Size(max=120) @Pattern(regexp="[A-Za-z0-9._:-]{6,120}") String paymentReference) {}
 public record Cancel(@NotBlank @Size(max=500) String reason) {}
 public record Order(UUID id,String packCode,String chestCode,String chestName,int quantity,int priceInCents,
                     String qrImageUrl,Status status,Instant createdAt,Instant submittedAt,Instant deliveredAt,String cancellationReason) {}
 public record AdminOrder(UUID playerId,String username,Order order,String paymentReference,UUID reviewedBy,Instant updatedAt) {}
 public record Page(List<Order> orders,boolean hasMore) {}
 public record AdminPage(List<AdminOrder> orders,boolean hasMore) {}
 /** Internal projection, never returned to player endpoints. */
 public record Stored(UUID playerId,UUID requestId,String itemCode,Order order) {}
 public record Offer(String code,String chestCode,String chestName,String itemCode,int quantity,Integer priceInCents,
                     Integer purchaseLimit,boolean ordersEnabled,String qrImageUrl,int version) {}
}
