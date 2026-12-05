CREATE TABLE skill_definitions (
 code VARCHAR(80) PRIMARY KEY,
 species_id BIGINT NOT NULL UNIQUE REFERENCES digimon_infos(id),
 name VARCHAR(120) NOT NULL,
 kind VARCHAR(16) NOT NULL CHECK(kind IN ('DAMAGE','HEAL','GUARD','BREAK')),
 power INT NOT NULL CHECK(power BETWEEN 1 AND 300),
 growth INT NOT NULL CHECK(growth BETWEEN 0 AND 30),
 cooldown INT NOT NULL CHECK(cooldown BETWEEN 0 AND 20),
 duration INT NOT NULL CHECK(duration BETWEEN 1 AND 5)
);
CREATE TABLE digimon_learned_skills (
 digimon_id UUID NOT NULL REFERENCES digimons(id) ON DELETE CASCADE,
 skill_code VARCHAR(80) NOT NULL REFERENCES skill_definitions(code),
 trained_level INT NOT NULL DEFAULT 1 CHECK(trained_level BETWEEN 1 AND 10),
 PRIMARY KEY(digimon_id,skill_code)
);
CREATE TABLE digimon_skill_slots (
 digimon_id UUID NOT NULL,
 priority INT NOT NULL CHECK(priority BETWEEN 1 AND 4),
 skill_code VARCHAR(80) NOT NULL,
 PRIMARY KEY(digimon_id,priority),UNIQUE(digimon_id,skill_code),
 FOREIGN KEY(digimon_id,skill_code) REFERENCES digimon_learned_skills(digimon_id,skill_code) ON DELETE CASCADE
);
CREATE TABLE skill_training_receipts (
 player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 request_id UUID NOT NULL,
 digimon_id UUID NOT NULL REFERENCES digimons(id) ON DELETE CASCADE,
 skill_code VARCHAR(80) NOT NULL REFERENCES skill_definitions(code),
 previous_level INT NOT NULL CHECK(previous_level BETWEEN 1 AND 9),
 cost_bits INT NOT NULL CHECK(cost_bits>0),
 created_at TIMESTAMPTZ NOT NULL,
 PRIMARY KEY(player_id,request_id)
);
CREATE TABLE arena_skill_results (
 match_id UUID PRIMARY KEY REFERENCES arena_matches(id) ON DELETE CASCADE,
 result JSONB NOT NULL CHECK(jsonb_typeof(result)='object')
);
WITH pilot(species,code,name,kind,power,growth,cooldown,duration) AS (VALUES
 ('Botamon','BOTAMON_BUBBLES','Bolhas Ácidas','DAMAGE',110,8,1,1),
 ('Koromon','KOROMON_RECOVERY','Fôlego Renovado','HEAL',12,2,4,1),
 ('Agumon','AGUMON_PEPPER_BREATH','Chama Bebê','DAMAGE',140,10,2,1),
 ('Greymon','GREYMON_GUARD','Guarda Jurássica','GUARD',20,3,4,2),
 ('MetalGreymon','METALGREYMON_BREAK','Garra Perfurante','BREAK',115,8,3,2),
 ('WarGreymon','WARGREYMON_TERRA_FORCE','Força de Gaia','DAMAGE',180,12,4,1)
)
INSERT INTO skill_definitions
 SELECT p.code,i.id,p.name,p.kind,p.power,p.growth,p.cooldown,p.duration
 FROM pilot p JOIN digimon_infos i ON lower(i.name)=lower(p.species);
DO $$ BEGIN IF (SELECT count(*) FROM skill_definitions)<>6 THEN RAISE EXCEPTION 'O piloto exige as seis espécies canônicas de Botamon até WarGreymon'; END IF; END $$;
-- Migração do piloto: ancestrais canônicos conhecidos até a forma atual, nível 1.
WITH pilot(species,step) AS (VALUES ('Botamon',1),('Koromon',2),('Agumon',3),('Greymon',4),('MetalGreymon',5),('WarGreymon',6))
INSERT INTO digimon_learned_skills(digimon_id,skill_code)
 SELECT d.id,s.code FROM digimons d JOIN digimon_infos current ON current.id=d.digimon_info_id
 JOIN pilot reached ON lower(reached.species)=lower(current.name)
 JOIN pilot learned ON learned.step<=reached.step JOIN digimon_infos i ON lower(i.name)=lower(learned.species)
 JOIN skill_definitions s ON s.species_id=i.id WHERE d.status IN ('ACTIVE','STORED','HATCHED');
WITH slots AS (
 SELECT l.digimon_id,l.skill_code,row_number() OVER(PARTITION BY l.digimon_id ORDER BY CASE i.stage WHEN 'BABY' THEN 1 WHEN 'BABY_II' THEN 2 WHEN 'ROOKIE' THEN 3 WHEN 'CHAMPION' THEN 4 WHEN 'ULTIMATE' THEN 5 ELSE 6 END,i.id) AS n
 FROM digimon_learned_skills l JOIN skill_definitions s ON s.code=l.skill_code JOIN digimon_infos i ON i.id=s.species_id
)
INSERT INTO digimon_skill_slots SELECT digimon_id,n,skill_code FROM slots WHERE n<=4;
