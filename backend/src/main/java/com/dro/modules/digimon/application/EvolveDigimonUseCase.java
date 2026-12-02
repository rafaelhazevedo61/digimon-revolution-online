package com.dro.modules.digimon.application;

import com.dro.modules.activityhistory.application.ProgressionActivityPublisher;

import com.dro.modules.collection.application.CollectionRegistrationService;
import com.dro.modules.digimon.domain.*;
import com.dro.modules.digimon.domain.enums.Stage;
import com.dro.modules.digimon.infra.DigimonInfosRepository;
import com.dro.modules.digimon.infra.DigimonRepository;
import com.dro.modules.evolution.domain.EvolutionLine;
import com.dro.modules.evolution.domain.EvolutionLineStep;
import com.dro.modules.evolution.domain.EvolutionStepMaterial;
import com.dro.modules.evolution.infra.EvolutionLineRepository;
import com.dro.modules.inventory.application.ConsumeItemUseCase;
import com.dro.modules.inventory.domain.ItemDefinition;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.tutorial.application.TutorialService;
import com.dro.modules.tutorial.domain.TutorialStep;
import com.dro.shared.exception.BadRequestException;
import com.dro.shared.exception.NotFoundException;
import com.dro.shared.util.TokenExtractor;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
public class EvolveDigimonUseCase {
    private com.dro.modules.skills.application.SkillService skills;
    @org.springframework.beans.factory.annotation.Autowired
    public void setSkills(com.dro.modules.skills.application.SkillService skills){this.skills=skills;}

    private final ProgressionActivityPublisher activityHistory;
    private static final double HP_IV_WEIGHT = 0.3;
    private static final double ATTACK_IV_WEIGHT = 0.2;
    private static final double DEFENSE_IV_WEIGHT = 0.2;

    private final PlayerRepository playerRepository;
    private final DigimonRepository digimonRepository;
    private final DigimonInfosRepository digimonInfosRepository;
    private final EvolutionLineRepository evolutionLineRepository;
    private final ConsumeItemUseCase consumeItemUseCase;
    private final ItemDefinitionRepository itemDefinitionRepository;
    private final TutorialService tutorialService;
    private final CollectionRegistrationService collectionRegistrationService;

    @Transactional
    public void execute(String token, Long evolutionLineId) {
        UUID playerId = TokenExtractor.extractPlayerId(token);
        Player player = playerRepository.findByIdForUpdate(playerId)
                .orElseThrow(() -> new NotFoundException("Player not found"));
        if (player.getActiveDigimonId() == null) {
            throw new BadRequestException("No active digimon selected");
        }

        Digimon digimon = digimonRepository.findById(player.getActiveDigimonId())
                .orElseThrow(() -> new NotFoundException("Digimon not found"));
        if (digimon.getDigimonInfoId() == null) {
            throw new BadRequestException("Digimon has no linked DigimonInfo. Cannot evolve.");
        }

        if(skills!=null)skills.learnCurrent(digimon);
        EvolutionLine line = resolveEvolutionLine(digimon, evolutionLineId);
        EvolutionLineStep nextStep = findNextStep(line, digimon);
        validateLevel(digimon, nextStep);
        consumeRequiredMaterials(digimon.getId(), nextStep);

        String previousName = digimon.getName();
        DigimonInfos nextInfo = nextStep.getDigimonInfo();
        DigimonInfos currentInfo = digimonInfosRepository.findById(digimon.getDigimonInfoId()).orElse(null);
        boolean hasCustomName = currentInfo == null || !digimon.getName().equals(currentInfo.getName());
        if (!hasCustomName) {
            digimon.setName(nextInfo.getName());
        }

        digimon.setStage(nextStep.getStage());
        digimon.setDigimonInfoId(nextInfo.getId());
        recalculateStats(digimon, nextInfo);
        digimonRepository.save(digimon);
        if(skills!=null)skills.learnCurrent(digimon);
        if (collectionRegistrationService != null) {
            collectionRegistrationService.registerIfMissing(digimon, "EVOLUTION");
        }
        tutorialService.completeStep(playerId, TutorialStep.EVOLVE_DIGIMON);
        if (activityHistory != null) {
            List<java.util.Map<String,Object>> materials = nextStep.getMaterials().stream()
                    .map(m -> java.util.Map.<String,Object>of("itemCode",m.getMaterialCode(),"quantity",m.getQuantity())).toList();
            activityHistory.evolution(digimon, currentInfo == null ? previousName : currentInfo.getName(), nextInfo.getName(), materials);
        }
    }

    private EvolutionLine resolveEvolutionLine(Digimon digimon, Long evolutionLineId) {
        if (evolutionLineId != null) {
            EvolutionLine line = evolutionLineRepository.findByIdAndActiveTrue(evolutionLineId)
                    .orElseThrow(() -> new NotFoundException("Evolution line not found or inactive"));
            boolean digimonInLine = line.getSteps().stream()
                    .anyMatch(step -> step.getDigimonInfo().getId().equals(digimon.getDigimonInfoId()));
            if (!digimonInLine) {
                throw new BadRequestException("Digimon does not belong to the specified evolution line");
            }
            return line;
        }

        List<EvolutionLine> lines = evolutionLineRepository
                .findByActiveTrueAndSteps_DigimonInfo_Id(digimon.getDigimonInfoId());
        List<EvolutionLine> linesWithNextStep = lines.stream()
                .filter(line -> hasNextStep(line, digimon))
                .toList();
        if (linesWithNextStep.isEmpty()) {
            throw new BadRequestException("No evolution line found for this Digimon");
        }
        if (linesWithNextStep.size() > 1) {
            throw new BadRequestException(
                    "Multiple evolution lines available. Please specify evolutionLineId. Options: "
                            + linesWithNextStep.stream()
                            .map(line -> line.getId() + " (" + line.getCode() + ")")
                            .reduce((a, b) -> a + ", " + b)
                            .orElse("")
            );
        }
        return linesWithNextStep.get(0);
    }

    private boolean hasNextStep(EvolutionLine line, Digimon digimon) {
        List<EvolutionLineStep> steps = line.getSteps().stream()
                .sorted(Comparator.comparingInt(EvolutionLineStep::getStepOrder))
                .toList();
        for (int i = 0; i < steps.size() - 1; i++) {
            if (steps.get(i).getDigimonInfo().getId().equals(digimon.getDigimonInfoId())) {
                return true;
            }
        }
        return false;
    }

    private EvolutionLineStep findNextStep(EvolutionLine line, Digimon digimon) {
        List<EvolutionLineStep> steps = line.getSteps().stream()
                .sorted(Comparator.comparingInt(EvolutionLineStep::getStepOrder))
                .toList();
        for (int i = 0; i < steps.size() - 1; i++) {
            if (steps.get(i).getDigimonInfo().getId().equals(digimon.getDigimonInfoId())) {
                return steps.get(i + 1);
            }
        }
        throw new BadRequestException("Digimon cannot evolve further in this line");
    }

    private void validateLevel(Digimon digimon, EvolutionLineStep nextStep) {
        if (digimon.getLevel() < nextStep.getRequiredLevel()) {
            throw new BadRequestException("Level too low. Required: " + nextStep.getRequiredLevel());
        }
    }

    private void consumeRequiredMaterials(UUID digimonId, EvolutionLineStep nextStep) {
        for (EvolutionStepMaterial material : nextStep.getMaterials()) {
            ItemDefinition itemDef = itemDefinitionRepository.findByCode(material.getMaterialCode())
                    .orElseThrow(() -> new NotFoundException(
                            "Item definition not found for material: " + material.getMaterialCode()
                    ));
            consumeItemUseCase.consumeMaterial(digimonId, itemDef.getId(), material.getQuantity());
        }
    }

    private void recalculateStats(Digimon digimon, DigimonInfos digimonInfo) {
        double rarityMultiplier = RarityRules.getStatMultiplier(digimon.getRarity());
        double stageMultiplier = EvolutionRules.stageStatMultiplier(digimon.getStage());
        double rebirthMultiplier = RebirthRules.calculateStatMultiplier(digimon.getRebirthCount());
        boolean collectionMasteryUnlocked = collectionRegistrationService != null
                && collectionRegistrationService.isSpeciesMasteryUnlocked(digimon.getPlayerId(), digimonInfo.getId());
        double collectionMultiplier = RebirthRules.calculateCollectionMasteryMultiplier(collectionMasteryUnlocked);
        double hpMultiplier = rarityMultiplier * stageMultiplier
                * PersonalityRules.getHpMultiplier(digimon.getPersonality())
                * TraitRules.getHpMultiplier(digimon.getTrait())
                * rebirthMultiplier * collectionMultiplier;
        double attackMultiplier = rarityMultiplier * stageMultiplier
                * PersonalityRules.getAttackMultiplier(digimon.getPersonality())
                * TraitRules.getAttackMultiplier(digimon.getTrait())
                * rebirthMultiplier * collectionMultiplier;
        double defenseMultiplier = rarityMultiplier * stageMultiplier
                * PersonalityRules.getDefenseMultiplier(digimon.getPersonality())
                * TraitRules.getDefenseMultiplier(digimon.getTrait())
                * rebirthMultiplier * collectionMultiplier;

        digimon.setHp((int) Math.floor((digimonInfo.getBaseHp() + digimon.getIvHp() * HP_IV_WEIGHT) * hpMultiplier));
        digimon.setAttack((int) Math.floor((digimonInfo.getBaseAtk() + digimon.getIvAttack() * ATTACK_IV_WEIGHT) * attackMultiplier));
        digimon.setDefense((int) Math.floor((digimonInfo.getBaseDef() + digimon.getIvDefense() * DEFENSE_IV_WEIGHT) * defenseMultiplier));
    }

    public EvolveDigimonUseCase(
            PlayerRepository playerRepository,
            DigimonRepository digimonRepository,
            DigimonInfosRepository digimonInfosRepository,
            EvolutionLineRepository evolutionLineRepository,
            ConsumeItemUseCase consumeItemUseCase,
            ItemDefinitionRepository itemDefinitionRepository,
            TutorialService tutorialService
    ) {
        this(playerRepository, digimonRepository, digimonInfosRepository, evolutionLineRepository,
                consumeItemUseCase, itemDefinitionRepository, tutorialService, null);
    }

    public EvolveDigimonUseCase(
            PlayerRepository playerRepository,
            DigimonRepository digimonRepository,
            DigimonInfosRepository digimonInfosRepository,
            EvolutionLineRepository evolutionLineRepository,
            ConsumeItemUseCase consumeItemUseCase,
            ItemDefinitionRepository itemDefinitionRepository,
            TutorialService tutorialService,
            CollectionRegistrationService collectionRegistrationService
    ) {
        this(playerRepository, digimonRepository, digimonInfosRepository, evolutionLineRepository, consumeItemUseCase, itemDefinitionRepository, tutorialService, collectionRegistrationService, null);
    }

    @org.springframework.beans.factory.annotation.Autowired
    public EvolveDigimonUseCase(
            PlayerRepository playerRepository,
            DigimonRepository digimonRepository,
            DigimonInfosRepository digimonInfosRepository,
            EvolutionLineRepository evolutionLineRepository,
            ConsumeItemUseCase consumeItemUseCase,
            ItemDefinitionRepository itemDefinitionRepository,
            TutorialService tutorialService,
            CollectionRegistrationService collectionRegistrationService,
            ProgressionActivityPublisher activityHistory
    ) {
        this.activityHistory = activityHistory;
        this.playerRepository = playerRepository;
        this.digimonRepository = digimonRepository;
        this.digimonInfosRepository = digimonInfosRepository;
        this.evolutionLineRepository = evolutionLineRepository;
        this.consumeItemUseCase = consumeItemUseCase;
        this.itemDefinitionRepository = itemDefinitionRepository;
        this.tutorialService = tutorialService;
        this.collectionRegistrationService = collectionRegistrationService;
    }
}
