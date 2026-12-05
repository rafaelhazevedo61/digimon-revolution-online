-- Compensação única: uma linha determinística por espécie atual, sem inferir histórico real.
-- Prefere linhas ativas; desempata por código (ordem binária) e ID.
-- Sem linha cadastrada, a técnica atual concedida pela V268 permanece disponível.
WITH chosen AS (
 SELECT DISTINCT ON (current.digimon_info_id)
        current.digimon_info_id, current.evolution_line_id, current.step_order
 FROM evolution_line_steps current
 JOIN evolution_lines line ON line.id=current.evolution_line_id
 ORDER BY current.digimon_info_id,line.active DESC,line.code COLLATE "C",line.id
)
INSERT INTO digimon_learned_skills(digimon_id,skill_code,trained_level)
SELECT d.id,s.code,1
FROM digimons d
JOIN chosen c ON c.digimon_info_id=d.digimon_info_id
JOIN evolution_line_steps ancestor ON ancestor.evolution_line_id=c.evolution_line_id
 AND ancestor.step_order<=c.step_order
JOIN skill_definitions s ON s.species_id=ancestor.digimon_info_id
WHERE d.status IN ('ACTIVE','STORED','HATCHED')
ON CONFLICT(digimon_id,skill_code) DO NOTHING;
-- Não toca em slots, níveis treinados ou técnicas de outras linhas já aprendidas.
