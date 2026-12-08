package com.dro.modules.inventory.application;

import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.Element;
import com.dro.modules.digimon.domain.enums.DigimonStatus;
import com.dro.modules.digimon.domain.enums.Personality;
import com.dro.modules.digimon.domain.enums.Rarity;
import com.dro.modules.digimon.domain.enums.Trait;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.inventory.api.dto.response.UseItemResponse;
import com.dro.modules.inventory.domain.InventoryItem;
import com.dro.modules.inventory.domain.ItemType;
import com.dro.modules.inventory.infra.InventoryRepository;
import com.dro.modules.mission.domain.MissionTeam;
import com.dro.modules.mission.infra.MissionTeamRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.security.JwtSettings;
import com.dro.shared.security.JwtTokenCodec;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UseItemUseCaseTest {

    @Mock
    private InventoryRepository inventoryRepository;

    @Mock
    private DigimonRepository digimonRepository;

    @Mock
    private PlayerRepository playerRepository;

    @Mock
    private MissionTeamRepository missionTeamRepository;

    @InjectMocks
    private UseItemUseCase useItemUseCase;

    @ParameterizedTest
    @CsvSource({"ENERGY_CELL, 50, 61", "ENERGY_CELL, 98, 101", "ENERGY_CELL, 101, 101",
            "VIP_ENERGY_CHARGE, 50, 101", "VIP_ENERGY_CHARGE, 101, 101"})
    void energyItemRestoresEnergyWithoutOverfilling(ItemType type, int startingEnergy, int expectedEnergy) {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .maxEnergy(101)
                .energy(startingEnergy)
                .lastEnergyUpdate(Instant.now())
                .build();
        InventoryItem item = InventoryItem.builder().itemType(type).quantity(1).build();

        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByPlayerIdAndItemTypeForUpdate(playerId, type))
                .thenReturn(Optional.of(item));

        if (startingEnergy == 101) {
            assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), type))
                    .isInstanceOf(com.dro.shared.exception.UnprocessableException.class);
            assertThat(item.getQuantity()).isEqualTo(1);
            verify(digimonRepository, never()).save(digimon);
        } else {
            UseItemResponse result = useItemUseCase.execute(tokenFor(playerId), type);
            assertThat(result.xpGranted()).isZero();
            assertThat(item.getQuantity()).isZero();
            verify(inventoryRepository).delete(item);
        }
        assertThat(digimon.getEnergy()).isEqualTo(expectedEnergy);
    }

    @ParameterizedTest
    @CsvSource({"ENERGY_CELL, 50, 53, 17, 61", "VIP_ENERGY_CHARGE, 50, 53, 57, 101", "ENERGY_CELL, 101, 59, 0, 101"})
    void energyItemRestoresTeamWithOnlyOneUnit(ItemType type, int firstEnergy, int secondEnergy,
                                               int totalRecovery, int firstMemberEnergy) {
        UUID playerId = UUID.randomUUID();
        UUID teamId = UUID.randomUUID();
        Digimon first = teamMember(playerId, firstEnergy, 101);
        Digimon second = teamMember(playerId, secondEnergy, 59);
        Digimon full = teamMember(playerId, 75, 75);
        List<UUID> ids = List.of(first.getId(), second.getId(), full.getId());
        InventoryItem item = InventoryItem.builder().itemType(type).quantity(2).build();
        MissionTeam team = new MissionTeam(playerId, "Time", ids, first.getId());
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(createPlayer(playerId, null, 1)));
        when(missionTeamRepository.findByIdAndPlayerIdForUpdate(teamId, playerId)).thenReturn(Optional.of(team));
        when(digimonRepository.findAllByIdForUpdate(playerId, ids)).thenReturn(List.of(full, second, first));
        when(inventoryRepository.findByPlayerIdAndItemTypeForUpdate(playerId, type)).thenReturn(Optional.of(item));

        if (totalRecovery == 0) {
            assertThatThrownBy(() -> useItemUseCase.useEnergyOnTeam(tokenFor(playerId), teamId, type, ids))
                    .isInstanceOf(com.dro.shared.exception.UnprocessableException.class)
                    .hasMessageContaining("energia cheia");
            assertThat(item.getQuantity()).isEqualTo(2);
            verify(inventoryRepository, never()).save(item);
        } else {
            assertThat(useItemUseCase.useEnergyOnTeam(tokenFor(playerId), teamId, type, ids)).isEqualTo(totalRecovery);
            assertThat(item.getQuantity()).isEqualTo(1);
            verify(inventoryRepository).save(item);
            assertThat(second.getEnergy()).isEqualTo(59);
        }
        assertThat(first.getEnergy()).isEqualTo(firstMemberEnergy);
        assertThat(full.getEnergy()).isEqualTo(75);
    }

    @Test
    void rejectsRechargeWhenFormationChangedSincePreview() {
        UUID playerId = UUID.randomUUID();
        UUID teamId = UUID.randomUUID();
        UUID memberId = UUID.randomUUID();
        MissionTeam team = new MissionTeam(playerId, "Time", List.of(memberId), memberId);
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(createPlayer(playerId, null, 1)));
        when(missionTeamRepository.findByIdAndPlayerIdForUpdate(teamId, playerId)).thenReturn(Optional.of(team));

        assertThatThrownBy(() -> useItemUseCase.useEnergyOnTeam(tokenFor(playerId), teamId,
                ItemType.ENERGY_CELL, List.of(UUID.randomUUID())))
                .isInstanceOf(com.dro.shared.exception.ConflictException.class);
        verifyNoInteractions(inventoryRepository, digimonRepository);
    }

    @Test
    void teamEnergyPreviewIncludesPassiveRegenerationWithoutChangingTheDigimon() {
        UUID playerId = UUID.randomUUID();
        UUID teamId = UUID.randomUUID();
        Digimon member = teamMember(playerId, 25, 100);
        member.setLastEnergyUpdate(Instant.now().minusSeconds(3_000));
        List<UUID> ids = List.of(member.getId());
        MissionTeam team = new MissionTeam(playerId, "Time", ids, member.getId());
        when(playerRepository.findById(playerId)).thenReturn(Optional.of(createPlayer(playerId, null, 1)));
        when(missionTeamRepository.findByIdAndPlayerId(teamId, playerId)).thenReturn(Optional.of(team));
        when(digimonRepository.findAllById(ids)).thenReturn(List.of(member));
        when(inventoryRepository.findByPlayerIdAndItemType(playerId, ItemType.ENERGY_CELL))
                .thenReturn(Optional.of(InventoryItem.builder().quantity(2).build()));

        var preview = useItemUseCase.previewTeamEnergy(tokenFor(playerId), teamId);
        assertThat(preview.energyCells()).isEqualTo(2);
        assertThat(preview.vipCharges()).isZero();
        assertThat(preview.members()).singleElement().satisfies(energy -> {
            assertThat(energy.energy()).isEqualTo(35);
            assertThat(energy.cellRecovery()).isEqualTo(10);
            assertThat(energy.vipRecovery()).isEqualTo(65);
        });
        assertThat(member.getEnergy()).isEqualTo(25);
    }

    private Digimon teamMember(UUID playerId, int energy, int capacity) {
        return Digimon.builder()
                .id(UUID.randomUUID())
                .playerId(playerId)
                .status(DigimonStatus.STORED)
                .energy(energy)
                .maxEnergy(capacity)
                .lastEnergyUpdate(Instant.now())
                .build();
    }

    @Test
    void rejectsDigitamaThroughGenericUseEndpoint() {
        assertThatThrownBy(() -> useItemUseCase.execute("unused-token", ItemType.DIGITAMA_FIRE))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("tela de incubação");

        verifyNoInteractions(inventoryRepository, digimonRepository, playerRepository);
    }

    @Test
    void rejectsIncubatorThroughGenericUseEndpoint() {
        assertThatThrownBy(() -> useItemUseCase.execute("unused-token", ItemType.INCUBATOR_EPIC))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("tela de incubação");

        verifyNoInteractions(inventoryRepository, digimonRepository, playerRepository);
    }

    @Test
    void consumesUnlockItemAndIncrementsPlayerCapacity() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = mock(Digimon.class);
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.INCUBATION_SLOT_UNLOCK)
                .quantity(1)
                .build();

        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findById(digimonId)).thenReturn(Optional.of(digimon));
        when(digimon.getId()).thenReturn(digimonId);
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.INCUBATION_SLOT_UNLOCK))
                .thenReturn(Optional.of(item));

        useItemUseCase.execute(tokenFor(playerId), ItemType.INCUBATION_SLOT_UNLOCK);

        assertThat(player.getUnlockedIncubationSlots()).isEqualTo(2);
        assertThat(item.getQuantity()).isZero();
        verify(inventoryRepository).delete(item);
        verify(playerRepository).save(player);
        verify(digimonRepository, never()).save(any(Digimon.class));
    }

    @Test
    void consumesMissionSlotUnlockItemAndIncrementsMissionCapacity() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        player.setUnlockedMissionSlots(1);
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .playerId(playerId)
                .itemType(ItemType.MISSION_SLOT_UNLOCK)
                .quantity(1)
                .build();

        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        when(inventoryRepository.findByPlayerIdAndItemTypeForUpdate(playerId, ItemType.MISSION_SLOT_UNLOCK))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), ItemType.MISSION_SLOT_UNLOCK);

        assertThat(response.itemType()).isEqualTo(ItemType.MISSION_SLOT_UNLOCK);
        assertThat(response.message()).isEqualTo("Slot de missão desbloqueado!");
        assertThat(player.getUnlockedMissionSlots()).isEqualTo(2);
        assertThat(item.getQuantity()).isZero();
        verify(inventoryRepository).delete(item);
        verify(playerRepository).save(player);
        verifyNoInteractions(digimonRepository);
    }

    @Test
    void consumesTeamSlotUnlockItemAndIncrementsTeamCapacity() {
        UUID playerId = UUID.randomUUID();
        Player player = createPlayer(playerId, UUID.randomUUID(), 1);
        player.setMaxTeamSlots(3);
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .playerId(playerId)
                .itemType(ItemType.TEAM_SLOT_UNLOCK)
                .quantity(1)
                .build();

        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        when(inventoryRepository.findByPlayerIdAndItemTypeForUpdate(playerId, ItemType.TEAM_SLOT_UNLOCK))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), ItemType.TEAM_SLOT_UNLOCK);

        assertThat(response.itemType()).isEqualTo(ItemType.TEAM_SLOT_UNLOCK);
        assertThat(response.message()).isEqualTo("Slot de time desbloqueado!");
        assertThat(player.getMaxTeamSlots()).isEqualTo(4);
        assertThat(item.getQuantity()).isZero();
        verify(inventoryRepository).delete(item);
        verify(playerRepository).save(player);
        verifyNoInteractions(digimonRepository);
    }

    @Test
    void rejectsTeamSlotUnlockWhenMaximumCapacityIsReached() {
        UUID playerId = UUID.randomUUID();
        Player player = createPlayer(playerId, UUID.randomUUID(), 1);
        player.setMaxTeamSlots(10);
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.TEAM_SLOT_UNLOCK))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("Todos os slots de times");

        verifyNoInteractions(inventoryRepository, digimonRepository);
    }

    @Test
    void rejectsMissionSlotUnlockWhenAllMissionSlotsAreAlreadyUnlocked() {
        UUID playerId = UUID.randomUUID();
        Player player = createPlayer(playerId, UUID.randomUUID(), 1);
        player.setUnlockedMissionSlots(3);
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.MISSION_SLOT_UNLOCK))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("slots de missão");

        verifyNoInteractions(inventoryRepository, digimonRepository);
    }

    @Test
    void consumesXpDiskAndGrantsInstantExperienceBasedOnNextLevelRequirement() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.XP_DISC_10)
                .quantity(2)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.XP_DISC_10))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), ItemType.XP_DISC_10);

        assertThat(response.itemType()).isEqualTo(ItemType.XP_DISC_10);
        assertThat(response.xpGranted()).isEqualTo(100);
        assertThat(response.previousLevel()).isEqualTo(10);
        assertThat(response.currentLevel()).isEqualTo(10);
        assertThat(response.levelUp()).isFalse();
        assertThat(digimon.getExperience()).isEqualTo(100);
        assertThat(item.getQuantity()).isEqualTo(1);
        verify(inventoryRepository).save(item);
        verify(digimonRepository).save(digimon);
    }

    @Test
    void consumesMultipleXpDisksAndReturnsAccumulatedExperience() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.XP_DISC_10)
                .quantity(5)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.XP_DISC_10))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), ItemType.XP_DISC_10, 3);

        assertThat(response.itemType()).isEqualTo(ItemType.XP_DISC_10);
        assertThat(response.quantity()).isEqualTo(3);
        assertThat(response.xpGranted()).isEqualTo(300);
        assertThat(response.previousLevel()).isEqualTo(10);
        assertThat(response.currentLevel()).isEqualTo(10);
        assertThat(response.levelUp()).isFalse();
        assertThat(digimon.getExperience()).isEqualTo(300);
        assertThat(item.getQuantity()).isEqualTo(2);
        verify(inventoryRepository).save(item);
        verify(digimonRepository).save(digimon);
    }

    @Test
    void processesAllDisksInBatchAndReportsLevelUp() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.XP_DISC_10)
                .quantity(10)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.XP_DISC_10))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), ItemType.XP_DISC_10, 10);

        assertThat(response.quantity()).isEqualTo(10);
        assertThat(response.xpGranted()).isEqualTo(1000);
        assertThat(response.previousLevel()).isEqualTo(10);
        assertThat(response.currentLevel()).isEqualTo(11);
        assertThat(response.levelUp()).isTrue();
        assertThat(digimon.getExperience()).isZero();
        verify(inventoryRepository).delete(item);
        verify(digimonRepository).save(digimon);
    }

    @Test
    void rejectsBatchWhenInventoryDoesNotHaveEnoughDisksWithoutChangingState() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.XP_DISC_20)
                .quantity(2)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.XP_DISC_20))
                .thenReturn(Optional.of(item));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.XP_DISC_20, 3))
                .isInstanceOf(com.dro.shared.exception.UnprocessableException.class)
                .hasMessageContaining("Not enough items");

        assertThat(item.getQuantity()).isEqualTo(2);
        assertThat(digimon.getExperience()).isZero();
        verify(inventoryRepository, never()).delete(item);
        verify(inventoryRepository, never()).save(item);
        verify(digimonRepository, never()).save(digimon);
    }

    @ParameterizedTest
    @CsvSource({
            "XP_DISC_1, 10",
            "XP_DISC_3, 30",
            "XP_DISC_5, 50",
            "XP_DISC_10, 100",
            "XP_DISC_15, 150",
            "XP_DISC_20, 200"
    })
    void eachXpDiskUsesItsOwnPercentage(String itemCode, int expectedXp) {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        ItemType itemType = ItemType.valueOf(itemCode);
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(itemType)
                .quantity(2)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, itemType))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), itemType);

        assertThat(response.xpGranted()).isEqualTo(expectedXp);
        assertThat(digimon.getExperience()).isEqualTo(expectedXp);
        assertThat(item.getQuantity()).isEqualTo(1);
        verify(digimonRepository).save(digimon);
    }

    @Test
    void rejectsXpDiskForDigimonAtMaxLevelWithoutConsumingItem() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(100)
                .experience(0)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(ItemType.XP_DISC_20)
                .quantity(1)
                .build();

        when(playerRepository.findById(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, ItemType.XP_DISC_20))
                .thenReturn(Optional.of(item));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.XP_DISC_20))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("nível máximo");

        assertThat(item.getQuantity()).isEqualTo(1);
        verify(inventoryRepository, never()).delete(item);
        verify(inventoryRepository, never()).save(item);
        verify(digimonRepository, never()).save(digimon);
    }

    @ParameterizedTest
    @EnumSource(value = ItemType.class, names = {"POTION_SMALL", "TRAINING_STONE"})
    void consumesMultipleGenericItemsAndReturnsAccumulatedExperience(ItemType itemType) {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 1);
        Digimon digimon = Digimon.builder()
                .id(digimonId)
                .playerId(playerId)
                .level(10)
                .experience(0)
                .rarity(Rarity.COMMON)
                .personality(Personality.DURABLE)
                .trait(Trait.ENERGETIC)
                .build();
        InventoryItem item = InventoryItem.builder()
                .id(UUID.randomUUID())
                .digimonId(digimonId)
                .itemType(itemType)
                .quantity(5)
                .build();

        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        when(digimonRepository.findByIdForUpdate(digimonId)).thenReturn(Optional.of(digimon));
        when(inventoryRepository.findByDigimonIdAndItemTypeForUpdate(digimonId, itemType))
                .thenReturn(Optional.of(item));

        UseItemResponse response = useItemUseCase.execute(tokenFor(playerId), itemType, 3);

        assertThat(response.itemType()).isEqualTo(itemType);
        assertThat(response.quantity()).isEqualTo(3);
        assertThat(response.xpGranted()).isEqualTo(150);
        assertThat(digimon.getExperience()).isEqualTo(150);
        assertThat(item.getQuantity()).isEqualTo(2);
        verify(inventoryRepository).save(item);
        verify(digimonRepository).save(digimon);
    }

    @Test
    void rejectsUnlockWhenPlayerAlreadyHasAllSlots() {
        UUID playerId = UUID.randomUUID();
        UUID digimonId = UUID.randomUUID();
        Player player = createPlayer(playerId, digimonId, 3);
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.INCUBATION_SLOT_UNLOCK))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("já estão desbloqueados");

        verifyNoInteractions(inventoryRepository, digimonRepository);
    }

    @Test
    void requiresActiveDigimonOnlyToLocateTheItemAndKeepsCapacityOnPlayer() {
        UUID playerId = UUID.randomUUID();
        Player player = createPlayer(playerId, null, 1);
        when(playerRepository.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));

        assertThatThrownBy(() -> useItemUseCase.execute(tokenFor(playerId), ItemType.INCUBATION_SLOT_UNLOCK))
                .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
                .hasMessageContaining("No active digimon selected");

        assertThat(player.getUnlockedIncubationSlots()).isEqualTo(1);
        verifyNoInteractions(inventoryRepository, digimonRepository);
    }

    private Player createPlayer(UUID playerId, UUID digimonId, int unlockedSlots) {
        Player player = Player.createPlayer(
                playerId,
                "player-" + playerId,
                playerId + "@example.com",
                "password",
                LocalDateTime.now()
        );
        player.setActiveDigimonId(digimonId);
        player.setUnlockedIncubationSlots(unlockedSlots);
        return player;
    }

    private String tokenFor(UUID playerId) {
        return JwtTokenCodec.create(
                Map.of(
                        "sub", playerId.toString(),
                        "iss", JwtSettings.getIssuer(),
                        "exp", Instant.now().plusSeconds(300).getEpochSecond()
                ),
                JwtSettings.getSecret()
        );
    }
    @Test void techniqueDiscMustBeUsedWithAnExplicitTechnique(){
        assertThatThrownBy(()->useItemUseCase.execute("unused-token",ItemType.SKILL_TRAINING_DISC))
            .isInstanceOf(com.dro.shared.exception.BadRequestException.class)
            .hasMessageContaining("tela de Técnicas");
        verifyNoInteractions(inventoryRepository);
    }
}
