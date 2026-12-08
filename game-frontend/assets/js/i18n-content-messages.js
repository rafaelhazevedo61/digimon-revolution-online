// Canonical shipped content. User-authored text is never used as a lookup context.
const GAME_CONTENT_ROWS = [
  [
    "Primeiro companheiro",
    "First Companion",
    "Primer compañero",
    "Primeiro companheiro"
  ],
  [
    "Choque seu primeiro Digitama.",
    "Hatch your first Digitama.",
    "Eclosiona tu primer Digitama.",
    "Choque seu primeiro Digitama."
  ],
  [
    "Primeira expedição",
    "First Expedition",
    "Primera expedición",
    "Primeira expedição"
  ],
  [
    "Resgate sua primeira missão.",
    "Claim your first mission.",
    "Recoge tu primera misión.",
    "Resgate sua primeira missão."
  ],
  [
    "Pronto para a aventura",
    "Ready for Adventure",
    "Listo para la aventura",
    "Pronto para a aventura"
  ],
  [
    "Equipe uma peça em seu Digimon.",
    "Equip a piece on your Digimon.",
    "Equipa una pieza en tu Digimon.",
    "Equipe uma peça em seu Digimon."
  ],
  [
    "Berçário digital I",
    "Digital Nursery I",
    "Guardería digital I",
    "Berçário digital I"
  ],
  [
    "Choque 10 Digitamas.",
    "Hatch 10 Digitamas.",
    "Eclosiona 10 Digitamas.",
    "Choque 10 Digitamas."
  ],
  [
    "Os primeiros passos",
    "The First Steps",
    "Los primeros pasos",
    "Os primeiros passos"
  ],
  [
    "Alcance Baby II ou um estágio superior.",
    "Reach Baby II or a higher stage.",
    "Alcanza Baby II o una etapa superior.",
    "Alcance Baby II ou um estágio superior."
  ],
  [
    "Um parceiro de verdade",
    "A True Partner",
    "Un compañero de verdad",
    "Um parceiro de verdade"
  ],
  [
    "Alcance Rookie ou um estágio superior.",
    "Reach Rookie or a higher stage.",
    "Alcanza Rookie o una etapa superior.",
    "Alcance Rookie ou um estágio superior."
  ],
  [
    "Um novo começo",
    "A New Beginning",
    "Un nuevo comienzo",
    "Um novo começo"
  ],
  [
    "Realize seu primeiro renascimento.",
    "Complete your first rebirth.",
    "Realiza tu primer renacimiento.",
    "Realize seu primeiro renascimento."
  ],
  [
    "Espaço para novos amigos",
    "Room for New Friends",
    "Espacio para nuevos amigos",
    "Espaço para novos amigos"
  ],
  [
    "Registre 10 espécies diferentes na coleção.",
    "Register 10 different species.",
    "Registra 10 especies diferentes.",
    "Registre 10 espécies diferentes na coleção."
  ],
  [
    "Explorador I",
    "Explorer I",
    "Explorador I",
    "Explorador I"
  ],
  [
    "Resgate 10 missões, individuais ou em equipe.",
    "Claim 10 missions.",
    "Recoge 10 misiones.",
    "Resgate 10 missões, individuais ou em equipe."
  ],
  [
    "Primeira vitória",
    "First Victory",
    "Primera victoria",
    "Primeira vitória"
  ],
  [
    "Vença um desafio iniciado por você na arena.",
    "Win an Arena challenge started by you.",
    "Gana un desafío de Arena iniciado por ti.",
    "Vença um desafio iniciado por você na arena."
  ],
  [
    "Na linha de frente",
    "On the Front Line",
    "En primera línea",
    "Na linha de frente"
  ],
  [
    "Realize um ataque válido ao Chefe Mundial.",
    "Make a valid attack on the World Boss.",
    "Realiza un ataque válido al jefe mundial.",
    "Realize um ataque válido ao Chefe Mundial."
  ],
  [
    "Força em conjunto",
    "Strength Together",
    "Fuerza en conjunto",
    "Força em conjunto"
  ],
  [
    "Realize 10 ataques em incursões de clã.",
    "Make 10 attacks in clan raids.",
    "Realiza 10 ataques en incursiones de clan.",
    "Realize 10 ataques em incursões de clã."
  ],
  [
    "Berçário em expansão — 5",
    "Growing Nursery — 5",
    "Guardería en expansión — 5",
    "Berçário em expansão — 5"
  ],
  [
    "Choque 5 Digitamas.",
    "Hatch 5 Digitamas.",
    "Eclosiona 5 Digitamas.",
    "Choque 5 Digitamas."
  ],
  [
    "Expedições sem fronteiras — 25",
    "Expeditions Without Borders — 25",
    "Expediciones sin fronteras — 25",
    "Expedições sem fronteiras — 25"
  ],
  [
    "Resgate 25 missões.",
    "Claim 25 missions.",
    "Recoge 25 misiones.",
    "Resgate 25 missões."
  ],
  [
    "Expedições sem fronteiras — 50",
    "Expeditions Without Borders — 50",
    "Expediciones sin fronteras — 50",
    "Expedições sem fronteiras — 50"
  ],
  [
    "Resgate 50 missões.",
    "Claim 50 missions.",
    "Recoge 50 misiones.",
    "Resgate 50 missões."
  ],
  [
    "Descobertas digitais — 5",
    "Digital Discoveries — 5",
    "Descubrimientos digitales — 5",
    "Descobertas digitais — 5"
  ],
  [
    "Registre 5 espécies diferentes.",
    "Register 5 different species.",
    "Registra 5 especies diferentes.",
    "Registre 5 espécies diferentes."
  ],
  [
    "Vitórias na arena — 10",
    "Arena Victories — 10",
    "Victorias en Arena — 10",
    "Vitórias na arena — 10"
  ],
  [
    "Vença 10 desafios iniciados por você na arena.",
    "Win 10 Arena challenges started by you.",
    "Gana 10 desafíos de Arena iniciados por ti.",
    "Vença 10 desafios iniciados por você na arena."
  ],
  [
    "Vanguarda mundial — 10",
    "World Vanguard — 10",
    "Vanguardia mundial — 10",
    "Vanguarda mundial — 10"
  ],
  [
    "Realize 10 ataques válidos ao Chefe Mundial.",
    "Make 10 valid World Boss attacks.",
    "Realiza 10 ataques válidos al jefe mundial.",
    "Realize 10 ataques válidos ao Chefe Mundial."
  ],
  [
    "Pelo clã — 1",
    "For the Clan — 1",
    "Por el clan — 1",
    "Pelo clã — 1"
  ],
  [
    "Realize 1 ataques em incursões de clã.",
    "Make 1 attacks in clan raids.",
    "Realiza 1 ataques en incursiones de clan.",
    "Realize 1 ataques em incursões de clã."
  ],
  [
    "Um brilho diferente",
    "A Different Spark",
    "Un brillo diferente",
    "Um brilho diferente"
  ],
  [
    "Choque seu primeiro Digimon Raro.",
    "Hatch your first Rare Digimon.",
    "Eclosiona tu primer Digimon raro.",
    "Choque seu primeiro Digimon Raro."
  ],
  [
    "Personalidade marcante",
    "Distinctive Personality",
    "Personalidad destacada",
    "Personalidade marcante"
  ],
  [
    "Choque seu primeiro Digimon com trait.",
    "Hatch your first Digimon with a trait.",
    "Eclosiona tu primer Digimon con rasgo.",
    "Choque seu primeiro Digimon com trait."
  ],
  [
    "Pequenos companheiros",
    "Little Companions",
    "Pequeños compañeros",
    "Pequenos companheiros"
  ],
  [
    "Registre 10 espécies diferentes do estágio BABY.",
    "Register 10 different BABY-stage species.",
    "Registra 10 especies diferentes de etapa BABY.",
    "Registre 10 espécies diferentes do estágio BABY."
  ],
  [
    "Conhecedor de Floresta Nativa",
    "Native Forest Expert",
    "Conocedor de Bosque Nativo",
    "Conhecedor de Floresta Nativa"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Floresta Nativa incluídas nesta conquista.",
    "Claim every Native Forest mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Bosque Nativo incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Floresta Nativa incluídas nesta conquista."
  ],
  [
    "Melhor acompanhado",
    "Better Together",
    "Mejor acompañado",
    "Melhor acompanhado"
  ],
  [
    "Resgate 1 missão(ões) com time completo de três Digimons.",
    "Claim 1 missions with a full team of three Digimons.",
    "Recoge 1 misiones con un equipo completo de tres Digimons.",
    "Resgate 1 missão(ões) com time completo de três Digimons."
  ],
  [
    "Pronto para o combate",
    "Ready for Combat",
    "Listo para el combate",
    "Pronto para o combate"
  ],
  [
    "Equipe arma, armadura e acessório no mesmo Digimon.",
    "Equip a weapon, armor and accessory on the same Digimon.",
    "Equipa arma, armadura y accesorio en el mismo Digimon.",
    "Equipe arma, armadura e acessório no mesmo Digimon."
  ],
  [
    "Primeiro aprimoramento",
    "First Enhancement",
    "Primera mejora",
    "Primeiro aprimoramento"
  ],
  [
    "Realize 1 refinamento(s) bem-sucedido(s).",
    "Perform 1 successful refinements.",
    "Realiza 1 refinamientos exitosos.",
    "Realize 1 refinamento(s) bem-sucedido(s)."
  ],
  [
    "Pelo clã — 25",
    "For the Clan — 25",
    "Por el clan — 25",
    "Pelo clã — 25"
  ],
  [
    "Realize 25 ataques em incursões de clã.",
    "Make 25 attacks in clan raids.",
    "Realiza 25 ataques en incursiones de clan.",
    "Realize 25 ataques em incursões de clã."
  ],
  [
    "Primeiro grande adversário",
    "First Great Opponent",
    "Primer gran adversario",
    "Primeiro grande adversário"
  ],
  [
    "Vença 1 desafio(s) de chefes.",
    "Win 1 boss challenges.",
    "Gana 1 desafíos de jefes.",
    "Vença 1 desafio(s) de chefes."
  ],
  [
    "Berçário digital II",
    "Digital Nursery II",
    "Guardería digital II",
    "Berçário digital II"
  ],
  [
    "Choque 50 Digitamas.",
    "Hatch 50 Digitamas.",
    "Eclosiona 50 Digitamas.",
    "Choque 50 Digitamas."
  ],
  [
    "Força de Champion",
    "Champion Strength",
    "Fuerza de Champion",
    "Força de Champion"
  ],
  [
    "Alcance Champion ou um estágio superior.",
    "Reach Champion or a higher stage.",
    "Alcanza Champion o una etapa superior.",
    "Alcance Champion ou um estágio superior."
  ],
  [
    "Além dos limites",
    "Beyond the Limits",
    "Más allá de los límites",
    "Além dos limites"
  ],
  [
    "Alcance Ultimate ou um estágio superior.",
    "Reach Ultimate or a higher stage.",
    "Alcanza Ultimate o una etapa superior.",
    "Alcance Ultimate ou um estágio superior."
  ],
  [
    "Dez novos destinos",
    "Ten New Destinies",
    "Diez nuevos destinos",
    "Dez novos destinos"
  ],
  [
    "Realize 10 renascimentos na conta.",
    "Complete 10 rebirths on your account.",
    "Realiza 10 renacimientos en tu cuenta.",
    "Realize 10 renascimentos na conta."
  ],
  [
    "Olhar de colecionador",
    "Collector's Eye",
    "Mirada de coleccionista",
    "Olhar de colecionador"
  ],
  [
    "Registre 25 espécies diferentes na coleção.",
    "Register 25 different species.",
    "Registra 25 especies diferentes.",
    "Registre 25 espécies diferentes na coleção."
  ],
  [
    "Uma família digital",
    "A Digital Family",
    "Una familia digital",
    "Uma família digital"
  ],
  [
    "Registre 50 espécies diferentes na coleção.",
    "Register 50 different species.",
    "Registra 50 especies diferentes.",
    "Registre 50 espécies diferentes na coleção."
  ],
  [
    "Explorador II",
    "Explorer II",
    "Explorador II",
    "Explorador II"
  ],
  [
    "Resgate 100 missões, incluindo resgates automáticos.",
    "Claim 100 missions.",
    "Recoge 100 misiones.",
    "Resgate 100 missões, incluindo resgates automáticos."
  ],
  [
    "Competidor",
    "Competitor",
    "Competidor",
    "Competidor"
  ],
  [
    "Vença 25 desafios iniciados por você na arena.",
    "Win 25 Arena challenges started by you.",
    "Gana 25 desafíos de Arena iniciados por ti.",
    "Vença 25 desafios iniciados por você na arena."
  ],
  [
    "Nome de respeito",
    "A Respected Name",
    "Un nombre respetado",
    "Nome de respeito"
  ],
  [
    "Vença 100 desafios iniciados por você na arena.",
    "Win 100 Arena challenges started by you.",
    "Gana 100 desafíos de Arena iniciados por ti.",
    "Vença 100 desafios iniciados por você na arena."
  ],
  [
    "Presença constante",
    "Constant Presence",
    "Presencia constante",
    "Presença constante"
  ],
  [
    "Realize 50 ataques ao Chefe Mundial.",
    "Make 50 valid World Boss attacks.",
    "Realiza 50 ataques válidos al jefe mundial.",
    "Realize 50 ataques ao Chefe Mundial."
  ],
  [
    "Companheiro de batalha",
    "Battle Companion",
    "Compañero de batalla",
    "Companheiro de batalha"
  ],
  [
    "Realize 50 ataques em incursões de clã.",
    "Make 50 attacks in clan raids.",
    "Realiza 50 ataques en incursiones de clan.",
    "Realize 50 ataques em incursões de clã."
  ],
  [
    "Arsenal aprimorado",
    "Enhanced Arsenal",
    "Arsenal mejorado",
    "Arsenal aprimorado"
  ],
  [
    "Tenha um equipamento com refinamento +5 ou superior.",
    "Own equipment with refinement +5 or higher.",
    "Ten un equipo con refinamiento +5 o superior.",
    "Tenha um equipamento com refinamento +5 ou superior."
  ],
  [
    "Um novo patamar",
    "A New Level",
    "Un nuevo nivel",
    "Um novo patamar"
  ],
  [
    "Tenha um equipamento com uma ascensão ou mais.",
    "Own equipment with at least one ascension.",
    "Ten un equipo con al menos una ascensión.",
    "Tenha um equipamento com uma ascensão ou mais."
  ],
  [
    "Berçário em expansão — 25",
    "Growing Nursery — 25",
    "Guardería en expansión — 25",
    "Berçário em expansão — 25"
  ],
  [
    "Choque 25 Digitamas.",
    "Hatch 25 Digitamas.",
    "Eclosiona 25 Digitamas.",
    "Choque 25 Digitamas."
  ],
  [
    "Expedições sem fronteiras — 250",
    "Expeditions Without Borders — 250",
    "Expediciones sin fronteras — 250",
    "Expedições sem fronteiras — 250"
  ],
  [
    "Resgate 250 missões.",
    "Claim 250 missions.",
    "Recoge 250 misiones.",
    "Resgate 250 missões."
  ],
  [
    "Novos ciclos — 5",
    "New Cycles — 5",
    "Nuevos ciclos — 5",
    "Novos ciclos — 5"
  ],
  [
    "Realize 5 renascimentos na conta.",
    "Complete 5 rebirths on your account.",
    "Realiza 5 renacimientos en tu cuenta.",
    "Realize 5 renascimentos na conta."
  ],
  [
    "Descobertas digitais — 75",
    "Digital Discoveries — 75",
    "Descubrimientos digitales — 75",
    "Descobertas digitais — 75"
  ],
  [
    "Registre 75 espécies diferentes.",
    "Register 75 different species.",
    "Registra 75 especies diferentes.",
    "Registre 75 espécies diferentes."
  ],
  [
    "Vitórias na arena — 50",
    "Arena Victories — 50",
    "Victorias en Arena — 50",
    "Vitórias na arena — 50"
  ],
  [
    "Vença 50 desafios iniciados por você na arena.",
    "Win 50 Arena challenges started by you.",
    "Gana 50 desafíos de Arena iniciados por ti.",
    "Vença 50 desafios iniciados por você na arena."
  ],
  [
    "Vanguarda mundial — 100",
    "World Vanguard — 100",
    "Vanguardia mundial — 100",
    "Vanguarda mundial — 100"
  ],
  [
    "Realize 100 ataques válidos ao Chefe Mundial.",
    "Make 100 valid World Boss attacks.",
    "Realiza 100 ataques válidos al jefe mundial.",
    "Realize 100 ataques válidos ao Chefe Mundial."
  ],
  [
    "Nascimento extraordinário",
    "Extraordinary Birth",
    "Nacimiento extraordinario",
    "Nascimento extraordinário"
  ],
  [
    "Choque seu primeiro Digimon Épico.",
    "Hatch your first Epic Digimon.",
    "Eclosiona tu primer Digimon épico.",
    "Choque seu primeiro Digimon Épico."
  ],
  [
    "Potencial perfeito",
    "Perfect Potential",
    "Potencial perfecto",
    "Potencial perfeito"
  ],
  [
    "Choque um Digimon com pelo menos um IV 100.",
    "Hatch a Digimon with at least one 100 IV.",
    "Eclosiona un Digimon con al menos un IV de 100.",
    "Choque um Digimon com pelo menos um IV 100."
  ],
  [
    "Novos talentos",
    "New Talents",
    "Nuevos talentos",
    "Novos talentos"
  ],
  [
    "Choque 10 Digimons com trait.",
    "Hatch 10 Digimons with a trait.",
    "Eclosiona 10 Digimons con rasgo.",
    "Choque 10 Digimons com trait."
  ],
  [
    "Muitas faces",
    "Many Faces",
    "Muchas caras",
    "Muitas faces"
  ],
  [
    "Registre as quatro raridades de 1 espécie(s).",
    "Register all four rarities of 1 species.",
    "Registra las cuatro rarezas de 1 especies.",
    "Registre as quatro raridades de 1 espécie(s)."
  ],
  [
    "Do início ao fim",
    "From Start to Finish",
    "De principio a fin",
    "Do início ao fim"
  ],
  [
    "Registre todas as espécies de 1 linha(s) evolutiva(s).",
    "Register every species in 1 evolution lines.",
    "Registra todas las especies de 1 líneas evolutivas.",
    "Registre todas as espécies de 1 linha(s) evolutiva(s)."
  ],
  [
    "Novos aventureiros",
    "New Adventurers",
    "Nuevos aventureros",
    "Novos aventureiros"
  ],
  [
    "Registre 10 espécies diferentes do estágio ROOKIE.",
    "Register 10 different ROOKIE-stage species.",
    "Registra 10 especies diferentes de etapa ROOKIE.",
    "Registre 10 espécies diferentes do estágio ROOKIE."
  ],
  [
    "Grandes guerreiros",
    "Great Warriors",
    "Grandes guerreros",
    "Grandes guerreiros"
  ],
  [
    "Registre 10 espécies diferentes do estágio CHAMPION.",
    "Register 10 different CHAMPION-stage species.",
    "Registra 10 especies diferentes de etapa CHAMPION.",
    "Registre 10 espécies diferentes do estágio CHAMPION."
  ],
  [
    "Conhecedor de Savana Gear",
    "Gear Savanna Expert",
    "Conocedor de Sabana Gear",
    "Conhecedor de Savana Gear"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Savana Gear incluídas nesta conquista.",
    "Claim every Gear Savanna mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Sabana Gear incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Savana Gear incluídas nesta conquista."
  ],
  [
    "Conhecedor de Cidade Fatorial",
    "Factorial Town Expert",
    "Conocedor de Ciudad Factorial",
    "Conhecedor de Cidade Fatorial"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Cidade Fatorial incluídas nesta conquista.",
    "Claim every Factorial Town mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Ciudad Factorial incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Cidade Fatorial incluídas nesta conquista."
  ],
  [
    "Trabalho em equipe",
    "Teamwork",
    "Trabajo en equipo",
    "Trabalho em equipe"
  ],
  [
    "Resgate 100 missão(ões) com time completo de três Digimons.",
    "Claim 100 missions with a full team of three Digimons.",
    "Recoge 100 misiones con un equipo completo de tres Digimons.",
    "Resgate 100 missão(ões) com time completo de três Digimons."
  ],
  [
    "Sinergia de conjunto",
    "Set Synergy",
    "Sinergia de conjunto",
    "Sinergia de conjunto"
  ],
  [
    "Ative um bônus de conjunto com três peças.",
    "Activate a set bonus with three pieces.",
    "Activa una bonificación de conjunto con tres piezas.",
    "Ative um bônus de conjunto com três peças."
  ],
  [
    "Transformação de equipamento",
    "Equipment Transformation",
    "Transformación de equipo",
    "Transformação de equipamento"
  ],
  [
    "Realize 1 ascensão(ões) de equipamento.",
    "Perform 1 equipment ascensions.",
    "Realiza 1 ascensiones de equipo.",
    "Realize 1 ascensão(ões) de equipamento."
  ],
  [
    "Caçador de chefes",
    "Boss Hunter",
    "Cazador de jefes",
    "Caçador de chefes"
  ],
  [
    "Vença 10 desafio(s) de chefes.",
    "Win 10 boss challenges.",
    "Gana 10 desafíos de jefes.",
    "Vença 10 desafio(s) de chefes."
  ],
  [
    "Adversários conhecidos",
    "Familiar Opponents",
    "Adversarios conocidos",
    "Adversários conhecidos"
  ],
  [
    "Derrote cinco chefes diferentes.",
    "Defeat five different bosses.",
    "Derrota a cinco jefes distintos.",
    "Derrote cinco chefes diferentes."
  ],
  [
    "Unidos contra o impossível",
    "Together Against the Impossible",
    "Unidos contra lo imposible",
    "Unidos contra o impossível"
  ],
  [
    "Ataque um Chefe Mundial em um ciclo que termine em derrota do chefe.",
    "Attack a World Boss in a cycle ending with its defeat.",
    "Ataca a un jefe mundial en un ciclo que termine con su derrota.",
    "Ataque um Chefe Mundial em um ciclo que termine em derrota do chefe."
  ],
  [
    "Vitória do clã",
    "Clan Victory",
    "Victoria del clan",
    "Vitória do clã"
  ],
  [
    "Ataque um chefe de incursão em um ciclo que termine em derrota do chefe.",
    "Attack a raid boss in a cycle ending with its defeat.",
    "Ataca a un jefe de incursión en un ciclo que termine con su derrota.",
    "Ataque um chefe de incursão em um ciclo que termine em derrota do chefe."
  ],
  [
    "Guardião do berçário",
    "Nursery Guardian",
    "Guardián de la guardería",
    "Guardião do berçário"
  ],
  [
    "Choque 100 Digitamas.",
    "Hatch 100 Digitamas.",
    "Eclosiona 100 Digitamas.",
    "Choque 100 Digitamas."
  ],
  [
    "O despertar Mega",
    "Mega Awakening",
    "El despertar Mega",
    "O despertar Mega"
  ],
  [
    "Alcance o estágio Mega.",
    "Reach the Mega stage.",
    "Alcanza la etapa Mega.",
    "Alcance o estágio Mega."
  ],
  [
    "O ciclo continua",
    "The Cycle Continues",
    "El ciclo continúa",
    "O ciclo continua"
  ],
  [
    "Realize 25 renascimentos na conta.",
    "Complete 25 rebirths on your account.",
    "Realiza 25 renacimientos en tu cuenta.",
    "Realize 25 renascimentos na conta."
  ],
  [
    "Enciclopédia viva",
    "Living Encyclopedia",
    "Enciclopedia viviente",
    "Enciclopédia viva"
  ],
  [
    "Registre 100 espécies diferentes na coleção.",
    "Register 100 different species.",
    "Registra 100 especies diferentes.",
    "Registre 100 espécies diferentes na coleção."
  ],
  [
    "Explorador III",
    "Explorer III",
    "Explorador III",
    "Explorador III"
  ],
  [
    "Resgate 500 missões.",
    "Claim 500 missions.",
    "Recoge 500 misiones.",
    "Resgate 500 missões."
  ],
  [
    "Lenda das expedições",
    "Expedition Legend",
    "Leyenda de expediciones",
    "Lenda das expedições"
  ],
  [
    "Resgate 1.000 missões.",
    "Claim 1.000 missions.",
    "Recoge 1.000 misiones.",
    "Resgate 1.000 missões."
  ],
  [
    "Defensor do Mundo Digital",
    "Defender of the Digital World",
    "Defensor del Mundo Digital",
    "Defensor do Mundo Digital"
  ],
  [
    "Realize 200 ataques ao Chefe Mundial.",
    "Make 200 valid World Boss attacks.",
    "Realiza 200 ataques válidos al jefe mundial.",
    "Realize 200 ataques ao Chefe Mundial."
  ],
  [
    "Obra de mestre",
    "Masterwork",
    "Obra de maestro",
    "Obra de mestre"
  ],
  [
    "Tenha um equipamento com refinamento +10 ou superior.",
    "Own equipment with refinement +10 or higher.",
    "Ten un equipo con refinamiento +10 o superior.",
    "Tenha um equipamento com refinamento +10 ou superior."
  ],
  [
    "Berçário em expansão — 250",
    "Growing Nursery — 250",
    "Guardería en expansión — 250",
    "Berçário em expansão — 250"
  ],
  [
    "Choque 250 Digitamas.",
    "Hatch 250 Digitamas.",
    "Eclosiona 250 Digitamas.",
    "Choque 250 Digitamas."
  ],
  [
    "Berçário em expansão — 500",
    "Growing Nursery — 500",
    "Guardería en expansión — 500",
    "Berçário em expansão — 500"
  ],
  [
    "Choque 500 Digitamas.",
    "Hatch 500 Digitamas.",
    "Eclosiona 500 Digitamas.",
    "Choque 500 Digitamas."
  ],
  [
    "Expedições sem fronteiras — 2500",
    "Expeditions Without Borders — 2500",
    "Expediciones sin fronteras — 2500",
    "Expedições sem fronteiras — 2500"
  ],
  [
    "Resgate 2500 missões.",
    "Claim 2500 missions.",
    "Recoge 2500 misiones.",
    "Resgate 2500 missões."
  ],
  [
    "Expedições sem fronteiras — 5000",
    "Expeditions Without Borders — 5000",
    "Expediciones sin fronteras — 5000",
    "Expedições sem fronteiras — 5000"
  ],
  [
    "Resgate 5000 missões.",
    "Claim 5000 missions.",
    "Recoge 5000 misiones.",
    "Resgate 5000 missões."
  ],
  [
    "Novos ciclos — 50",
    "New Cycles — 50",
    "Nuevos ciclos — 50",
    "Novos ciclos — 50"
  ],
  [
    "Realize 50 renascimentos na conta.",
    "Complete 50 rebirths on your account.",
    "Realiza 50 renacimientos en tu cuenta.",
    "Realize 50 renascimentos na conta."
  ],
  [
    "Novos ciclos — 100",
    "New Cycles — 100",
    "Nuevos ciclos — 100",
    "Novos ciclos — 100"
  ],
  [
    "Realize 100 renascimentos na conta.",
    "Complete 100 rebirths on your account.",
    "Realiza 100 renacimientos en tu cuenta.",
    "Realize 100 renascimentos na conta."
  ],
  [
    "Descobertas digitais — 150",
    "Digital Discoveries — 150",
    "Descubrimientos digitales — 150",
    "Descobertas digitais — 150"
  ],
  [
    "Registre 150 espécies diferentes.",
    "Register 150 different species.",
    "Registra 150 especies diferentes.",
    "Registre 150 espécies diferentes."
  ],
  [
    "Vitórias na arena — 250",
    "Arena Victories — 250",
    "Victorias en Arena — 250",
    "Vitórias na arena — 250"
  ],
  [
    "Vença 250 desafios iniciados por você na arena.",
    "Win 250 Arena challenges started by you.",
    "Gana 250 desafíos de Arena iniciados por ti.",
    "Vença 250 desafios iniciados por você na arena."
  ],
  [
    "Vitórias na arena — 500",
    "Arena Victories — 500",
    "Victorias en Arena — 500",
    "Vitórias na arena — 500"
  ],
  [
    "Vença 500 desafios iniciados por você na arena.",
    "Win 500 Arena challenges started by you.",
    "Gana 500 desafíos de Arena iniciados por ti.",
    "Vença 500 desafios iniciados por você na arena."
  ],
  [
    "Vanguarda mundial — 500",
    "World Vanguard — 500",
    "Vanguardia mundial — 500",
    "Vanguarda mundial — 500"
  ],
  [
    "Realize 500 ataques válidos ao Chefe Mundial.",
    "Make 500 valid World Boss attacks.",
    "Realiza 500 ataques válidos al jefe mundial.",
    "Realize 500 ataques válidos ao Chefe Mundial."
  ],
  [
    "Pelo clã — 100",
    "For the Clan — 100",
    "Por el clan — 100",
    "Pelo clã — 100"
  ],
  [
    "Realize 100 ataques em incursões de clã.",
    "Make 100 attacks in clan raids.",
    "Realiza 100 ataques en incursiones de clan.",
    "Realize 100 ataques em incursões de clã."
  ],
  [
    "Pelo clã — 250",
    "For the Clan — 250",
    "Por el clan — 250",
    "Pelo clã — 250"
  ],
  [
    "Realize 250 ataques em incursões de clã.",
    "Make 250 attacks in clan raids.",
    "Realiza 250 ataques en incursiones de clan.",
    "Realize 250 ataques em incursões de clã."
  ],
  [
    "Uma lenda nasceu",
    "A Legend Was Born",
    "Nació una leyenda",
    "Uma lenda nasceu"
  ],
  [
    "Choque seu primeiro Digimon Lendário.",
    "Hatch your first Legendary Digimon.",
    "Eclosiona tu primer Digimon legendario.",
    "Choque seu primeiro Digimon Lendário."
  ],
  [
    "Berçário de elite",
    "Elite Nursery",
    "Guardería de élite",
    "Berçário de elite"
  ],
  [
    "Choque 10 Digimons Épicos ou Lendários.",
    "Hatch 10 Epic or Legendary Digimons.",
    "Eclosiona 10 Digimons épicos o legendarios.",
    "Choque 10 Digimons Épicos ou Lendários."
  ],
  [
    "Perfeição digital",
    "Digital Perfection",
    "Perfección digital",
    "Perfeição digital"
  ],
  [
    "Choque um Digimon com os três IVs 100.",
    "Hatch a Digimon with all three IVs at 100.",
    "Eclosiona un Digimon con los tres IV en 100.",
    "Choque um Digimon com os três IVs 100."
  ],
  [
    "Conhecimento aprofundado",
    "In-Depth Knowledge",
    "Conocimiento profundo",
    "Conhecimento aprofundado"
  ],
  [
    "Registre as quatro raridades de 5 espécie(s).",
    "Register all four rarities of 5 species.",
    "Registra las cuatro rarezas de 5 especies.",
    "Registre as quatro raridades de 5 espécie(s)."
  ],
  [
    "Especialista em espécies",
    "Species Specialist",
    "Especialista en especies",
    "Especialista em espécies"
  ],
  [
    "Registre as quatro raridades de 10 espécie(s).",
    "Register all four rarities of 10 species.",
    "Registra las cuatro rarezas de 10 especies.",
    "Registre as quatro raridades de 10 espécie(s)."
  ],
  [
    "Caminhos conhecidos",
    "Familiar Paths",
    "Caminos conocidos",
    "Caminhos conhecidos"
  ],
  [
    "Registre todas as espécies de 5 linha(s) evolutiva(s).",
    "Register every species in 5 evolution lines.",
    "Registra todas las especies de 5 líneas evolutivas.",
    "Registre todas as espécies de 5 linha(s) evolutiva(s)."
  ],
  [
    "Arquivista digital",
    "Digital Archivist",
    "Archivista digital",
    "Arquivista digital"
  ],
  [
    "Registre todas as espécies de 10 linha(s) evolutiva(s).",
    "Register every species in 10 evolution lines.",
    "Registra todas las especies de 10 líneas evolutivas.",
    "Registre todas as espécies de 10 linha(s) evolutiva(s)."
  ],
  [
    "Poder extraordinário",
    "Extraordinary Power",
    "Poder extraordinario",
    "Poder extraordinário"
  ],
  [
    "Registre 10 espécies diferentes do estágio ULTIMATE.",
    "Register 10 different ULTIMATE-stage species.",
    "Registra 10 especies diferentes de etapa ULTIMATE.",
    "Registre 10 espécies diferentes do estágio ULTIMATE."
  ],
  [
    "Encontro de lendas",
    "Meeting of Legends",
    "Encuentro de leyendas",
    "Encontro de lendas"
  ],
  [
    "Registre 10 espécies diferentes do estágio MEGA.",
    "Register 10 different MEGA-stage species.",
    "Registra 10 especies diferentes de etapa MEGA.",
    "Registre 10 espécies diferentes do estágio MEGA."
  ],
  [
    "Conhecedor de Freezeland",
    "Freezeland Expert",
    "Conocedor de Tierra Helada",
    "Conhecedor de Freezeland"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Freezeland incluídas nesta conquista.",
    "Claim every Freezeland mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Tierra Helada incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Freezeland incluídas nesta conquista."
  ],
  [
    "Conhecedor de Deserto do Server",
    "Server Desert Expert",
    "Conocedor de Desierto Server",
    "Conhecedor de Deserto do Server"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Deserto do Server incluídas nesta conquista.",
    "Claim every Server Desert mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Desierto Server incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Deserto do Server incluídas nesta conquista."
  ],
  [
    "Conhecedor de Montanha Infinita",
    "Infinity Mountain Expert",
    "Conocedor de Montaña Infinita",
    "Conhecedor de Montanha Infinita"
  ],
  [
    "Resgate ao menos uma vez todas as missões de Montanha Infinita incluídas nesta conquista.",
    "Claim every Infinity Mountain mission included in this achievement at least once.",
    "Recoge al menos una vez todas las misiones de Montaña Infinita incluidas en este logro.",
    "Resgate ao menos uma vez todas as missões de Montanha Infinita incluídas nesta conquista."
  ],
  [
    "Esquadrão veterano",
    "Veteran Squad",
    "Escuadrón veterano",
    "Esquadrão veterano"
  ],
  [
    "Resgate 500 missão(ões) com time completo de três Digimons.",
    "Claim 500 missions with a full team of three Digimons.",
    "Recoge 500 misiones con un equipo completo de tres Digimons.",
    "Resgate 500 missão(ões) com time completo de três Digimons."
  ],
  [
    "Arsenal diversificado",
    "Diverse Arsenal",
    "Arsenal diversificado",
    "Arsenal diversificado"
  ],
  [
    "Ative três conjuntos diferentes com três peças cada.",
    "Activate three different sets with three pieces each.",
    "Activa tres conjuntos distintos con tres piezas cada uno.",
    "Ative três conjuntos diferentes com três peças cada."
  ],
  [
    "Ferreiro dedicado",
    "Dedicated Blacksmith",
    "Herrero dedicado",
    "Ferreiro dedicado"
  ],
  [
    "Realize 50 refinamento(s) bem-sucedido(s).",
    "Perform 50 successful refinements.",
    "Realiza 50 refinamientos exitosos.",
    "Realize 50 refinamento(s) bem-sucedido(s)."
  ],
  [
    "Artesão experiente",
    "Experienced Artisan",
    "Artesano experimentado",
    "Artesão experiente"
  ],
  [
    "Realize 10 ascensão(ões) de equipamento.",
    "Perform 10 equipment ascensions.",
    "Realiza 10 ascensiones de equipo.",
    "Realize 10 ascensão(ões) de equipamento."
  ],
  [
    "Caçador veterano",
    "Veteran Hunter",
    "Cazador veterano",
    "Caçador veterano"
  ],
  [
    "Vença 100 desafio(s) de chefes.",
    "Win 100 boss challenges.",
    "Gana 100 desafíos de jefes.",
    "Vença 100 desafio(s) de chefes."
  ],
  [
    "Treinador bem informado",
    "Well-Informed Trainer",
    "Entrenador bien informado",
    "Treinador bem informado"
  ],
  [
    "Marque Entendi nos 12 conteúdos do Guia do Treinador.",
    "Mark Got it on all 12 Trainer Guide topics.",
    "Marca Entendido en los 12 contenidos de la guía del entrenador.",
    "Marque Entendi nos 12 conteúdos do Guia do Treinador."
  ],
  [
    "Arsenal descoberto — 1",
    "Arsenal Discovered — 1",
    "Arsenal descubierto — 1",
    "Arsenal descoberto — 1"
  ],
  [
    "Registre 1 modelos na coleção de equipamentos.",
    "Register 1 models in the equipment collection.",
    "Registra 1 modelos en la colección de equipos.",
    "Registre 1 modelos na coleção de equipamentos."
  ],
  [
    "Arsenal descoberto — 5",
    "Arsenal Discovered — 5",
    "Arsenal descubierto — 5",
    "Arsenal descoberto — 5"
  ],
  [
    "Registre 5 modelos na coleção de equipamentos.",
    "Register 5 models in the equipment collection.",
    "Registra 5 modelos en la colección de equipos.",
    "Registre 5 modelos na coleção de equipamentos."
  ],
  [
    "Arsenal descoberto — 10",
    "Arsenal Discovered — 10",
    "Arsenal descubierto — 10",
    "Arsenal descoberto — 10"
  ],
  [
    "Registre 10 modelos na coleção de equipamentos.",
    "Register 10 models in the equipment collection.",
    "Registra 10 modelos en la colección de equipos.",
    "Registre 10 modelos na coleção de equipamentos."
  ],
  [
    "Arsenal descoberto — 20",
    "Arsenal Discovered — 20",
    "Arsenal descubierto — 20",
    "Arsenal descoberto — 20"
  ],
  [
    "Registre 20 modelos na coleção de equipamentos.",
    "Register 20 models in the equipment collection.",
    "Registra 20 modelos en la colección de equipos.",
    "Registre 20 modelos na coleção de equipamentos."
  ],
  [
    "Arquivo completo",
    "Complete Archive",
    "Archivo completo",
    "Arquivo completo"
  ],
  [
    "Descubra todos os modelos do catálogo congelado na V262.",
    "Discover every model in the frozen V262 catalog.",
    "Descubre todos los modelos del catálogo fijado en V262.",
    "Descubra todos os modelos do catálogo congelado na V262."
  ],
  [
    "Conjuntos reunidos — 1",
    "Sets Assembled — 1",
    "Conjuntos reunidos — 1",
    "Conjuntos reunidos — 1"
  ],
  [
    "Descubra os três slots de 1 sets do catálogo da V262.",
    "Discover all three slots of 1 sets from the V262 catalog.",
    "Descubre los tres espacios de 1 conjuntos del catálogo V262.",
    "Descubra os três slots de 1 sets do catálogo da V262."
  ],
  [
    "Conjuntos reunidos — 3",
    "Sets Assembled — 3",
    "Conjuntos reunidos — 3",
    "Conjuntos reunidos — 3"
  ],
  [
    "Descubra os três slots de 3 sets do catálogo da V262.",
    "Discover all three slots of 3 sets from the V262 catalog.",
    "Descubre los tres espacios de 3 conjuntos del catálogo V262.",
    "Descubra os três slots de 3 sets do catálogo da V262."
  ],
  [
    "Conjuntos reunidos — 5",
    "Sets Assembled — 5",
    "Conjuntos reunidos — 5",
    "Conjuntos reunidos — 5"
  ],
  [
    "Descubra os três slots de 5 sets do catálogo da V262.",
    "Discover all three slots of 5 sets from the V262 catalog.",
    "Descubre los tres espacios de 5 conjuntos del catálogo V262.",
    "Descubra os três slots de 5 sets do catálogo da V262."
  ],
  [
    "Todos os conjuntos",
    "All Sets",
    "Todos los conjuntos",
    "Todos os conjuntos"
  ],
  [
    "Complete todos os sets do catálogo congelado na V262.",
    "Complete every set in the frozen V262 catalog.",
    "Completa todos los conjuntos del catálogo fijado en V262.",
    "Complete todos os sets do catálogo congelado na V262."
  ],
  [
    "Especialista em armas",
    "Weapon Specialist",
    "Especialista en armas",
    "Especialista em armas"
  ],
  [
    "Descubra todos os modelos de armas do catálogo da V262.",
    "Discover every weapon model in the V262 catalog.",
    "Descubre todos los modelos de armas del catálogo V262.",
    "Descubra todos os modelos de armas do catálogo da V262."
  ],
  [
    "Especialista em armaduras",
    "Armor Specialist",
    "Especialista en armaduras",
    "Especialista em armaduras"
  ],
  [
    "Descubra todos os modelos de armaduras do catálogo da V262.",
    "Discover every armor model in the V262 catalog.",
    "Descubre todos los modelos de armaduras del catálogo V262.",
    "Descubra todos os modelos de armaduras do catálogo da V262."
  ],
  [
    "Especialista em acessórios",
    "Accessory Specialist",
    "Especialista en accesorios",
    "Especialista em acessórios"
  ],
  [
    "Descubra todos os modelos de acessórios do catálogo da V262.",
    "Discover every accessory model in the V262 catalog.",
    "Descubre todos los modelos de accesorios del catálogo V262.",
    "Descubra todos os modelos de acessórios do catálogo da V262."
  ],
  [
    "Todas as cores — 1",
    "Every Color — 1",
    "Todos los colores — 1",
    "Todas as cores — 1"
  ],
  [
    "Registre 1 modelos nas quatro raridades.",
    "Register 1 models in all four rarities.",
    "Registra 1 modelos en las cuatro rarezas.",
    "Registre 1 modelos nas quatro raridades."
  ],
  [
    "Todas as cores — 3",
    "Every Color — 3",
    "Todos los colores — 3",
    "Todas as cores — 3"
  ],
  [
    "Registre 3 modelos nas quatro raridades.",
    "Register 3 models in all four rarities.",
    "Registra 3 modelos en las cuatro rarezas.",
    "Registre 3 modelos nas quatro raridades."
  ],
  [
    "Todas as cores — 5",
    "Every Color — 5",
    "Todos los colores — 5",
    "Todas as cores — 5"
  ],
  [
    "Registre 5 modelos nas quatro raridades.",
    "Register 5 models in all four rarities.",
    "Registra 5 modelos en las cuatro rarezas.",
    "Registre 5 modelos nas quatro raridades."
  ],
  [
    "Arsenal lendário — 1",
    "Legendary Arsenal — 1",
    "Arsenal legendario — 1",
    "Arsenal lendário — 1"
  ],
  [
    "Registre 1 modelos Lendários no álbum.",
    "Register 1 Legendary models in the album.",
    "Registra 1 modelos legendarios en el álbum.",
    "Registre 1 modelos Lendários no álbum."
  ],
  [
    "Arsenal lendário — 5",
    "Legendary Arsenal — 5",
    "Arsenal legendario — 5",
    "Arsenal lendário — 5"
  ],
  [
    "Registre 5 modelos Lendários no álbum.",
    "Register 5 Legendary models in the album.",
    "Registra 5 modelos legendarios en el álbum.",
    "Registre 5 modelos Lendários no álbum."
  ],
  [
    "Arsenal lendário — 10",
    "Legendary Arsenal — 10",
    "Arsenal legendario — 10",
    "Arsenal lendário — 10"
  ],
  [
    "Registre 10 modelos Lendários no álbum.",
    "Register 10 Legendary models in the album.",
    "Registra 10 modelos legendarios en el álbum.",
    "Registre 10 modelos Lendários no álbum."
  ],
  [
    "Evolução do arsenal — T3",
    "Arsenal Evolution — T3",
    "Evolución del arsenal — T3",
    "Evolução do arsenal — T3"
  ],
  [
    "Registre no álbum uma peça T3 ou superior.",
    "Register a T3 or higher piece in the album.",
    "Registra en el álbum una pieza T3 o superior.",
    "Registre no álbum uma peça T3 ou superior."
  ],
  [
    "Evolução do arsenal — T5",
    "Arsenal Evolution — T5",
    "Evolución del arsenal — T5",
    "Evolução do arsenal — T5"
  ],
  [
    "Registre no álbum uma peça T5 ou superior.",
    "Register a T5 or higher piece in the album.",
    "Registra en el álbum una pieza T5 o superior.",
    "Registre no álbum uma peça T5 ou superior."
  ],
  [
    "Evolução do arsenal — T7",
    "Arsenal Evolution — T7",
    "Evolución del arsenal — T7",
    "Evolução do arsenal — T7"
  ],
  [
    "Registre no álbum uma peça T7 ou superior.",
    "Register a T7 or higher piece in the album.",
    "Registra en el álbum una pieza T7 o superior.",
    "Registre no álbum uma peça T7 ou superior."
  ],
  [
    "Evolução do arsenal — T10",
    "Arsenal Evolution — T10",
    "Evolución del arsenal — T10",
    "Evolução do arsenal — T10"
  ],
  [
    "Registre no álbum uma peça T10 ou superior.",
    "Register a T10 or higher piece in the album.",
    "Registra en el álbum una pieza T10 o superior.",
    "Registre no álbum uma peça T10 ou superior."
  ],
  [
    "Brilho máximo",
    "Maximum Shine",
    "Brillo máximo",
    "Brilho máximo"
  ],
  [
    "Registre refinamento +10 em uma peça elegível do álbum.",
    "Register +10 refinement on an eligible album piece.",
    "Registra refinamiento +10 en una pieza apta del álbum.",
    "Registre refinamento +10 em uma peça elegível do álbum."
  ],
  [
    "Obra-prima do arsenal",
    "Arsenal Masterpiece",
    "Obra maestra del arsenal",
    "Obra-prima do arsenal"
  ],
  [
    "Registre ascensão 3 em uma peça elegível do álbum.",
    "Register ascension 3 on an eligible album piece.",
    "Registra ascensión 3 en una pieza apta del álbum.",
    "Registre ascensão 3 em uma peça elegível do álbum."
  ],
  [
    "Poção Pequena",
    "Small Potion",
    "Poción pequeña",
    "Poção Pequena"
  ],
  [
    "Pacote de Poções (5x)",
    "Potion Pack (5x)",
    "Paquete de pociones (5x)",
    "Pacote de Poções (5x)"
  ],
  [
    "Pedra de Treinamento",
    "Training Stone",
    "Piedra de entrenamiento",
    "Pedra de Treinamento"
  ],
  [
    "Pedra de Refinamento",
    "Refinement Stone",
    "Piedra de refinamiento",
    "Pedra de Refinamento"
  ],
  [
    "Núcleo de Dados",
    "Data Core",
    "Núcleo de datos",
    "Núcleo de Dados"
  ],
  [
    "Pergaminho de Refinamento",
    "Refinement Scroll",
    "Pergamino de refinamiento",
    "Pergaminho de Refinamento"
  ],
  [
    "Cristal de Proteção",
    "Protection Crystal",
    "Cristal de protección",
    "Cristal de Proteção"
  ],
  [
    "1º Expansor de Slot de Incubação",
    "1st Incubation Slot Expander",
    "Primer expansor de incubación",
    "1º Expansor de Slot de Incubação"
  ],
  [
    "Digivice de Registro",
    "Registration Digivice",
    "Digivice de registro",
    "Digivice de Registro"
  ],
  [
    "Cristal de Preservação de Raridade",
    "Rarity Preservation Crystal",
    "Cristal de preservación de rareza",
    "Cristal de Preservação de Raridade"
  ],
  [
    "Garra Data Breaker (raridade aleatória)",
    "Data Breaker Claw (random rarity)",
    "Garra Data Breaker (rareza aleatoria)",
    "Garra Data Breaker (raridade aleatória)"
  ],
  [
    "Fragmento Data Breaker (raridade aleatória)",
    "Data Breaker Fragment (random rarity)",
    "Fragmento Data Breaker (rareza aleatoria)",
    "Fragmento Data Breaker (raridade aleatória)"
  ],
  [
    "Couraça Data Breaker (raridade aleatória)",
    "Data Breaker Plate (random rarity)",
    "Coraza Data Breaker (rareza aleatoria)",
    "Couraça Data Breaker (raridade aleatória)"
  ],
  [
    "Baú de Incubadoras Premium",
    "Premium Incubator Chest",
    "Cofre de incubadoras prémium",
    "Baú de Incubadoras Premium"
  ],
  [
    "O Despertar Digital",
    "The Digital Awakening",
    "El despertar digital",
    "O Despertar Digital"
  ],
  [
    "MVP Alfa - 1",
    "Alpha MVP - 1",
    "MVP alfa - 1",
    "MVP Alfa - 1"
  ],
  [
    "Expansão Evolutiva I",
    "Evolution Expansion I",
    "Expansión evolutiva I",
    "Expansão Evolutiva I"
  ],
  [
    "Dez novas linhas evolutivas do estágio BABY ao MEGA.",
    "Ten new evolution lines from BABY to MEGA.",
    "Diez nuevas líneas evolutivas de BABY a MEGA.",
    "Dez novas linhas evolutivas do estágio BABY ao MEGA."
  ],
  [
    "Expansão Evolutiva II",
    "Evolution Expansion II",
    "Expansión evolutiva II",
    "Expansão Evolutiva II"
  ],
  [
    "Trinta e sete novas linhas evolutivas do estágio BABY ao MEGA.",
    "Thirty-seven new evolution lines from BABY to MEGA.",
    "Treinta y siete nuevas líneas evolutivas de BABY a MEGA.",
    "Trinta e sete novas linhas evolutivas do estágio BABY ao MEGA."
  ],
  [
    "Apocalymon (Chefe Mundial)",
    "Apocalymon (Chefe Mundial)",
    "Apocalymon (Chefe Mundial)",
    "Apocalymon (Chefe Mundial)"
  ],
  [
    "Omegamon (Incursão de Clã)",
    "Omegamon (Incursão de Clã)",
    "Omegamon (Incursão de Clã)",
    "Omegamon (Incursão de Clã)"
  ],
  [
    "Kuwagamon",
    "Kuwagamon",
    "Kuwagamon",
    "Kuwagamon"
  ],
  [
    "Meramon",
    "Meramon",
    "Meramon",
    "Meramon"
  ],
  [
    "Shellmon",
    "Shellmon",
    "Shellmon",
    "Shellmon"
  ],
  [
    "Bakemon",
    "Bakemon",
    "Bakemon",
    "Bakemon"
  ],
  [
    "Tyrannomon",
    "Tyrannomon",
    "Tyrannomon",
    "Tyrannomon"
  ],
  [
    "Parrotmon",
    "Parrotmon",
    "Parrotmon",
    "Parrotmon"
  ],
  [
    "Devimon",
    "Devimon",
    "Devimon",
    "Devimon"
  ],
  [
    "Leomon",
    "Leomon",
    "Leomon",
    "Leomon"
  ],
  [
    "Ogremon",
    "Ogremon",
    "Ogremon",
    "Ogremon"
  ],
  [
    "Monochromon",
    "Monochromon",
    "Monochromon",
    "Monochromon"
  ],
  [
    "Myotismon",
    "Myotismon",
    "Myotismon",
    "Myotismon"
  ],
  [
    "Etemon",
    "Etemon",
    "Etemon",
    "Etemon"
  ],
  [
    "Andromon",
    "Andromon",
    "Andromon",
    "Andromon"
  ],
  [
    "SkullGreymon",
    "SkullGreymon",
    "SkullGreymon",
    "SkullGreymon"
  ],
  [
    "Vademon",
    "Vademon",
    "Vademon",
    "Vademon"
  ],
  [
    "VenomMyotismon",
    "VenomMyotismon",
    "VenomMyotismon",
    "VenomMyotismon"
  ],
  [
    "Machinedramon",
    "Machinedramon",
    "Machinedramon",
    "Machinedramon"
  ],
  [
    "Piedmon",
    "Piedmon",
    "Piedmon",
    "Piedmon"
  ],
  [
    "Puppetmon",
    "Puppetmon",
    "Puppetmon",
    "Puppetmon"
  ],
  [
    "MetalSeadramon",
    "MetalSeadramon",
    "MetalSeadramon",
    "MetalSeadramon"
  ],
  [
    "Mugendramon",
    "Mugendramon",
    "Mugendramon",
    "Mugendramon"
  ],
  [
    "BlackWarGreymon",
    "BlackWarGreymon",
    "BlackWarGreymon",
    "BlackWarGreymon"
  ],
  [
    "Apocalymon",
    "Apocalymon",
    "Apocalymon",
    "Apocalymon"
  ],
  [
    "Baú Floresta Nativa",
    "Native Forest Chest",
    "Cofre de Bosque Nativo",
    "Baú Floresta Nativa"
  ],
  [
    "Baú obtido nas Missões da Floresta Nativa.",
    "Chest earned from Native Forest missions.",
    "Cofre obtenido en las misiones de Bosque Nativo.",
    "Baú obtido nas Missões da Floresta Nativa."
  ],
  [
    "Baú Gear Savanna",
    "Gear Savanna Chest",
    "Cofre de Sabana Gear",
    "Baú Gear Savanna"
  ],
  [
    "Baú obtido nas Missões da Gear Savanna.",
    "Chest earned from Gear Savanna missions.",
    "Cofre obtenido en las misiones de Sabana Gear.",
    "Baú obtido nas Missões da Gear Savanna."
  ],
  [
    "Baú Factorial Town",
    "Factorial Town Chest",
    "Cofre de Ciudad Factorial",
    "Baú Factorial Town"
  ],
  [
    "Baú obtido nas Missões da Factorial Town.",
    "Chest earned from Factorial Town missions.",
    "Cofre obtenido en las misiones de Ciudad Factorial.",
    "Baú obtido nas Missões da Factorial Town."
  ],
  [
    "Baú Freezeland",
    "Freezeland Chest",
    "Cofre de Tierra Helada",
    "Baú Freezeland"
  ],
  [
    "Baú obtido nas Missões de Freezeland.",
    "Chest earned from Freezeland missions.",
    "Cofre obtenido en las misiones de Tierra Helada.",
    "Baú obtido nas Missões de Freezeland."
  ],
  [
    "Baú Server Desert",
    "Server Desert Chest",
    "Cofre de Desierto Server",
    "Baú Server Desert"
  ],
  [
    "Baú obtido nas Missões do Server Desert.",
    "Chest earned from Server Desert missions.",
    "Cofre obtenido en las misiones de Desierto Server.",
    "Baú obtido nas Missões do Server Desert."
  ],
  [
    "Baú Infinity Mountain",
    "Infinity Mountain Chest",
    "Cofre de Montaña Infinita",
    "Baú Infinity Mountain"
  ],
  [
    "Baú obtido nas Missões da Infinity Mountain.",
    "Chest earned from Infinity Mountain missions.",
    "Cofre obtenido en las misiones de Montaña Infinita.",
    "Baú obtido nas Missões da Infinity Mountain."
  ],
  [
    "Baú Floresta Nativa — Missão de Teste",
    "Native Forest Chest — Test Mission",
    "Cofre de Bosque Nativo — Misión de prueba",
    "Baú Floresta Nativa — Missão de Teste"
  ],
  [
    "Baú obtido ao concluir a missão Missão de Teste.",
    "Chest earned by completing Test Mission.",
    "Cofre obtenido al completar Misión de prueba.",
    "Baú obtido ao concluir a missão Missão de Teste."
  ],
  [
    "Baú Floresta Nativa — Patrulha na Floresta Nativa",
    "Native Forest Chest — Native Forest Patrol",
    "Cofre de Bosque Nativo — Patrulla en el Bosque Nativo",
    "Baú Floresta Nativa — Patrulha na Floresta Nativa"
  ],
  [
    "Baú obtido ao concluir a missão Patrulha na Floresta Nativa.",
    "Chest earned by completing Native Forest Patrol.",
    "Cofre obtenido al completar Patrulla en el Bosque Nativo.",
    "Baú obtido ao concluir a missão Patrulha na Floresta Nativa."
  ],
  [
    "Baú Gear Savanna — Caçada em Gear Savanna",
    "Gear Savanna Chest — Gear Savanna Hunt",
    "Cofre de Sabana Gear — Cacería en la Sabana Gear",
    "Baú Gear Savanna — Caçada em Gear Savanna"
  ],
  [
    "Baú obtido ao concluir a missão Caçada em Gear Savanna.",
    "Chest earned by completing Gear Savanna Hunt.",
    "Cofre obtenido al completar Cacería en la Sabana Gear.",
    "Baú obtido ao concluir a missão Caçada em Gear Savanna."
  ],
  [
    "Baú Factorial Town — Investigação em Factorial Town",
    "Factorial Town Chest — Factorial Town Investigation",
    "Cofre de Ciudad Factorial — Investigación en Ciudad Factorial",
    "Baú Factorial Town — Investigação em Factorial Town"
  ],
  [
    "Baú obtido ao concluir a missão Investigação em Factorial Town.",
    "Chest earned by completing Factorial Town Investigation.",
    "Cofre obtenido al completar Investigación en Ciudad Factorial.",
    "Baú obtido ao concluir a missão Investigação em Factorial Town."
  ],
  [
    "Baú Freezeland — Expedição em Freezeland",
    "Freezeland Chest — Freezeland Expedition",
    "Cofre de Tierra Helada — Expedición en Tierra Helada",
    "Baú Freezeland — Expedição em Freezeland"
  ],
  [
    "Baú obtido ao concluir a missão Expedição em Freezeland.",
    "Chest earned by completing Freezeland Expedition.",
    "Cofre obtenido al completar Expedición en Tierra Helada.",
    "Baú obtido ao concluir a missão Expedição em Freezeland."
  ],
  [
    "Baú Server Desert — Travessia do Deserto do Server",
    "Server Desert Chest — Server Desert Crossing",
    "Cofre de Desierto Server — Travesía del Desierto Server",
    "Baú Server Desert — Travessia do Deserto do Server"
  ],
  [
    "Baú obtido ao concluir a missão Travessia do Deserto do Server.",
    "Chest earned by completing Server Desert Crossing.",
    "Cofre obtenido al completar Travesía del Desierto Server.",
    "Baú obtido ao concluir a missão Travessia do Deserto do Server."
  ],
  [
    "Baú Infinity Mountain — Ascensão à Infinity Mountain",
    "Infinity Mountain Chest — Infinity Mountain Ascent",
    "Cofre de Montaña Infinita — Ascenso a la Montaña Infinita",
    "Baú Infinity Mountain — Ascensão à Infinity Mountain"
  ],
  [
    "Baú obtido ao concluir a missão Ascensão à Infinity Mountain.",
    "Chest earned by completing Infinity Mountain Ascent.",
    "Cofre obtenido al completar Ascenso a la Montaña Infinita.",
    "Baú obtido ao concluir a missão Ascensão à Infinity Mountain."
  ],
  [
    "Baú Floresta Nativa — Coleta de Dados na Floresta",
    "Native Forest Chest — Forest Data Gathering",
    "Cofre de Bosque Nativo — Recopilación de datos en el bosque",
    "Baú Floresta Nativa — Coleta de Dados na Floresta"
  ],
  [
    "Baú obtido ao concluir a missão Coleta de Dados na Floresta.",
    "Chest earned by completing Forest Data Gathering.",
    "Cofre obtenido al completar Recopilación de datos en el bosque.",
    "Baú obtido ao concluir a missão Coleta de Dados na Floresta."
  ],
  [
    "Baú Floresta Nativa — Emboscada dos Insetos",
    "Native Forest Chest — Insect Ambush",
    "Cofre de Bosque Nativo — Emboscada de insectos",
    "Baú Floresta Nativa — Emboscada dos Insetos"
  ],
  [
    "Baú obtido ao concluir a missão Emboscada dos Insetos.",
    "Chest earned by completing Insect Ambush.",
    "Cofre obtenido al completar Emboscada de insectos.",
    "Baú obtido ao concluir a missão Emboscada dos Insetos."
  ],
  [
    "Baú Gear Savanna — Patrulha nas Engrenagens",
    "Gear Savanna Chest — Gear Patrol",
    "Cofre de Sabana Gear — Patrulla de engranajes",
    "Baú Gear Savanna — Patrulha nas Engrenagens"
  ],
  [
    "Baú obtido ao concluir a missão Patrulha nas Engrenagens.",
    "Chest earned by completing Gear Patrol.",
    "Cofre obtenido al completar Patrulla de engranajes.",
    "Baú obtido ao concluir a missão Patrulha nas Engrenagens."
  ],
  [
    "Baú Gear Savanna — Caça ao Clockmon Rebelde",
    "Gear Savanna Chest — Rogue Clockmon Hunt",
    "Cofre de Sabana Gear — Cacería del Clockmon rebelde",
    "Baú Gear Savanna — Caça ao Clockmon Rebelde"
  ],
  [
    "Baú obtido ao concluir a missão Caça ao Clockmon Rebelde.",
    "Chest earned by completing Rogue Clockmon Hunt.",
    "Cofre obtenido al completar Cacería del Clockmon rebelde.",
    "Baú obtido ao concluir a missão Caça ao Clockmon Rebelde."
  ],
  [
    "Baú Factorial Town — Resgate na Fábrica Abandonada",
    "Factorial Town Chest — Abandoned Factory Rescue",
    "Cofre de Ciudad Factorial — Rescate en la fábrica abandonada",
    "Baú Factorial Town — Resgate na Fábrica Abandonada"
  ],
  [
    "Baú obtido ao concluir a missão Resgate na Fábrica Abandonada.",
    "Chest earned by completing Abandoned Factory Rescue.",
    "Cofre obtenido al completar Rescate en la fábrica abandonada.",
    "Baú obtido ao concluir a missão Resgate na Fábrica Abandonada."
  ],
  [
    "Baú Factorial Town — Sabotagem Industrial",
    "Factorial Town Chest — Industrial Sabotage",
    "Cofre de Ciudad Factorial — Sabotaje industrial",
    "Baú Factorial Town — Sabotagem Industrial"
  ],
  [
    "Baú obtido ao concluir a missão Sabotagem Industrial.",
    "Chest earned by completing Industrial Sabotage.",
    "Cofre obtenido al completar Sabotaje industrial.",
    "Baú obtido ao concluir a missão Sabotagem Industrial."
  ],
  [
    "Baú Freezeland — Caverna de Cristal",
    "Freezeland Chest — Crystal Cave",
    "Cofre de Tierra Helada — Cueva de cristal",
    "Baú Freezeland — Caverna de Cristal"
  ],
  [
    "Baú obtido ao concluir a missão Caverna de Cristal.",
    "Chest earned by completing Crystal Cave.",
    "Cofre obtenido al completar Cueva de cristal.",
    "Baú obtido ao concluir a missão Caverna de Cristal."
  ],
  [
    "Baú Freezeland — Tempestade de Neve",
    "Freezeland Chest — Snowstorm",
    "Cofre de Tierra Helada — Tormenta de nieve",
    "Baú Freezeland — Tempestade de Neve"
  ],
  [
    "Baú obtido ao concluir a missão Tempestade de Neve.",
    "Chest earned by completing Snowstorm.",
    "Cofre obtenido al completar Tormenta de nieve.",
    "Baú obtido ao concluir a missão Tempestade de Neve."
  ],
  [
    "Baú Server Desert — Oásis Corrompido",
    "Server Desert Chest — Corrupted Oasis",
    "Cofre de Desierto Server — Oasis corrupto",
    "Baú Server Desert — Oásis Corrompido"
  ],
  [
    "Baú obtido ao concluir a missão Oásis Corrompido.",
    "Chest earned by completing Corrupted Oasis.",
    "Cofre obtenido al completar Oasis corrupto.",
    "Baú obtido ao concluir a missão Oásis Corrompido."
  ],
  [
    "Baú Server Desert — Ruínas do Server Antigo",
    "Server Desert Chest — Old Server Ruins",
    "Cofre de Desierto Server — Ruinas del Server antiguo",
    "Baú Server Desert — Ruínas do Server Antigo"
  ],
  [
    "Baú obtido ao concluir a missão Ruínas do Server Antigo.",
    "Chest earned by completing Old Server Ruins.",
    "Cofre obtenido al completar Ruinas del Server antiguo.",
    "Baú obtido ao concluir a missão Ruínas do Server Antigo."
  ],
  [
    "Baú Infinity Mountain — Portão do Mundo das Trevas",
    "Infinity Mountain Chest — Dark World Gate",
    "Cofre de Montaña Infinita — Puerta del mundo de oscuridad",
    "Baú Infinity Mountain — Portão do Mundo das Trevas"
  ],
  [
    "Baú obtido ao concluir a missão Portão do Mundo das Trevas.",
    "Chest earned by completing Dark World Gate.",
    "Cofre obtenido al completar Puerta del mundo de oscuridad.",
    "Baú obtido ao concluir a missão Portão do Mundo das Trevas."
  ],
  [
    "Baú Infinity Mountain — Desafio do Soberano",
    "Infinity Mountain Chest — Sovereign Challenge",
    "Cofre de Montaña Infinita — Desafío del soberano",
    "Baú Infinity Mountain — Desafio do Soberano"
  ],
  [
    "Baú obtido ao concluir a missão Desafio do Soberano.",
    "Chest earned by completing Sovereign Challenge.",
    "Cofre obtenido al completar Desafío del soberano.",
    "Baú obtido ao concluir a missão Desafio do Soberano."
  ],
  [
    "Baú Boss — Kuwagamon",
    "— Kuwagamon Chest",
    "Cofre de — Kuwagamon",
    "Baú Boss — Kuwagamon"
  ],
  [
    "Baú recebido ao vencer o Boss Kuwagamon.",
    "recebido ao vencer o Boss Kuwagamon. Chest",
    "Cofre de recebido ao vencer o Boss Kuwagamon.",
    "Baú recebido ao vencer o Boss Kuwagamon."
  ],
  [
    "Baú Boss Diário — Meramon",
    "Diário — Meramon Chest",
    "Cofre de Diário — Meramon",
    "Baú Boss Diário — Meramon"
  ],
  [
    "Baú recebido ao vencer o Boss Meramon.",
    "recebido ao vencer o Boss Meramon. Chest",
    "Cofre de recebido ao vencer o Boss Meramon.",
    "Baú recebido ao vencer o Boss Meramon."
  ],
  [
    "Baú Boss Diário — Shellmon",
    "Diário — Shellmon Chest",
    "Cofre de Diário — Shellmon",
    "Baú Boss Diário — Shellmon"
  ],
  [
    "Baú recebido ao vencer o Boss Shellmon.",
    "recebido ao vencer o Boss Shellmon. Chest",
    "Cofre de recebido ao vencer o Boss Shellmon.",
    "Baú recebido ao vencer o Boss Shellmon."
  ],
  [
    "Baú Boss Diário — Bakemon",
    "Diário — Bakemon Chest",
    "Cofre de Diário — Bakemon",
    "Baú Boss Diário — Bakemon"
  ],
  [
    "Baú recebido ao vencer o Boss Bakemon.",
    "recebido ao vencer o Boss Bakemon. Chest",
    "Cofre de recebido ao vencer o Boss Bakemon.",
    "Baú recebido ao vencer o Boss Bakemon."
  ],
  [
    "Baú Boss Semanal — Tyrannomon",
    "Semanal — Tyrannomon Chest",
    "Cofre de Semanal — Tyrannomon",
    "Baú Boss Semanal — Tyrannomon"
  ],
  [
    "Baú recebido ao vencer o Boss Tyrannomon.",
    "recebido ao vencer o Boss Tyrannomon. Chest",
    "Cofre de recebido ao vencer o Boss Tyrannomon.",
    "Baú recebido ao vencer o Boss Tyrannomon."
  ],
  [
    "Baú Boss Mensal — Parrotmon",
    "Mensal — Parrotmon Chest",
    "Cofre de Mensal — Parrotmon",
    "Baú Boss Mensal — Parrotmon"
  ],
  [
    "Baú recebido ao vencer o Boss Parrotmon.",
    "recebido ao vencer o Boss Parrotmon. Chest",
    "Cofre de recebido ao vencer o Boss Parrotmon.",
    "Baú recebido ao vencer o Boss Parrotmon."
  ],
  [
    "Baú Boss — Devimon",
    "— Devimon Chest",
    "Cofre de — Devimon",
    "Baú Boss — Devimon"
  ],
  [
    "Baú recebido ao vencer o Boss Devimon.",
    "recebido ao vencer o Boss Devimon. Chest",
    "Cofre de recebido ao vencer o Boss Devimon.",
    "Baú recebido ao vencer o Boss Devimon."
  ],
  [
    "Baú Boss Diário — Leomon",
    "Diário — Leomon Chest",
    "Cofre de Diário — Leomon",
    "Baú Boss Diário — Leomon"
  ],
  [
    "Baú recebido ao vencer o Boss Leomon.",
    "recebido ao vencer o Boss Leomon. Chest",
    "Cofre de recebido ao vencer o Boss Leomon.",
    "Baú recebido ao vencer o Boss Leomon."
  ],
  [
    "Baú Boss Diário — Ogremon",
    "Diário — Ogremon Chest",
    "Cofre de Diário — Ogremon",
    "Baú Boss Diário — Ogremon"
  ],
  [
    "Baú recebido ao vencer o Boss Ogremon.",
    "recebido ao vencer o Boss Ogremon. Chest",
    "Cofre de recebido ao vencer o Boss Ogremon.",
    "Baú recebido ao vencer o Boss Ogremon."
  ],
  [
    "Baú Boss Diário — Monochromon",
    "Diário — Monochromon Chest",
    "Cofre de Diário — Monochromon",
    "Baú Boss Diário — Monochromon"
  ],
  [
    "Baú recebido ao vencer o Boss Monochromon.",
    "recebido ao vencer o Boss Monochromon. Chest",
    "Cofre de recebido ao vencer o Boss Monochromon.",
    "Baú recebido ao vencer o Boss Monochromon."
  ],
  [
    "Baú Boss Semanal — Myotismon",
    "Semanal — Myotismon Chest",
    "Cofre de Semanal — Myotismon",
    "Baú Boss Semanal — Myotismon"
  ],
  [
    "Baú recebido ao vencer o Boss Myotismon.",
    "recebido ao vencer o Boss Myotismon. Chest",
    "Cofre de recebido ao vencer o Boss Myotismon.",
    "Baú recebido ao vencer o Boss Myotismon."
  ],
  [
    "Baú Boss Mensal — Etemon",
    "Mensal — Etemon Chest",
    "Cofre de Mensal — Etemon",
    "Baú Boss Mensal — Etemon"
  ],
  [
    "Baú recebido ao vencer o Boss Etemon.",
    "recebido ao vencer o Boss Etemon. Chest",
    "Cofre de recebido ao vencer o Boss Etemon.",
    "Baú recebido ao vencer o Boss Etemon."
  ],
  [
    "Baú Boss — Etemon",
    "— Etemon Chest",
    "Cofre de — Etemon",
    "Baú Boss — Etemon"
  ],
  [
    "Baú Boss Diário — Andromon",
    "Diário — Andromon Chest",
    "Cofre de Diário — Andromon",
    "Baú Boss Diário — Andromon"
  ],
  [
    "Baú recebido ao vencer o Boss Andromon.",
    "recebido ao vencer o Boss Andromon. Chest",
    "Cofre de recebido ao vencer o Boss Andromon.",
    "Baú recebido ao vencer o Boss Andromon."
  ],
  [
    "Baú Boss Diário — SkullGreymon",
    "Diário — SkullGreymon Chest",
    "Cofre de Diário — SkullGreymon",
    "Baú Boss Diário — SkullGreymon"
  ],
  [
    "Baú recebido ao vencer o Boss SkullGreymon.",
    "recebido ao vencer o Boss SkullGreymon. Chest",
    "Cofre de recebido ao vencer o Boss SkullGreymon.",
    "Baú recebido ao vencer o Boss SkullGreymon."
  ],
  [
    "Baú Boss Diário — Vademon",
    "Diário — Vademon Chest",
    "Cofre de Diário — Vademon",
    "Baú Boss Diário — Vademon"
  ],
  [
    "Baú recebido ao vencer o Boss Vademon.",
    "recebido ao vencer o Boss Vademon. Chest",
    "Cofre de recebido ao vencer o Boss Vademon.",
    "Baú recebido ao vencer o Boss Vademon."
  ],
  [
    "Baú Boss Semanal — VenomMyotismon",
    "Semanal — VenomMyotismon Chest",
    "Cofre de Semanal — VenomMyotismon",
    "Baú Boss Semanal — VenomMyotismon"
  ],
  [
    "Baú recebido ao vencer o Boss VenomMyotismon.",
    "recebido ao vencer o Boss VenomMyotismon. Chest",
    "Cofre de recebido ao vencer o Boss VenomMyotismon.",
    "Baú recebido ao vencer o Boss VenomMyotismon."
  ],
  [
    "Baú Boss Mensal — Machinedramon",
    "Mensal — Machinedramon Chest",
    "Cofre de Mensal — Machinedramon",
    "Baú Boss Mensal — Machinedramon"
  ],
  [
    "Baú recebido ao vencer o Boss Machinedramon.",
    "recebido ao vencer o Boss Machinedramon. Chest",
    "Cofre de recebido ao vencer o Boss Machinedramon.",
    "Baú recebido ao vencer o Boss Machinedramon."
  ],
  [
    "Baú Boss — Piedmon",
    "— Piedmon Chest",
    "Cofre de — Piedmon",
    "Baú Boss — Piedmon"
  ],
  [
    "Baú recebido ao vencer o Boss Piedmon.",
    "recebido ao vencer o Boss Piedmon. Chest",
    "Cofre de recebido ao vencer o Boss Piedmon.",
    "Baú recebido ao vencer o Boss Piedmon."
  ],
  [
    "Baú Boss Diário — Puppetmon",
    "Diário — Puppetmon Chest",
    "Cofre de Diário — Puppetmon",
    "Baú Boss Diário — Puppetmon"
  ],
  [
    "Baú recebido ao vencer o Boss Puppetmon.",
    "recebido ao vencer o Boss Puppetmon. Chest",
    "Cofre de recebido ao vencer o Boss Puppetmon.",
    "Baú recebido ao vencer o Boss Puppetmon."
  ],
  [
    "Baú Boss Diário — MetalSeadramon",
    "Diário — MetalSeadramon Chest",
    "Cofre de Diário — MetalSeadramon",
    "Baú Boss Diário — MetalSeadramon"
  ],
  [
    "Baú recebido ao vencer o Boss MetalSeadramon.",
    "recebido ao vencer o Boss MetalSeadramon. Chest",
    "Cofre de recebido ao vencer o Boss MetalSeadramon.",
    "Baú recebido ao vencer o Boss MetalSeadramon."
  ],
  [
    "Baú Boss Diário — Mugendramon",
    "Diário — Mugendramon Chest",
    "Cofre de Diário — Mugendramon",
    "Baú Boss Diário — Mugendramon"
  ],
  [
    "Baú recebido ao vencer o Boss Mugendramon.",
    "recebido ao vencer o Boss Mugendramon. Chest",
    "Cofre de recebido ao vencer o Boss Mugendramon.",
    "Baú recebido ao vencer o Boss Mugendramon."
  ],
  [
    "Baú Boss Semanal — BlackWarGreymon",
    "Semanal — BlackWarGreymon Chest",
    "Cofre de Semanal — BlackWarGreymon",
    "Baú Boss Semanal — BlackWarGreymon"
  ],
  [
    "Baú recebido ao vencer o Boss BlackWarGreymon.",
    "recebido ao vencer o Boss BlackWarGreymon. Chest",
    "Cofre de recebido ao vencer o Boss BlackWarGreymon.",
    "Baú recebido ao vencer o Boss BlackWarGreymon."
  ],
  [
    "Baú Boss Mensal — Apocalymon",
    "Mensal — Apocalymon Chest",
    "Cofre de Mensal — Apocalymon",
    "Baú Boss Mensal — Apocalymon"
  ],
  [
    "Baú recebido ao vencer o Boss Apocalymon.",
    "recebido ao vencer o Boss Apocalymon. Chest",
    "Cofre de recebido ao vencer o Boss Apocalymon.",
    "Baú recebido ao vencer o Boss Apocalymon."
  ],
  [
    "Baú Boss Mundial Apocalymon — Tentativa",
    "Mundial Apocalymon — Tentativa Chest",
    "Cofre de Mundial Apocalymon — Tentativa",
    "Baú Boss Mundial Apocalymon — Tentativa"
  ],
  [
    "Baú recebido por uma tentativa válida contra Apocalymon.",
    "recebido por uma tentativa válida contra Apocalymon. Chest",
    "Cofre de recebido por uma tentativa válida contra Apocalymon.",
    "Baú recebido por uma tentativa válida contra Apocalymon."
  ],
  [
    "Baú Boss Mundial Apocalymon — Maior Dano",
    "Mundial Apocalymon — Maior Dano Chest",
    "Cofre de Mundial Apocalymon — Maior Dano",
    "Baú Boss Mundial Apocalymon — Maior Dano"
  ],
  [
    "Baú recebido pelo maior dano acumulado na derrota.",
    "Chest received for the highest cumulative damage on defeat.",
    "Cofre recibido por el mayor daño acumulado al derrotar al jefe.",
    "Baú recebido pelo maior dano acumulado na derrota."
  ],
  [
    "Baú Boss Mundial Apocalymon — Golpe Final",
    "Mundial Apocalymon — Golpe Final Chest",
    "Cofre de Mundial Apocalymon — Golpe Final",
    "Baú Boss Mundial Apocalymon — Golpe Final"
  ],
  [
    "Baú recebido pelo jogador que desferiu o golpe final.",
    "Chest received by the player who dealt the final blow.",
    "Cofre recibido por el jugador que dio el golpe final.",
    "Baú recebido pelo jogador que desferiu o golpe final."
  ],
  [
    "Baú de Fragmentos - Rookie",
    "Rookie Fragment Chest",
    "Cofre de fragmentos - Rookie",
    "Baú de Fragmentos - Rookie"
  ],
  [
    "Contém um fragmento específico aleatório para evolução Rookie.",
    "Contains a random specific fragment for Rookie evolution.",
    "Contiene un fragmento específico aleatorio para evolución Rookie.",
    "Contém um fragmento específico aleatório para evolução Rookie."
  ],
  [
    "Baú de Fragmentos - Champion",
    "Champion Fragment Chest",
    "Cofre de fragmentos - Champion",
    "Baú de Fragmentos - Champion"
  ],
  [
    "Contém um fragmento específico aleatório para evolução Champion.",
    "Contains a random specific fragment for Champion evolution.",
    "Contiene un fragmento específico aleatorio para evolución Champion.",
    "Contém um fragmento específico aleatório para evolução Champion."
  ],
  [
    "Baú de Fragmentos - Ultimate",
    "Ultimate Fragment Chest",
    "Cofre de fragmentos - Ultimate",
    "Baú de Fragmentos - Ultimate"
  ],
  [
    "Contém um fragmento específico aleatório para evolução Ultimate.",
    "Contains a random specific fragment for Ultimate evolution.",
    "Contiene un fragmento específico aleatorio para evolución Ultimate.",
    "Contém um fragmento específico aleatório para evolução Ultimate."
  ],
  [
    "Baú de Fragmentos - Mega",
    "Mega Fragment Chest",
    "Cofre de fragmentos - Mega",
    "Baú de Fragmentos - Mega"
  ],
  [
    "Contém um fragmento específico aleatório para evolução Mega.",
    "Contains a random specific fragment for Mega evolution.",
    "Contiene un fragmento específico aleatorio para evolución Mega.",
    "Contém um fragmento específico aleatório para evolução Mega."
  ],
  [
    "Baú de Digitamas",
    "Digitama Chest",
    "Cofre de Digitamas",
    "Baú de Digitamas"
  ],
  [
    "Contém exatamente uma Digitama aleatória entre as Digitamas cadastradas.",
    "Contains exactly one random registered Digitama.",
    "Contiene exactamente un Digitama aleatorio de los registrados.",
    "Contém exatamente uma Digitama aleatória entre as Digitamas cadastradas."
  ],
  [
    "Baú do Calendário de Atividades",
    "Activity Calendar Chest",
    "Cofre del calendario de actividades",
    "Baú do Calendário de Atividades"
  ],
  [
    "Recompensa diária do calendário de atividades.",
    "Daily activity calendar reward.",
    "Recompensa diaria del calendario de actividades.",
    "Recompensa diária do calendário de atividades."
  ],
  [
    "Baú de Conclusão Mensal",
    "Monthly Completion Chest",
    "Cofre de finalización mensual",
    "Baú de Conclusão Mensal"
  ],
  [
    "Recompensa exclusiva por completar todos os dias do calendário.",
    "Exclusive reward for completing every calendar day.",
    "Recompensa exclusiva por completar todos los días del calendario.",
    "Recompensa exclusiva por completar todos os dias do calendário."
  ],
  [
    "Baú de Fragmentos - Baby II",
    "Baby II Fragment Chest",
    "Cofre de fragmentos - Baby II",
    "Baú de Fragmentos - Baby II"
  ],
  [
    "Contém um fragmento específico aleatório para evolução BABY II.",
    "Contains a random specific fragment for BABY II evolution.",
    "Contiene un fragmento específico aleatorio para evolución BABY II.",
    "Contém um fragmento específico aleatório para evolução BABY II."
  ],
  [
    "Baú Arena Bronze",
    "Bronze Arena Chest",
    "Cofre de Arena Bronce",
    "Baú Arena Bronze"
  ],
  [
    "Baú recebido por vitórias no tier Bronze da Arena.",
    "Chest earned for Arena wins at Bronze tier.",
    "Cofre obtenido por victorias en el nivel Bronce de la Arena.",
    "Baú recebido por vitórias no tier Bronze da Arena."
  ],
  [
    "Baú Arena Prata",
    "Silver Arena Chest",
    "Cofre de Arena Plata",
    "Baú Arena Prata"
  ],
  [
    "Baú recebido por vitórias no tier Prata da Arena.",
    "Chest earned for Arena wins at Silver tier.",
    "Cofre obtenido por victorias en el nivel Plata de la Arena.",
    "Baú recebido por vitórias no tier Prata da Arena."
  ],
  [
    "Baú Arena Ouro",
    "Gold Arena Chest",
    "Cofre de Arena Oro",
    "Baú Arena Ouro"
  ],
  [
    "Baú recebido por vitórias no tier Ouro da Arena.",
    "Chest earned for Arena wins at Gold tier.",
    "Cofre obtenido por victorias en el nivel Oro de la Arena.",
    "Baú recebido por vitórias no tier Ouro da Arena."
  ],
  [
    "Baú Arena Platina",
    "Platinum Arena Chest",
    "Cofre de Arena Platino",
    "Baú Arena Platina"
  ],
  [
    "Baú recebido por vitórias no tier Platina da Arena.",
    "Chest earned for Arena wins at Platinum tier.",
    "Cofre obtenido por victorias en el nivel Platino de la Arena.",
    "Baú recebido por vitórias no tier Platina da Arena."
  ],
  [
    "Baú Arena Diamante",
    "Diamond Arena Chest",
    "Cofre de Arena Diamante",
    "Baú Arena Diamante"
  ],
  [
    "Baú recebido por vitórias no tier Diamante da Arena.",
    "Chest earned for Arena wins at Diamond tier.",
    "Cofre obtenido por victorias en el nivel Diamante de la Arena.",
    "Baú recebido por vitórias no tier Diamante da Arena."
  ],
  [
    "Baú da Incursão de Clã — Tentativa",
    "Clan Raid Chest — Attempt",
    "Cofre de incursión de clan — Intento",
    "Baú da Incursão de Clã — Tentativa"
  ],
  [
    "Baú recebido por uma tentativa válida contra Omegamon.",
    "Chest received for a valid attempt against Omegamon.",
    "Cofre recibido por un intento válido contra Omegamon.",
    "Baú recebido por uma tentativa válida contra Omegamon."
  ],
  [
    "Baú da Incursão de Clã — Maior Dano",
    "Clan Raid Chest — Highest Damage",
    "Cofre de incursión de clan — Mayor daño",
    "Baú da Incursão de Clã — Maior Dano"
  ],
  [
    "Baú recebido pelo maior dano acumulado na derrota de Omegamon.",
    "Chest for the highest cumulative damage when Omegamon is defeated.",
    "Cofre por el mayor daño acumulado al derrotar a Omegamon.",
    "Baú recebido pelo maior dano acumulado na derrota de Omegamon."
  ],
  [
    "Baú da Incursão de Clã — Golpe Final",
    "Clan Raid Chest — Final Blow",
    "Cofre de incursión de clan — Golpe final",
    "Baú da Incursão de Clã — Golpe Final"
  ],
  [
    "Baú recebido pelo jogador que desferiu o golpe final em Omegamon.",
    "Chest for the player who dealt the final blow to Omegamon.",
    "Cofre para el jugador que dio el golpe final a Omegamon.",
    "Baú recebido pelo jogador que desferiu o golpe final em Omegamon."
  ],
  [
    "Baú do Set Balanced",
    "Balanced Set Chest",
    "Cofre del conjunto Balanced",
    "Baú do Set Balanced"
  ],
  [
    "Baú que contém um equipamento aleatório do set Balanced.",
    "Contains a random equipment piece from the Balanced set.",
    "Contiene un equipo aleatorio del conjunto Balanced.",
    "Baú que contém um equipamento aleatório do set Balanced."
  ],
  [
    "Baú do Set Berserker",
    "Berserker Set Chest",
    "Cofre del conjunto Berserker",
    "Baú do Set Berserker"
  ],
  [
    "Baú que contém um equipamento aleatório do set Berserker.",
    "Contains a random equipment piece from the Berserker set.",
    "Contiene un equipo aleatorio del conjunto Berserker.",
    "Baú que contém um equipamento aleatório do set Berserker."
  ],
  [
    "Baú do Set Data Breaker",
    "Data Breaker Set Chest",
    "Cofre del conjunto Data Breaker",
    "Baú do Set Data Breaker"
  ],
  [
    "Baú que contém um equipamento aleatório do set Data Breaker.",
    "Contains a random equipment piece from the Data Breaker set.",
    "Contiene un equipo aleatorio del conjunto Data Breaker.",
    "Baú que contém um equipamento aleatório do set Data Breaker."
  ],
  [
    "Baú do Set Firewall",
    "Firewall Set Chest",
    "Cofre del conjunto Firewall",
    "Baú do Set Firewall"
  ],
  [
    "Baú que contém um equipamento aleatório do set Firewall.",
    "Contains a random equipment piece from the Firewall set.",
    "Contiene un equipo aleatorio del conjunto Firewall.",
    "Baú que contém um equipamento aleatório do set Firewall."
  ],
  [
    "Baú do Set Guardian",
    "Guardian Set Chest",
    "Cofre del conjunto Guardian",
    "Baú do Set Guardian"
  ],
  [
    "Baú que contém um equipamento aleatório do set Guardian.",
    "Contains a random equipment piece from the Guardian set.",
    "Contiene un equipo aleatorio del conjunto Guardian.",
    "Baú que contém um equipamento aleatório do set Guardian."
  ],
  [
    "Baú do Set Kernel",
    "Kernel Set Chest",
    "Cofre del conjunto Kernel",
    "Baú do Set Kernel"
  ],
  [
    "Baú que contém um equipamento aleatório do set Kernel.",
    "Contains a random equipment piece from the Kernel set.",
    "Contiene un equipo aleatorio del conjunto Kernel.",
    "Baú que contém um equipamento aleatório do set Kernel."
  ],
  [
    "Baú do Set Overclock",
    "Overclock Set Chest",
    "Cofre del conjunto Overclock",
    "Baú do Set Overclock"
  ],
  [
    "Baú que contém um equipamento aleatório do set Overclock.",
    "Contains a random equipment piece from the Overclock set.",
    "Contiene un equipo aleatorio del conjunto Overclock.",
    "Baú que contém um equipamento aleatório do set Overclock."
  ],
  [
    "Baú do Set Overlord",
    "Overlord Set Chest",
    "Cofre del conjunto Overlord",
    "Baú do Set Overlord"
  ],
  [
    "Baú que contém um equipamento aleatório do set Overlord.",
    "Contains a random equipment piece from the Overlord set.",
    "Contiene un equipo aleatorio del conjunto Overlord.",
    "Baú que contém um equipamento aleatório do set Overlord."
  ],
  [
    "Baú do Set Vitality",
    "Vitality Set Chest",
    "Cofre del conjunto Vitality",
    "Baú do Set Vitality"
  ],
  [
    "Baú que contém um equipamento aleatório do set Vitality.",
    "Contains a random equipment piece from the Vitality set.",
    "Contiene un equipo aleatorio del conjunto Vitality.",
    "Baú que contém um equipamento aleatório do set Vitality."
  ],
  [
    "Baú do Tier T1",
    "T1 Tier Chest",
    "Cofre de nivel T1",
    "Baú do Tier T1"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T1 entre todos os sets.",
    "Contains random tier T1 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T1 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T1 entre todos os sets."
  ],
  [
    "Baú do Tier T2",
    "T2 Tier Chest",
    "Cofre de nivel T2",
    "Baú do Tier T2"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T2 entre todos os sets.",
    "Contains random tier T2 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T2 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T2 entre todos os sets."
  ],
  [
    "Baú do Tier T3",
    "T3 Tier Chest",
    "Cofre de nivel T3",
    "Baú do Tier T3"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T3 entre todos os sets.",
    "Contains random tier T3 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T3 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T3 entre todos os sets."
  ],
  [
    "Baú do Tier T4",
    "T4 Tier Chest",
    "Cofre de nivel T4",
    "Baú do Tier T4"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T4 entre todos os sets.",
    "Contains random tier T4 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T4 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T4 entre todos os sets."
  ],
  [
    "Baú do Tier T5",
    "T5 Tier Chest",
    "Cofre de nivel T5",
    "Baú do Tier T5"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T5 entre todos os sets.",
    "Contains random tier T5 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T5 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T5 entre todos os sets."
  ],
  [
    "Baú do Tier T6",
    "T6 Tier Chest",
    "Cofre de nivel T6",
    "Baú do Tier T6"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T6 entre todos os sets.",
    "Contains random tier T6 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T6 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T6 entre todos os sets."
  ],
  [
    "Baú do Tier T7",
    "T7 Tier Chest",
    "Cofre de nivel T7",
    "Baú do Tier T7"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T7 entre todos os sets.",
    "Contains random tier T7 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T7 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T7 entre todos os sets."
  ],
  [
    "Baú do Tier T8",
    "T8 Tier Chest",
    "Cofre de nivel T8",
    "Baú do Tier T8"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T8 entre todos os sets.",
    "Contains random tier T8 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T8 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T8 entre todos os sets."
  ],
  [
    "Baú do Tier T9",
    "T9 Tier Chest",
    "Cofre de nivel T9",
    "Baú do Tier T9"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T9 entre todos os sets.",
    "Contains random tier T9 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T9 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T9 entre todos os sets."
  ],
  [
    "Baú do Tier T10",
    "T10 Tier Chest",
    "Cofre de nivel T10",
    "Baú do Tier T10"
  ],
  [
    "Baú que contém um equipamento aleatório de tier T10 entre todos os sets.",
    "Contains random tier T10 equipment from all sets.",
    "Contiene un equipo aleatorio de nivel T10 entre todos los conjuntos.",
    "Baú que contém um equipamento aleatório de tier T10 entre todos os sets."
  ],
  [
    "Baú de Incubadoras",
    "Incubator Chest",
    "Cofre de incubadoras",
    "Baú de Incubadoras"
  ],
  [
    "Contém uma incubadora aleatória (Comum a Lendária).",
    "Contains a random incubator (Common to Legendary).",
    "Contiene una incubadora aleatoria (común a legendaria).",
    "Contém uma incubadora aleatória (Comum a Lendária)."
  ],
  [
    "Contém uma incubadora aleatória Rara, Épica ou Lendária.",
    "Contains a random Rare, Epic or Legendary incubator.",
    "Contiene una incubadora aleatoria rara, épica o legendaria.",
    "Contém uma incubadora aleatória Rara, Épica ou Lendária."
  ],
  [
    "Baú de Contribuição",
    "Contribution Chest",
    "Cofre de contribución",
    "Baú de Contribuição"
  ],
  [
    "Recompensa pessoal de missões de clã. Contém um prêmio aleatório de energia, experiência ou recursos especiais.",
    "Personal clan mission reward. Contains a random energy, experience or special resource prize.",
    "Recompensa personal de misiones de clan. Contiene un premio aleatorio de energía, experiencia o recursos especiales.",
    "Recompensa pessoal de missões de clã. Contém um prêmio aleatório de energia, experiência ou recursos especiais."
  ],
  [
    "Baú de Expedição Cooperativa",
    "Cooperative Expedition Chest",
    "Cofre de expedición cooperativa",
    "Baú de Expedição Cooperativa"
  ],
  [
    "Contém um prêmio de energia, experiência ou materiais especiais.",
    "Contains an energy, experience or special material prize.",
    "Contiene un premio de energía, experiencia o materiales especiales.",
    "Contém um prêmio de energia, experiência ou materiais especiais."
  ],
  [
    "Contribuição em Missões",
    "Mission Contribution",
    "Contribución en misiones",
    "Contribuição em Missões"
  ],
  [
    "Complete missões normais para contribuir com o clã.",
    "Complete normal missions to contribute to the clan.",
    "Completa misiones normales para contribuir al clan.",
    "Complete missões normais para contribuir com o clã."
  ],
  [
    "Vitórias na Arena",
    "Arena Victories",
    "Victorias en Arena",
    "Vitórias na Arena"
  ],
  [
    "Vença combates na arena pelo clã.",
    "Win Arena battles for the clan.",
    "Gana combates de Arena por el clan.",
    "Vença combates na arena pelo clã."
  ],
  [
    "Rebirths Coletivos",
    "Collective Rebirths",
    "Renacimientos colectivos",
    "Rebirths Coletivos"
  ],
  [
    "Realize rebirths para impulsionar o clã.",
    "Complete rebirths to boost the clan.",
    "Realiza renacimientos para impulsar al clan.",
    "Realize rebirths para impulsionar o clã."
  ],
  [
    "Caça a Bosses",
    "Boss Hunt",
    "Cacería de jefes",
    "Caça a Bosses"
  ],
  [
    "Derrote bosses para fortalecer o clã.",
    "Defeat bosses to strengthen the clan.",
    "Derrota a jefes para fortalecer al clan.",
    "Derrote bosses para fortalecer o clã."
  ],
  [
    "Duelos na Arena",
    "Arena Duels",
    "Duelos de Arena",
    "Duelos na Arena"
  ],
  [
    "Duelar na arena contra outros jogadores, ganhando ou perdendo.",
    "Duel other players in the Arena, winning or losing.",
    "Combate contra otros jugadores en la Arena, ganes o pierdas.",
    "Duelar na arena contra outros jogadores, ganhando ou perdendo."
  ],
  [
    "Bônus de Ataque",
    "Attack Bonus",
    "Bonificación de ataque",
    "Bônus de Ataque"
  ],
  [
    "Aumenta o ATK do Digimon ativo em 1% por nível.",
    "Increases active Digimon ATK by 1% per level.",
    "Aumenta el ATK del Digimon activo un 1% por nivel.",
    "Aumenta o ATK do Digimon ativo em 1% por nível."
  ],
  [
    "Bônus de Defesa",
    "Defense Bonus",
    "Bonificación de defensa",
    "Bônus de Defesa"
  ],
  [
    "Aumenta a DEF do Digimon ativo em 1% por nível.",
    "Increases active Digimon DEF by 1% per level.",
    "Aumenta la DEF del Digimon activo un 1% por nivel.",
    "Aumenta a DEF do Digimon ativo em 1% por nível."
  ],
  [
    "Bônus de HP",
    "HP Bonus",
    "Bonificación de HP",
    "Bônus de HP"
  ],
  [
    "Aumenta o HP do Digimon ativo em 1% por nível.",
    "Increases active Digimon HP by 1% per level.",
    "Aumenta el HP del Digimon activo un 1% por nivel.",
    "Aumenta o HP do Digimon ativo em 1% por nível."
  ],
  [
    "Prosperidade do Clã",
    "Clan Prosperity",
    "Prosperidad del clan",
    "Prosperidade do Clã"
  ],
  [
    "Aumenta o ganho de Honor Marks em missões de clã em 2% por nível.",
    "Increases Honor Marks from clan missions by 2% per level.",
    "Aumenta las marcas de honor de misiones de clan un 2% por nivel.",
    "Aumenta o ganho de Honor Marks em missões de clã em 2% por nível."
  ],
  [
    "Reservas de Energia",
    "Energy Reserves",
    "Reservas de energía",
    "Reservas de Energia"
  ],
  [
    "Aumenta a energia máxima do Digimon ativo em 1 por nível.",
    "Increases active Digimon maximum energy by 1 per level.",
    "Aumenta la energía máxima del Digimon activo en 1 por nivel.",
    "Aumenta a energia máxima do Digimon ativo em 1 por nível."
  ],
  [
    "Fortuna em Missões",
    "Mission Fortune",
    "Fortuna en misiones",
    "Fortuna em Missões"
  ],
  [
    "Aumenta bits ganhos em missões normais em 1% por nível.",
    "Increases Bits from normal missions by 1% per level.",
    "Aumenta los Bits de misiones normales un 1% por nivel.",
    "Aumenta bits ganhos em missões normais em 1% por nível."
  ],
  [
    "Sabedoria em Missões",
    "Mission Wisdom",
    "Sabiduría en misiones",
    "Sabedoria em Missões"
  ],
  [
    "Aumenta XP ganho em missões normais em 1% por nível.",
    "Increases XP from normal missions by 1% per level.",
    "Aumenta la XP de misiones normales un 1% por nivel.",
    "Aumenta XP ganho em missões normais em 1% por nível."
  ],
  [
    "Eficiência de Clã",
    "Clan Efficiency",
    "Eficiencia del clan",
    "Eficiência de Clã"
  ],
  [
    "Reduz o custo de energia em missões/bosses. Começa em -5% no nível 0 e sobe -1% por nível.",
    "Reduces energy cost in missions/bosses. Starts at -5% at level 0 and adds -1% per level.",
    "Reduce el coste de energía en misiones/jefes. Empieza en -5% en nivel 0 y añade -1% por nivel.",
    "Reduz o custo de energia em missões/bosses. Começa em -5% no nível 0 e sobe -1% por nível."
  ],
  [
    "Sorte do Clã",
    "Clan Luck",
    "Suerte del clan",
    "Sorte do Clã"
  ],
  [
    "Aumenta chance/qualidade de drop de equipamentos em bosses em 1% por nível.",
    "Increases boss equipment drop chance/quality by 1% per level.",
    "Aumenta la probabilidad/calidad de equipos de jefes un 1% por nivel.",
    "Aumenta chance/qualidade de drop de equipamentos em bosses em 1% por nível."
  ],
  [
    "Capacidade de Membros",
    "Member Capacity",
    "Capacidad de miembros",
    "Capacidade de Membros"
  ],
  [
    "Aumenta o limite de membros do clã.",
    "Increases the clan's member limit.",
    "Aumenta el límite de miembros del clan.",
    "Aumenta o limite de membros do clã."
  ],
  [
    "Armazém do Clã",
    "Clan storage",
    "Almacén del clan",
    "Armazém do Clã"
  ],
  [
    "Aumenta a capacidade do armazém compartilhado em 10 slots por nível.",
    "Adds 10 shared storage slots per level.",
    "Añade 10 espacios al almacén compartido por nivel.",
    "Aumenta a capacidade do armazém compartilhado em 10 slots por nível."
  ],
  [
    "Digitama Inicial",
    "Starter Digitama",
    "Digitama inicial",
    "Digitama Inicial"
  ],
  [
    "Pool inicial de Digitamas disponíveis no MVP.",
    "Initial Digitama pool available in the MVP.",
    "Selección inicial de Digitamas disponible en el MVP.",
    "Pool inicial de Digitamas disponíveis no MVP."
  ],
  [
    "Digitama de Fogo",
    "Fire Digitama",
    "Digitama de fuego",
    "Digitama de Fogo"
  ],
  [
    "Pool de Digimons BABY do elemento fogo.",
    "Pool of BABY Fire Digimons.",
    "Selección de Digimons BABY de fuego.",
    "Pool de Digimons BABY do elemento fogo."
  ],
  [
    "Digitama de Água",
    "Water Digitama",
    "Digitama de agua",
    "Digitama de Água"
  ],
  [
    "Pool de Digimons BABY do elemento água.",
    "Pool of BABY Water Digimons.",
    "Selección de Digimons BABY de agua.",
    "Pool de Digimons BABY do elemento água."
  ],
  [
    "Digitama de Planta",
    "Nature Digitama",
    "Digitama de naturaleza",
    "Digitama de Planta"
  ],
  [
    "Pool de Digimons BABY do elemento planta.",
    "Pool of BABY Nature Digimons.",
    "Selección de Digimons BABY de naturaleza.",
    "Pool de Digimons BABY do elemento planta."
  ],
  [
    "Digitama de Terra",
    "Earth Digitama",
    "Digitama de tierra",
    "Digitama de Terra"
  ],
  [
    "Pool de Digimons BABY do elemento terra.",
    "Pool of BABY Earth Digimons.",
    "Selección de Digimons BABY de tierra.",
    "Pool de Digimons BABY do elemento terra."
  ],
  [
    "Digitama de Vento",
    "Wind Digitama",
    "Digitama de viento",
    "Digitama de Vento"
  ],
  [
    "Pool de Digimons BABY do elemento vento.",
    "Pool of BABY Wind Digimons.",
    "Selección de Digimons BABY de viento.",
    "Pool de Digimons BABY do elemento vento."
  ],
  [
    "Digitama de Luz",
    "Light Digitama",
    "Digitama de luz",
    "Digitama de Luz"
  ],
  [
    "Pool de Digimons BABY do elemento luz.",
    "Pool of BABY Light Digimons.",
    "Selección de Digimons BABY de luz.",
    "Pool de Digimons BABY do elemento luz."
  ],
  [
    "Digitama de Trevas",
    "Dark Digitama",
    "Digitama de oscuridad",
    "Digitama de Trevas"
  ],
  [
    "Pool de Digimons BABY do elemento trevas.",
    "Pool of BABY Dark Digimons.",
    "Selección de Digimons BABY de oscuridad.",
    "Pool de Digimons BABY do elemento trevas."
  ],
  [
    "Digitama de Trovão",
    "Thunder Digitama",
    "Digitama de trueno",
    "Digitama de Trovão"
  ],
  [
    "Pool de Digimons BABY do elemento trovão.",
    "Pool of BABY Thunder Digimons.",
    "Selección de Digimons BABY de trueno.",
    "Pool de Digimons BABY do elemento trovão."
  ],
  [
    "Digitama Neutro",
    "Neutral Digitama",
    "Digitama neutro",
    "Digitama Neutro"
  ],
  [
    "Pool de Digimons BABY do elemento neutro.",
    "Pool of BABY Neutral Digimons.",
    "Selección de Digimons BABY neutros.",
    "Pool de Digimons BABY do elemento neutro."
  ],
  [
    "Digitama de Gelo",
    "Ice Digitama",
    "Digitama de hielo",
    "Digitama de Gelo"
  ],
  [
    "Pool de Digimons BABY do elemento gelo.",
    "Pool of BABY Ice Digimons.",
    "Selección de Digimons BABY de hielo.",
    "Pool de Digimons BABY do elemento gelo."
  ],
  [
    "Digitama de Metal",
    "Steel Digitama",
    "Digitama de metal",
    "Digitama de Metal"
  ],
  [
    "Pool de Digimons BABY do elemento metal.",
    "Pool of BABY Steel Digimons.",
    "Selección de Digimons BABY de metal.",
    "Pool de Digimons BABY do elemento metal."
  ],
  [
    "Garra Berserker T1",
    "Berserker Claw T1",
    "Garra Berserker T1",
    "Garra Berserker T1"
  ],
  [
    "Garra Berserker T2",
    "Berserker Claw T2",
    "Garra Berserker T2",
    "Garra Berserker T2"
  ],
  [
    "Garra Berserker T3",
    "Berserker Claw T3",
    "Garra Berserker T3",
    "Garra Berserker T3"
  ],
  [
    "Garra Berserker T4",
    "Berserker Claw T4",
    "Garra Berserker T4",
    "Garra Berserker T4"
  ],
  [
    "Garra Berserker T5",
    "Berserker Claw T5",
    "Garra Berserker T5",
    "Garra Berserker T5"
  ],
  [
    "Garra Berserker T6",
    "Berserker Claw T6",
    "Garra Berserker T6",
    "Garra Berserker T6"
  ],
  [
    "Garra Berserker T7",
    "Berserker Claw T7",
    "Garra Berserker T7",
    "Garra Berserker T7"
  ],
  [
    "Garra Berserker T8",
    "Berserker Claw T8",
    "Garra Berserker T8",
    "Garra Berserker T8"
  ],
  [
    "Garra Berserker T9",
    "Berserker Claw T9",
    "Garra Berserker T9",
    "Garra Berserker T9"
  ],
  [
    "Garra Berserker T10",
    "Berserker Claw T10",
    "Garra Berserker T10",
    "Garra Berserker T10"
  ],
  [
    "Couraça Berserker T1",
    "Berserker Plate T1",
    "Coraza Berserker T1",
    "Couraça Berserker T1"
  ],
  [
    "Couraça Berserker T2",
    "Berserker Plate T2",
    "Coraza Berserker T2",
    "Couraça Berserker T2"
  ],
  [
    "Couraça Berserker T3",
    "Berserker Plate T3",
    "Coraza Berserker T3",
    "Couraça Berserker T3"
  ],
  [
    "Couraça Berserker T4",
    "Berserker Plate T4",
    "Coraza Berserker T4",
    "Couraça Berserker T4"
  ],
  [
    "Couraça Berserker T5",
    "Berserker Plate T5",
    "Coraza Berserker T5",
    "Couraça Berserker T5"
  ],
  [
    "Couraça Berserker T6",
    "Berserker Plate T6",
    "Coraza Berserker T6",
    "Couraça Berserker T6"
  ],
  [
    "Couraça Berserker T7",
    "Berserker Plate T7",
    "Coraza Berserker T7",
    "Couraça Berserker T7"
  ],
  [
    "Couraça Berserker T8",
    "Berserker Plate T8",
    "Coraza Berserker T8",
    "Couraça Berserker T8"
  ],
  [
    "Couraça Berserker T9",
    "Berserker Plate T9",
    "Coraza Berserker T9",
    "Couraça Berserker T9"
  ],
  [
    "Couraça Berserker T10",
    "Berserker Plate T10",
    "Coraza Berserker T10",
    "Couraça Berserker T10"
  ],
  [
    "Emblema Berserker T1",
    "Berserker Emblem T1",
    "Emblema Berserker T1",
    "Emblema Berserker T1"
  ],
  [
    "Emblema Berserker T2",
    "Berserker Emblem T2",
    "Emblema Berserker T2",
    "Emblema Berserker T2"
  ],
  [
    "Emblema Berserker T3",
    "Berserker Emblem T3",
    "Emblema Berserker T3",
    "Emblema Berserker T3"
  ],
  [
    "Emblema Berserker T4",
    "Berserker Emblem T4",
    "Emblema Berserker T4",
    "Emblema Berserker T4"
  ],
  [
    "Emblema Berserker T5",
    "Berserker Emblem T5",
    "Emblema Berserker T5",
    "Emblema Berserker T5"
  ],
  [
    "Emblema Berserker T6",
    "Berserker Emblem T6",
    "Emblema Berserker T6",
    "Emblema Berserker T6"
  ],
  [
    "Emblema Berserker T7",
    "Berserker Emblem T7",
    "Emblema Berserker T7",
    "Emblema Berserker T7"
  ],
  [
    "Emblema Berserker T8",
    "Berserker Emblem T8",
    "Emblema Berserker T8",
    "Emblema Berserker T8"
  ],
  [
    "Emblema Berserker T9",
    "Berserker Emblem T9",
    "Emblema Berserker T9",
    "Emblema Berserker T9"
  ],
  [
    "Emblema Berserker T10",
    "Berserker Emblem T10",
    "Emblema Berserker T10",
    "Emblema Berserker T10"
  ],
  [
    "Lança Guardiã T1",
    "Guardian Spear T1",
    "Lanza guardiana T1",
    "Lança Guardiã T1"
  ],
  [
    "Lança Guardiã T2",
    "Guardian Spear T2",
    "Lanza guardiana T2",
    "Lança Guardiã T2"
  ],
  [
    "Lança Guardiã T3",
    "Guardian Spear T3",
    "Lanza guardiana T3",
    "Lança Guardiã T3"
  ],
  [
    "Lança Guardiã T4",
    "Guardian Spear T4",
    "Lanza guardiana T4",
    "Lança Guardiã T4"
  ],
  [
    "Lança Guardiã T5",
    "Guardian Spear T5",
    "Lanza guardiana T5",
    "Lança Guardiã T5"
  ],
  [
    "Lança Guardiã T6",
    "Guardian Spear T6",
    "Lanza guardiana T6",
    "Lança Guardiã T6"
  ],
  [
    "Lança Guardiã T7",
    "Guardian Spear T7",
    "Lanza guardiana T7",
    "Lança Guardiã T7"
  ],
  [
    "Lança Guardiã T8",
    "Guardian Spear T8",
    "Lanza guardiana T8",
    "Lança Guardiã T8"
  ],
  [
    "Lança Guardiã T9",
    "Guardian Spear T9",
    "Lanza guardiana T9",
    "Lança Guardiã T9"
  ],
  [
    "Lança Guardiã T10",
    "Guardian Spear T10",
    "Lanza guardiana T10",
    "Lança Guardiã T10"
  ],
  [
    "Armadura Guardiã T1",
    "Guardian Armor T1",
    "Armadura guardiana T1",
    "Armadura Guardiã T1"
  ],
  [
    "Armadura Guardiã T2",
    "Guardian Armor T2",
    "Armadura guardiana T2",
    "Armadura Guardiã T2"
  ],
  [
    "Armadura Guardiã T3",
    "Guardian Armor T3",
    "Armadura guardiana T3",
    "Armadura Guardiã T3"
  ],
  [
    "Armadura Guardiã T4",
    "Guardian Armor T4",
    "Armadura guardiana T4",
    "Armadura Guardiã T4"
  ],
  [
    "Armadura Guardiã T5",
    "Guardian Armor T5",
    "Armadura guardiana T5",
    "Armadura Guardiã T5"
  ],
  [
    "Armadura Guardiã T6",
    "Guardian Armor T6",
    "Armadura guardiana T6",
    "Armadura Guardiã T6"
  ],
  [
    "Armadura Guardiã T7",
    "Guardian Armor T7",
    "Armadura guardiana T7",
    "Armadura Guardiã T7"
  ],
  [
    "Armadura Guardiã T8",
    "Guardian Armor T8",
    "Armadura guardiana T8",
    "Armadura Guardiã T8"
  ],
  [
    "Armadura Guardiã T9",
    "Guardian Armor T9",
    "Armadura guardiana T9",
    "Armadura Guardiã T9"
  ],
  [
    "Armadura Guardiã T10",
    "Guardian Armor T10",
    "Armadura guardiana T10",
    "Armadura Guardiã T10"
  ],
  [
    "Medalha Guardiã T1",
    "Guardian Medal T1",
    "Medalla guardiana T1",
    "Medalha Guardiã T1"
  ],
  [
    "Medalha Guardiã T2",
    "Guardian Medal T2",
    "Medalla guardiana T2",
    "Medalha Guardiã T2"
  ],
  [
    "Medalha Guardiã T3",
    "Guardian Medal T3",
    "Medalla guardiana T3",
    "Medalha Guardiã T3"
  ],
  [
    "Medalha Guardiã T4",
    "Guardian Medal T4",
    "Medalla guardiana T4",
    "Medalha Guardiã T4"
  ],
  [
    "Medalha Guardiã T5",
    "Guardian Medal T5",
    "Medalla guardiana T5",
    "Medalha Guardiã T5"
  ],
  [
    "Medalha Guardiã T6",
    "Guardian Medal T6",
    "Medalla guardiana T6",
    "Medalha Guardiã T6"
  ],
  [
    "Medalha Guardiã T7",
    "Guardian Medal T7",
    "Medalla guardiana T7",
    "Medalha Guardiã T7"
  ],
  [
    "Medalha Guardiã T8",
    "Guardian Medal T8",
    "Medalla guardiana T8",
    "Medalha Guardiã T8"
  ],
  [
    "Medalha Guardiã T9",
    "Guardian Medal T9",
    "Medalla guardiana T9",
    "Medalha Guardiã T9"
  ],
  [
    "Medalha Guardiã T10",
    "Guardian Medal T10",
    "Medalla guardiana T10",
    "Medalha Guardiã T10"
  ],
  [
    "Cetro da Vitalidade T1",
    "Vitality Scepter T1",
    "Cetro de vitalidad T1",
    "Cetro da Vitalidade T1"
  ],
  [
    "Cetro da Vitalidade T2",
    "Vitality Scepter T2",
    "Cetro de vitalidad T2",
    "Cetro da Vitalidade T2"
  ],
  [
    "Cetro da Vitalidade T3",
    "Vitality Scepter T3",
    "Cetro de vitalidad T3",
    "Cetro da Vitalidade T3"
  ],
  [
    "Cetro da Vitalidade T4",
    "Vitality Scepter T4",
    "Cetro de vitalidad T4",
    "Cetro da Vitalidade T4"
  ],
  [
    "Cetro da Vitalidade T5",
    "Vitality Scepter T5",
    "Cetro de vitalidad T5",
    "Cetro da Vitalidade T5"
  ],
  [
    "Cetro da Vitalidade T6",
    "Vitality Scepter T6",
    "Cetro de vitalidad T6",
    "Cetro da Vitalidade T6"
  ],
  [
    "Cetro da Vitalidade T7",
    "Vitality Scepter T7",
    "Cetro de vitalidad T7",
    "Cetro da Vitalidade T7"
  ],
  [
    "Cetro da Vitalidade T8",
    "Vitality Scepter T8",
    "Cetro de vitalidad T8",
    "Cetro da Vitalidade T8"
  ],
  [
    "Cetro da Vitalidade T9",
    "Vitality Scepter T9",
    "Cetro de vitalidad T9",
    "Cetro da Vitalidade T9"
  ],
  [
    "Cetro da Vitalidade T10",
    "Vitality Scepter T10",
    "Cetro de vitalidad T10",
    "Cetro da Vitalidade T10"
  ],
  [
    "Vestes da Vitalidade T1",
    "Vitality Robes T1",
    "Vestiduras de vitalidad T1",
    "Vestes da Vitalidade T1"
  ],
  [
    "Vestes da Vitalidade T2",
    "Vitality Robes T2",
    "Vestiduras de vitalidad T2",
    "Vestes da Vitalidade T2"
  ],
  [
    "Vestes da Vitalidade T3",
    "Vitality Robes T3",
    "Vestiduras de vitalidad T3",
    "Vestes da Vitalidade T3"
  ],
  [
    "Vestes da Vitalidade T4",
    "Vitality Robes T4",
    "Vestiduras de vitalidad T4",
    "Vestes da Vitalidade T4"
  ],
  [
    "Vestes da Vitalidade T5",
    "Vitality Robes T5",
    "Vestiduras de vitalidad T5",
    "Vestes da Vitalidade T5"
  ],
  [
    "Vestes da Vitalidade T6",
    "Vitality Robes T6",
    "Vestiduras de vitalidad T6",
    "Vestes da Vitalidade T6"
  ],
  [
    "Vestes da Vitalidade T7",
    "Vitality Robes T7",
    "Vestiduras de vitalidad T7",
    "Vestes da Vitalidade T7"
  ],
  [
    "Vestes da Vitalidade T8",
    "Vitality Robes T8",
    "Vestiduras de vitalidad T8",
    "Vestes da Vitalidade T8"
  ],
  [
    "Vestes da Vitalidade T9",
    "Vitality Robes T9",
    "Vestiduras de vitalidad T9",
    "Vestes da Vitalidade T9"
  ],
  [
    "Vestes da Vitalidade T10",
    "Vitality Robes T10",
    "Vestiduras de vitalidad T10",
    "Vestes da Vitalidade T10"
  ],
  [
    "Emblema da Vitalidade T1",
    "Vitality Emblem T1",
    "Emblema de vitalidad T1",
    "Emblema da Vitalidade T1"
  ],
  [
    "Emblema da Vitalidade T2",
    "Vitality Emblem T2",
    "Emblema de vitalidad T2",
    "Emblema da Vitalidade T2"
  ],
  [
    "Emblema da Vitalidade T3",
    "Vitality Emblem T3",
    "Emblema de vitalidad T3",
    "Emblema da Vitalidade T3"
  ],
  [
    "Emblema da Vitalidade T4",
    "Vitality Emblem T4",
    "Emblema de vitalidad T4",
    "Emblema da Vitalidade T4"
  ],
  [
    "Emblema da Vitalidade T5",
    "Vitality Emblem T5",
    "Emblema de vitalidad T5",
    "Emblema da Vitalidade T5"
  ],
  [
    "Emblema da Vitalidade T6",
    "Vitality Emblem T6",
    "Emblema de vitalidad T6",
    "Emblema da Vitalidade T6"
  ],
  [
    "Emblema da Vitalidade T7",
    "Vitality Emblem T7",
    "Emblema de vitalidad T7",
    "Emblema da Vitalidade T7"
  ],
  [
    "Emblema da Vitalidade T8",
    "Vitality Emblem T8",
    "Emblema de vitalidad T8",
    "Emblema da Vitalidade T8"
  ],
  [
    "Emblema da Vitalidade T9",
    "Vitality Emblem T9",
    "Emblema de vitalidad T9",
    "Emblema da Vitalidade T9"
  ],
  [
    "Emblema da Vitalidade T10",
    "Vitality Emblem T10",
    "Emblema de vitalidad T10",
    "Emblema da Vitalidade T10"
  ],
  [
    "Lâmina do Equilíbrio T1",
    "Balanced Blade T1",
    "Hoja del equilibrio T1",
    "Lâmina do Equilíbrio T1"
  ],
  [
    "Lâmina do Equilíbrio T2",
    "Balanced Blade T2",
    "Hoja del equilibrio T2",
    "Lâmina do Equilíbrio T2"
  ],
  [
    "Lâmina do Equilíbrio T3",
    "Balanced Blade T3",
    "Hoja del equilibrio T3",
    "Lâmina do Equilíbrio T3"
  ],
  [
    "Lâmina do Equilíbrio T4",
    "Balanced Blade T4",
    "Hoja del equilibrio T4",
    "Lâmina do Equilíbrio T4"
  ],
  [
    "Lâmina do Equilíbrio T5",
    "Balanced Blade T5",
    "Hoja del equilibrio T5",
    "Lâmina do Equilíbrio T5"
  ],
  [
    "Lâmina do Equilíbrio T6",
    "Balanced Blade T6",
    "Hoja del equilibrio T6",
    "Lâmina do Equilíbrio T6"
  ],
  [
    "Lâmina do Equilíbrio T7",
    "Balanced Blade T7",
    "Hoja del equilibrio T7",
    "Lâmina do Equilíbrio T7"
  ],
  [
    "Lâmina do Equilíbrio T8",
    "Balanced Blade T8",
    "Hoja del equilibrio T8",
    "Lâmina do Equilíbrio T8"
  ],
  [
    "Lâmina do Equilíbrio T9",
    "Balanced Blade T9",
    "Hoja del equilibrio T9",
    "Lâmina do Equilíbrio T9"
  ],
  [
    "Lâmina do Equilíbrio T10",
    "Balanced Blade T10",
    "Hoja del equilibrio T10",
    "Lâmina do Equilíbrio T10"
  ],
  [
    "Armadura do Equilíbrio T1",
    "Balanced Armor T1",
    "Armadura del equilibrio T1",
    "Armadura do Equilíbrio T1"
  ],
  [
    "Armadura do Equilíbrio T2",
    "Balanced Armor T2",
    "Armadura del equilibrio T2",
    "Armadura do Equilíbrio T2"
  ],
  [
    "Armadura do Equilíbrio T3",
    "Balanced Armor T3",
    "Armadura del equilibrio T3",
    "Armadura do Equilíbrio T3"
  ],
  [
    "Armadura do Equilíbrio T4",
    "Balanced Armor T4",
    "Armadura del equilibrio T4",
    "Armadura do Equilíbrio T4"
  ],
  [
    "Armadura do Equilíbrio T5",
    "Balanced Armor T5",
    "Armadura del equilibrio T5",
    "Armadura do Equilíbrio T5"
  ],
  [
    "Armadura do Equilíbrio T6",
    "Balanced Armor T6",
    "Armadura del equilibrio T6",
    "Armadura do Equilíbrio T6"
  ],
  [
    "Armadura do Equilíbrio T7",
    "Balanced Armor T7",
    "Armadura del equilibrio T7",
    "Armadura do Equilíbrio T7"
  ],
  [
    "Armadura do Equilíbrio T8",
    "Balanced Armor T8",
    "Armadura del equilibrio T8",
    "Armadura do Equilíbrio T8"
  ],
  [
    "Armadura do Equilíbrio T9",
    "Balanced Armor T9",
    "Armadura del equilibrio T9",
    "Armadura do Equilíbrio T9"
  ],
  [
    "Armadura do Equilíbrio T10",
    "Balanced Armor T10",
    "Armadura del equilibrio T10",
    "Armadura do Equilíbrio T10"
  ],
  [
    "Símbolo do Equilíbrio T1",
    "Balanced Symbol T1",
    "Símbolo del equilibrio T1",
    "Símbolo do Equilíbrio T1"
  ],
  [
    "Símbolo do Equilíbrio T2",
    "Balanced Symbol T2",
    "Símbolo del equilibrio T2",
    "Símbolo do Equilíbrio T2"
  ],
  [
    "Símbolo do Equilíbrio T3",
    "Balanced Symbol T3",
    "Símbolo del equilibrio T3",
    "Símbolo do Equilíbrio T3"
  ],
  [
    "Símbolo do Equilíbrio T4",
    "Balanced Symbol T4",
    "Símbolo del equilibrio T4",
    "Símbolo do Equilíbrio T4"
  ],
  [
    "Símbolo do Equilíbrio T5",
    "Balanced Symbol T5",
    "Símbolo del equilibrio T5",
    "Símbolo do Equilíbrio T5"
  ],
  [
    "Símbolo do Equilíbrio T6",
    "Balanced Symbol T6",
    "Símbolo del equilibrio T6",
    "Símbolo do Equilíbrio T6"
  ],
  [
    "Símbolo do Equilíbrio T7",
    "Balanced Symbol T7",
    "Símbolo del equilibrio T7",
    "Símbolo do Equilíbrio T7"
  ],
  [
    "Símbolo do Equilíbrio T8",
    "Balanced Symbol T8",
    "Símbolo del equilibrio T8",
    "Símbolo do Equilíbrio T8"
  ],
  [
    "Símbolo do Equilíbrio T9",
    "Balanced Symbol T9",
    "Símbolo del equilibrio T9",
    "Símbolo do Equilíbrio T9"
  ],
  [
    "Símbolo do Equilíbrio T10",
    "Balanced Symbol T10",
    "Símbolo del equilibrio T10",
    "Símbolo do Equilíbrio T10"
  ],
  [
    "Lâmina Overclock T1",
    "Overclock Blade T1",
    "Hoja Overclock T1",
    "Lâmina Overclock T1"
  ],
  [
    "Lâmina Overclock T2",
    "Overclock Blade T2",
    "Hoja Overclock T2",
    "Lâmina Overclock T2"
  ],
  [
    "Lâmina Overclock T3",
    "Overclock Blade T3",
    "Hoja Overclock T3",
    "Lâmina Overclock T3"
  ],
  [
    "Lâmina Overclock T4",
    "Overclock Blade T4",
    "Hoja Overclock T4",
    "Lâmina Overclock T4"
  ],
  [
    "Lâmina Overclock T5",
    "Overclock Blade T5",
    "Hoja Overclock T5",
    "Lâmina Overclock T5"
  ],
  [
    "Lâmina Overclock T6",
    "Overclock Blade T6",
    "Hoja Overclock T6",
    "Lâmina Overclock T6"
  ],
  [
    "Lâmina Overclock T7",
    "Overclock Blade T7",
    "Hoja Overclock T7",
    "Lâmina Overclock T7"
  ],
  [
    "Lâmina Overclock T8",
    "Overclock Blade T8",
    "Hoja Overclock T8",
    "Lâmina Overclock T8"
  ],
  [
    "Lâmina Overclock T9",
    "Overclock Blade T9",
    "Hoja Overclock T9",
    "Lâmina Overclock T9"
  ],
  [
    "Lâmina Overclock T10",
    "Overclock Blade T10",
    "Hoja Overclock T10",
    "Lâmina Overclock T10"
  ],
  [
    "Frame Overclock T1",
    "Overclock Frame T1",
    "Armazón Overclock T1",
    "Frame Overclock T1"
  ],
  [
    "Frame Overclock T2",
    "Overclock Frame T2",
    "Armazón Overclock T2",
    "Frame Overclock T2"
  ],
  [
    "Frame Overclock T3",
    "Overclock Frame T3",
    "Armazón Overclock T3",
    "Frame Overclock T3"
  ],
  [
    "Frame Overclock T4",
    "Overclock Frame T4",
    "Armazón Overclock T4",
    "Frame Overclock T4"
  ],
  [
    "Frame Overclock T5",
    "Overclock Frame T5",
    "Armazón Overclock T5",
    "Frame Overclock T5"
  ],
  [
    "Frame Overclock T6",
    "Overclock Frame T6",
    "Armazón Overclock T6",
    "Frame Overclock T6"
  ],
  [
    "Frame Overclock T7",
    "Overclock Frame T7",
    "Armazón Overclock T7",
    "Frame Overclock T7"
  ],
  [
    "Frame Overclock T8",
    "Overclock Frame T8",
    "Armazón Overclock T8",
    "Frame Overclock T8"
  ],
  [
    "Frame Overclock T9",
    "Overclock Frame T9",
    "Armazón Overclock T9",
    "Frame Overclock T9"
  ],
  [
    "Frame Overclock T10",
    "Overclock Frame T10",
    "Armazón Overclock T10",
    "Frame Overclock T10"
  ],
  [
    "Chip Overclock T1",
    "Overclock Chip T1",
    "Chip Overclock T1",
    "Chip Overclock T1"
  ],
  [
    "Chip Overclock T2",
    "Overclock Chip T2",
    "Chip Overclock T2",
    "Chip Overclock T2"
  ],
  [
    "Chip Overclock T3",
    "Overclock Chip T3",
    "Chip Overclock T3",
    "Chip Overclock T3"
  ],
  [
    "Chip Overclock T4",
    "Overclock Chip T4",
    "Chip Overclock T4",
    "Chip Overclock T4"
  ],
  [
    "Chip Overclock T5",
    "Overclock Chip T5",
    "Chip Overclock T5",
    "Chip Overclock T5"
  ],
  [
    "Chip Overclock T6",
    "Overclock Chip T6",
    "Chip Overclock T6",
    "Chip Overclock T6"
  ],
  [
    "Chip Overclock T7",
    "Overclock Chip T7",
    "Chip Overclock T7",
    "Chip Overclock T7"
  ],
  [
    "Chip Overclock T8",
    "Overclock Chip T8",
    "Chip Overclock T8",
    "Chip Overclock T8"
  ],
  [
    "Chip Overclock T9",
    "Overclock Chip T9",
    "Chip Overclock T9",
    "Chip Overclock T9"
  ],
  [
    "Chip Overclock T10",
    "Overclock Chip T10",
    "Chip Overclock T10",
    "Chip Overclock T10"
  ],
  [
    "Lança Firewall T1",
    "Firewall Spear T1",
    "Lanza Firewall T1",
    "Lança Firewall T1"
  ],
  [
    "Lança Firewall T2",
    "Firewall Spear T2",
    "Lanza Firewall T2",
    "Lança Firewall T2"
  ],
  [
    "Lança Firewall T3",
    "Firewall Spear T3",
    "Lanza Firewall T3",
    "Lança Firewall T3"
  ],
  [
    "Lança Firewall T4",
    "Firewall Spear T4",
    "Lanza Firewall T4",
    "Lança Firewall T4"
  ],
  [
    "Lança Firewall T5",
    "Firewall Spear T5",
    "Lanza Firewall T5",
    "Lança Firewall T5"
  ],
  [
    "Lança Firewall T6",
    "Firewall Spear T6",
    "Lanza Firewall T6",
    "Lança Firewall T6"
  ],
  [
    "Lança Firewall T7",
    "Firewall Spear T7",
    "Lanza Firewall T7",
    "Lança Firewall T7"
  ],
  [
    "Lança Firewall T8",
    "Firewall Spear T8",
    "Lanza Firewall T8",
    "Lança Firewall T8"
  ],
  [
    "Lança Firewall T9",
    "Firewall Spear T9",
    "Lanza Firewall T9",
    "Lança Firewall T9"
  ],
  [
    "Lança Firewall T10",
    "Firewall Spear T10",
    "Lanza Firewall T10",
    "Lança Firewall T10"
  ],
  [
    "Couraça Firewall T1",
    "Firewall Plate T1",
    "Coraza Firewall T1",
    "Couraça Firewall T1"
  ],
  [
    "Couraça Firewall T2",
    "Firewall Plate T2",
    "Coraza Firewall T2",
    "Couraça Firewall T2"
  ],
  [
    "Couraça Firewall T3",
    "Firewall Plate T3",
    "Coraza Firewall T3",
    "Couraça Firewall T3"
  ],
  [
    "Couraça Firewall T4",
    "Firewall Plate T4",
    "Coraza Firewall T4",
    "Couraça Firewall T4"
  ],
  [
    "Couraça Firewall T5",
    "Firewall Plate T5",
    "Coraza Firewall T5",
    "Couraça Firewall T5"
  ],
  [
    "Couraça Firewall T6",
    "Firewall Plate T6",
    "Coraza Firewall T6",
    "Couraça Firewall T6"
  ],
  [
    "Couraça Firewall T7",
    "Firewall Plate T7",
    "Coraza Firewall T7",
    "Couraça Firewall T7"
  ],
  [
    "Couraça Firewall T8",
    "Firewall Plate T8",
    "Coraza Firewall T8",
    "Couraça Firewall T8"
  ],
  [
    "Couraça Firewall T9",
    "Firewall Plate T9",
    "Coraza Firewall T9",
    "Couraça Firewall T9"
  ],
  [
    "Couraça Firewall T10",
    "Firewall Plate T10",
    "Coraza Firewall T10",
    "Couraça Firewall T10"
  ],
  [
    "Núcleo Firewall T1",
    "Firewall Core T1",
    "Núcleo Firewall T1",
    "Núcleo Firewall T1"
  ],
  [
    "Núcleo Firewall T2",
    "Firewall Core T2",
    "Núcleo Firewall T2",
    "Núcleo Firewall T2"
  ],
  [
    "Núcleo Firewall T3",
    "Firewall Core T3",
    "Núcleo Firewall T3",
    "Núcleo Firewall T3"
  ],
  [
    "Núcleo Firewall T4",
    "Firewall Core T4",
    "Núcleo Firewall T4",
    "Núcleo Firewall T4"
  ],
  [
    "Núcleo Firewall T5",
    "Firewall Core T5",
    "Núcleo Firewall T5",
    "Núcleo Firewall T5"
  ],
  [
    "Núcleo Firewall T6",
    "Firewall Core T6",
    "Núcleo Firewall T6",
    "Núcleo Firewall T6"
  ],
  [
    "Núcleo Firewall T7",
    "Firewall Core T7",
    "Núcleo Firewall T7",
    "Núcleo Firewall T7"
  ],
  [
    "Núcleo Firewall T8",
    "Firewall Core T8",
    "Núcleo Firewall T8",
    "Núcleo Firewall T8"
  ],
  [
    "Núcleo Firewall T9",
    "Firewall Core T9",
    "Núcleo Firewall T9",
    "Núcleo Firewall T9"
  ],
  [
    "Núcleo Firewall T10",
    "Firewall Core T10",
    "Núcleo Firewall T10",
    "Núcleo Firewall T10"
  ],
  [
    "Garra Data Breaker T1",
    "Data Breaker Claw T1",
    "Garra Data Breaker T1",
    "Garra Data Breaker T1"
  ],
  [
    "Garra Data Breaker T2",
    "Data Breaker Claw T2",
    "Garra Data Breaker T2",
    "Garra Data Breaker T2"
  ],
  [
    "Garra Data Breaker T3",
    "Data Breaker Claw T3",
    "Garra Data Breaker T3",
    "Garra Data Breaker T3"
  ],
  [
    "Garra Data Breaker T4",
    "Data Breaker Claw T4",
    "Garra Data Breaker T4",
    "Garra Data Breaker T4"
  ],
  [
    "Garra Data Breaker T5",
    "Data Breaker Claw T5",
    "Garra Data Breaker T5",
    "Garra Data Breaker T5"
  ],
  [
    "Garra Data Breaker T6",
    "Data Breaker Claw T6",
    "Garra Data Breaker T6",
    "Garra Data Breaker T6"
  ],
  [
    "Garra Data Breaker T7",
    "Data Breaker Claw T7",
    "Garra Data Breaker T7",
    "Garra Data Breaker T7"
  ],
  [
    "Garra Data Breaker T8",
    "Data Breaker Claw T8",
    "Garra Data Breaker T8",
    "Garra Data Breaker T8"
  ],
  [
    "Garra Data Breaker T9",
    "Data Breaker Claw T9",
    "Garra Data Breaker T9",
    "Garra Data Breaker T9"
  ],
  [
    "Garra Data Breaker T10",
    "Data Breaker Claw T10",
    "Garra Data Breaker T10",
    "Garra Data Breaker T10"
  ],
  [
    "Couraça Data Breaker T1",
    "Data Breaker Plate T1",
    "Coraza Data Breaker T1",
    "Couraça Data Breaker T1"
  ],
  [
    "Couraça Data Breaker T2",
    "Data Breaker Plate T2",
    "Coraza Data Breaker T2",
    "Couraça Data Breaker T2"
  ],
  [
    "Couraça Data Breaker T3",
    "Data Breaker Plate T3",
    "Coraza Data Breaker T3",
    "Couraça Data Breaker T3"
  ],
  [
    "Couraça Data Breaker T4",
    "Data Breaker Plate T4",
    "Coraza Data Breaker T4",
    "Couraça Data Breaker T4"
  ],
  [
    "Couraça Data Breaker T5",
    "Data Breaker Plate T5",
    "Coraza Data Breaker T5",
    "Couraça Data Breaker T5"
  ],
  [
    "Couraça Data Breaker T6",
    "Data Breaker Plate T6",
    "Coraza Data Breaker T6",
    "Couraça Data Breaker T6"
  ],
  [
    "Couraça Data Breaker T7",
    "Data Breaker Plate T7",
    "Coraza Data Breaker T7",
    "Couraça Data Breaker T7"
  ],
  [
    "Couraça Data Breaker T8",
    "Data Breaker Plate T8",
    "Coraza Data Breaker T8",
    "Couraça Data Breaker T8"
  ],
  [
    "Couraça Data Breaker T9",
    "Data Breaker Plate T9",
    "Coraza Data Breaker T9",
    "Couraça Data Breaker T9"
  ],
  [
    "Couraça Data Breaker T10",
    "Data Breaker Plate T10",
    "Coraza Data Breaker T10",
    "Couraça Data Breaker T10"
  ],
  [
    "Fragmento Data Breaker T1",
    "Data Breaker Fragment T1",
    "Fragmento Data Breaker T1",
    "Fragmento Data Breaker T1"
  ],
  [
    "Fragmento Data Breaker T2",
    "Data Breaker Fragment T2",
    "Fragmento Data Breaker T2",
    "Fragmento Data Breaker T2"
  ],
  [
    "Fragmento Data Breaker T3",
    "Data Breaker Fragment T3",
    "Fragmento Data Breaker T3",
    "Fragmento Data Breaker T3"
  ],
  [
    "Fragmento Data Breaker T4",
    "Data Breaker Fragment T4",
    "Fragmento Data Breaker T4",
    "Fragmento Data Breaker T4"
  ],
  [
    "Fragmento Data Breaker T5",
    "Data Breaker Fragment T5",
    "Fragmento Data Breaker T5",
    "Fragmento Data Breaker T5"
  ],
  [
    "Fragmento Data Breaker T6",
    "Data Breaker Fragment T6",
    "Fragmento Data Breaker T6",
    "Fragmento Data Breaker T6"
  ],
  [
    "Fragmento Data Breaker T7",
    "Data Breaker Fragment T7",
    "Fragmento Data Breaker T7",
    "Fragmento Data Breaker T7"
  ],
  [
    "Fragmento Data Breaker T8",
    "Data Breaker Fragment T8",
    "Fragmento Data Breaker T8",
    "Fragmento Data Breaker T8"
  ],
  [
    "Fragmento Data Breaker T9",
    "Data Breaker Fragment T9",
    "Fragmento Data Breaker T9",
    "Fragmento Data Breaker T9"
  ],
  [
    "Fragmento Data Breaker T10",
    "Data Breaker Fragment T10",
    "Fragmento Data Breaker T10",
    "Fragmento Data Breaker T10"
  ],
  [
    "Martelo Kernel T1",
    "Kernel Hammer T1",
    "Martillo Kernel T1",
    "Martelo Kernel T1"
  ],
  [
    "Martelo Kernel T2",
    "Kernel Hammer T2",
    "Martillo Kernel T2",
    "Martelo Kernel T2"
  ],
  [
    "Martelo Kernel T3",
    "Kernel Hammer T3",
    "Martillo Kernel T3",
    "Martelo Kernel T3"
  ],
  [
    "Martelo Kernel T4",
    "Kernel Hammer T4",
    "Martillo Kernel T4",
    "Martelo Kernel T4"
  ],
  [
    "Martelo Kernel T5",
    "Kernel Hammer T5",
    "Martillo Kernel T5",
    "Martelo Kernel T5"
  ],
  [
    "Martelo Kernel T6",
    "Kernel Hammer T6",
    "Martillo Kernel T6",
    "Martelo Kernel T6"
  ],
  [
    "Martelo Kernel T7",
    "Kernel Hammer T7",
    "Martillo Kernel T7",
    "Martelo Kernel T7"
  ],
  [
    "Martelo Kernel T8",
    "Kernel Hammer T8",
    "Martillo Kernel T8",
    "Martelo Kernel T8"
  ],
  [
    "Martelo Kernel T9",
    "Kernel Hammer T9",
    "Martillo Kernel T9",
    "Martelo Kernel T9"
  ],
  [
    "Martelo Kernel T10",
    "Kernel Hammer T10",
    "Martillo Kernel T10",
    "Martelo Kernel T10"
  ],
  [
    "Kernel Shell T1",
    "Kernel Shell T1",
    "Coraza Kernel T1",
    "Kernel Shell T1"
  ],
  [
    "Kernel Shell T2",
    "Kernel Shell T2",
    "Coraza Kernel T2",
    "Kernel Shell T2"
  ],
  [
    "Kernel Shell T3",
    "Kernel Shell T3",
    "Coraza Kernel T3",
    "Kernel Shell T3"
  ],
  [
    "Kernel Shell T4",
    "Kernel Shell T4",
    "Coraza Kernel T4",
    "Kernel Shell T4"
  ],
  [
    "Kernel Shell T5",
    "Kernel Shell T5",
    "Coraza Kernel T5",
    "Kernel Shell T5"
  ],
  [
    "Kernel Shell T6",
    "Kernel Shell T6",
    "Coraza Kernel T6",
    "Kernel Shell T6"
  ],
  [
    "Kernel Shell T7",
    "Kernel Shell T7",
    "Coraza Kernel T7",
    "Kernel Shell T7"
  ],
  [
    "Kernel Shell T8",
    "Kernel Shell T8",
    "Coraza Kernel T8",
    "Kernel Shell T8"
  ],
  [
    "Kernel Shell T9",
    "Kernel Shell T9",
    "Coraza Kernel T9",
    "Kernel Shell T9"
  ],
  [
    "Kernel Shell T10",
    "Kernel Shell T10",
    "Coraza Kernel T10",
    "Kernel Shell T10"
  ],
  [
    "Kernel Core T1",
    "Kernel Core T1",
    "Núcleo Kernel T1",
    "Kernel Core T1"
  ],
  [
    "Kernel Core T2",
    "Kernel Core T2",
    "Núcleo Kernel T2",
    "Kernel Core T2"
  ],
  [
    "Kernel Core T3",
    "Kernel Core T3",
    "Núcleo Kernel T3",
    "Kernel Core T3"
  ],
  [
    "Kernel Core T4",
    "Kernel Core T4",
    "Núcleo Kernel T4",
    "Kernel Core T4"
  ],
  [
    "Kernel Core T5",
    "Kernel Core T5",
    "Núcleo Kernel T5",
    "Kernel Core T5"
  ],
  [
    "Kernel Core T6",
    "Kernel Core T6",
    "Núcleo Kernel T6",
    "Kernel Core T6"
  ],
  [
    "Kernel Core T7",
    "Kernel Core T7",
    "Núcleo Kernel T7",
    "Kernel Core T7"
  ],
  [
    "Kernel Core T8",
    "Kernel Core T8",
    "Núcleo Kernel T8",
    "Kernel Core T8"
  ],
  [
    "Kernel Core T9",
    "Kernel Core T9",
    "Núcleo Kernel T9",
    "Kernel Core T9"
  ],
  [
    "Kernel Core T10",
    "Kernel Core T10",
    "Núcleo Kernel T10",
    "Kernel Core T10"
  ],
  [
    "Lâmina do Overlord T1",
    "Overlord Blade T1",
    "Hoja del Overlord T1",
    "Lâmina do Overlord T1"
  ],
  [
    "Lâmina do Overlord T2",
    "Overlord Blade T2",
    "Hoja del Overlord T2",
    "Lâmina do Overlord T2"
  ],
  [
    "Lâmina do Overlord T3",
    "Overlord Blade T3",
    "Hoja del Overlord T3",
    "Lâmina do Overlord T3"
  ],
  [
    "Lâmina do Overlord T4",
    "Overlord Blade T4",
    "Hoja del Overlord T4",
    "Lâmina do Overlord T4"
  ],
  [
    "Lâmina do Overlord T5",
    "Overlord Blade T5",
    "Hoja del Overlord T5",
    "Lâmina do Overlord T5"
  ],
  [
    "Lâmina do Overlord T6",
    "Overlord Blade T6",
    "Hoja del Overlord T6",
    "Lâmina do Overlord T6"
  ],
  [
    "Lâmina do Overlord T7",
    "Overlord Blade T7",
    "Hoja del Overlord T7",
    "Lâmina do Overlord T7"
  ],
  [
    "Lâmina do Overlord T8",
    "Overlord Blade T8",
    "Hoja del Overlord T8",
    "Lâmina do Overlord T8"
  ],
  [
    "Lâmina do Overlord T9",
    "Overlord Blade T9",
    "Hoja del Overlord T9",
    "Lâmina do Overlord T9"
  ],
  [
    "Lâmina do Overlord T10",
    "Overlord Blade T10",
    "Hoja del Overlord T10",
    "Lâmina do Overlord T10"
  ],
  [
    "Couraça do Overlord T1",
    "Overlord Plate T1",
    "Coraza del Overlord T1",
    "Couraça do Overlord T1"
  ],
  [
    "Couraça do Overlord T2",
    "Overlord Plate T2",
    "Coraza del Overlord T2",
    "Couraça do Overlord T2"
  ],
  [
    "Couraça do Overlord T3",
    "Overlord Plate T3",
    "Coraza del Overlord T3",
    "Couraça do Overlord T3"
  ],
  [
    "Couraça do Overlord T4",
    "Overlord Plate T4",
    "Coraza del Overlord T4",
    "Couraça do Overlord T4"
  ],
  [
    "Couraça do Overlord T5",
    "Overlord Plate T5",
    "Coraza del Overlord T5",
    "Couraça do Overlord T5"
  ],
  [
    "Couraça do Overlord T6",
    "Overlord Plate T6",
    "Coraza del Overlord T6",
    "Couraça do Overlord T6"
  ],
  [
    "Couraça do Overlord T7",
    "Overlord Plate T7",
    "Coraza del Overlord T7",
    "Couraça do Overlord T7"
  ],
  [
    "Couraça do Overlord T8",
    "Overlord Plate T8",
    "Coraza del Overlord T8",
    "Couraça do Overlord T8"
  ],
  [
    "Couraça do Overlord T9",
    "Overlord Plate T9",
    "Coraza del Overlord T9",
    "Couraça do Overlord T9"
  ],
  [
    "Couraça do Overlord T10",
    "Overlord Plate T10",
    "Coraza del Overlord T10",
    "Couraça do Overlord T10"
  ],
  [
    "Coroa do Overlord T1",
    "Overlord Crown T1",
    "Corona del Overlord T1",
    "Coroa do Overlord T1"
  ],
  [
    "Coroa do Overlord T2",
    "Overlord Crown T2",
    "Corona del Overlord T2",
    "Coroa do Overlord T2"
  ],
  [
    "Coroa do Overlord T3",
    "Overlord Crown T3",
    "Corona del Overlord T3",
    "Coroa do Overlord T3"
  ],
  [
    "Coroa do Overlord T4",
    "Overlord Crown T4",
    "Corona del Overlord T4",
    "Coroa do Overlord T4"
  ],
  [
    "Coroa do Overlord T5",
    "Overlord Crown T5",
    "Corona del Overlord T5",
    "Coroa do Overlord T5"
  ],
  [
    "Coroa do Overlord T6",
    "Overlord Crown T6",
    "Corona del Overlord T6",
    "Coroa do Overlord T6"
  ],
  [
    "Coroa do Overlord T7",
    "Overlord Crown T7",
    "Corona del Overlord T7",
    "Coroa do Overlord T7"
  ],
  [
    "Coroa do Overlord T8",
    "Overlord Crown T8",
    "Corona del Overlord T8",
    "Coroa do Overlord T8"
  ],
  [
    "Coroa do Overlord T9",
    "Overlord Crown T9",
    "Corona del Overlord T9",
    "Coroa do Overlord T9"
  ],
  [
    "Coroa do Overlord T10",
    "Overlord Crown T10",
    "Corona del Overlord T10",
    "Coroa do Overlord T10"
  ],
  [
    "Linha Agumon 1",
    "Agumon 1 Line",
    "Línea Agumon 1",
    "Linha Agumon 1"
  ],
  [
    "Linha evolutiva inicial focada em fogo e dragão.",
    "Starter evolution line focused on fire and dragons.",
    "Línea inicial centrada en fuego y dragones.",
    "Linha evolutiva inicial focada em fogo e dragão."
  ],
  [
    "Linha Gabumon 1",
    "Gabumon 1 Line",
    "Línea Gabumon 1",
    "Linha Gabumon 1"
  ],
  [
    "Linha evolutiva inicial focada em fera e gelo.",
    "Starter evolution line focused on beasts and ice.",
    "Línea inicial centrada en bestias y hielo.",
    "Linha evolutiva inicial focada em fera e gelo."
  ],
  [
    "Linha Gomamon 1",
    "Gomamon 1 Line",
    "Línea Gomamon 1",
    "Linha Gomamon 1"
  ],
  [
    "Linha evolutiva inicial focada em água.",
    "Starter evolution line focused on water.",
    "Línea inicial centrada en agua.",
    "Linha evolutiva inicial focada em água."
  ],
  [
    "Linha Patamon 1",
    "Patamon 1 Line",
    "Línea Patamon 1",
    "Linha Patamon 1"
  ],
  [
    "Linha evolutiva inicial focada em luz.",
    "Starter evolution line focused on light.",
    "Línea inicial centrada en luz.",
    "Linha evolutiva inicial focada em luz."
  ],
  [
    "Linha Tentomon 1",
    "Tentomon 1 Line",
    "Línea Tentomon 1",
    "Linha Tentomon 1"
  ],
  [
    "Linha evolutiva inicial focada em inseto e natureza.",
    "Starter evolution line focused on insects and nature.",
    "Línea inicial centrada en insectos y naturaleza.",
    "Linha evolutiva inicial focada em inseto e natureza."
  ],
  [
    "Linha Biyomon 1",
    "Biyomon 1 Line",
    "Línea Biyomon 1",
    "Linha Biyomon 1"
  ],
  [
    "Linha evolutiva inicial focada em vento e ave.",
    "Starter evolution line focused on wind and birds.",
    "Línea inicial centrada en viento y aves.",
    "Linha evolutiva inicial focada em vento e ave."
  ],
  [
    "Linha Guilmon",
    "Guilmon Line",
    "Línea Guilmon",
    "Linha Guilmon"
  ],
  [
    "Linha evolutiva de fogo e dragão que culmina em Dukemon.",
    "Fire and dragon evolution line ending in Dukemon.",
    "Línea de fuego y dragón que culmina en Dukemon.",
    "Linha evolutiva de fogo e dragão que culmina em Dukemon."
  ],
  [
    "Linha DORUmon",
    "DORUmon Line",
    "Línea DORUmon",
    "Linha DORUmon"
  ],
  [
    "Linha evolutiva de fera dracônica e protótipo X que culmina em DORUgoramon.",
    "Draconic beast and X-prototype line ending in DORUgoramon.",
    "Línea de bestia dracónica y prototipo X que culmina en DORUgoramon.",
    "Linha evolutiva de fera dracônica e protótipo X que culmina em DORUgoramon."
  ],
  [
    "Linha Diablomon",
    "Diablomon Line",
    "Línea Diablomon",
    "Linha Diablomon"
  ],
  [
    "Linha evolutiva sombria de malware e invasão digital.",
    "Dark evolution line of malware and digital invasion.",
    "Línea oscura de malware e invasión digital.",
    "Linha evolutiva sombria de malware e invasão digital."
  ],
  [
    "Linha Gran Kuwagamon",
    "Gran Kuwagamon Line",
    "Línea Gran Kuwagamon",
    "Linha Gran Kuwagamon"
  ],
  [
    "Linha evolutiva de inseto e floresta com foco em dano contínuo.",
    "Insect and forest evolution line focused on sustained damage.",
    "Línea de insectos y bosque centrada en daño continuo.",
    "Linha evolutiva de inseto e floresta com foco em dano contínuo."
  ],
  [
    "Linha Saint Galgomon",
    "Saint Galgomon Line",
    "Línea Saint Galgomon",
    "Linha Saint Galgomon"
  ],
  [
    "Linha evolutiva de fera de longo alcance que culmina em uma máquina pesada.",
    "Ranged beast evolution line ending in a heavy machine.",
    "Línea de bestia de largo alcance que culmina en una máquina pesada.",
    "Linha evolutiva de fera de longo alcance que culmina em uma máquina pesada."
  ],
  [
    "Linha Cherubimon (Virtue)",
    "Cherubimon (Virtue) Line",
    "Línea Cherubimon (Virtue)",
    "Linha Cherubimon (Virtue)"
  ],
  [
    "Linha evolutiva de coelho marcial e entidade angelical.",
    "Evolution line of martial rabbits and angelic beings.",
    "Línea de conejos marciales y seres angelicales.",
    "Linha evolutiva de coelho marcial e entidade angelical."
  ],
  [
    "Linha Kazuchimon",
    "Kazuchimon Line",
    "Línea Kazuchimon",
    "Linha Kazuchimon"
  ],
  [
    "Linha evolutiva elétrica focada em velocidade, combos e iniciativa.",
    "Electric evolution line focused on speed, combos and initiative.",
    "Línea eléctrica centrada en velocidad, combos e iniciativa.",
    "Linha evolutiva elétrica focada em velocidade, combos e iniciativa."
  ],
  [
    "Linha Imperialdramon",
    "Imperialdramon Line",
    "Línea Imperialdramon",
    "Linha Imperialdramon"
  ],
  [
    "Linha evolutiva de dragão blindado com progressão de fusão.",
    "Armored dragon evolution line with fusion progression.",
    "Línea de dragón blindado con progresión de fusión.",
    "Linha evolutiva de dragão blindado com progressão de fusão."
  ],
  [
    "Linha Hexeblaumon",
    "Hexeblaumon Line",
    "Línea Hexeblaumon",
    "Linha Hexeblaumon"
  ],
  [
    "Linha evolutiva de gelo, controle e defesa elevada.",
    "Ice evolution line focused on control and high defense.",
    "Línea de hielo centrada en control y alta defensa.",
    "Linha evolutiva de gelo, controle e defesa elevada."
  ],
  [
    "Linha Ouryumon",
    "Ouryumon Line",
    "Línea Ouryumon",
    "Linha Ouryumon"
  ],
  [
    "Linha evolutiva de lâmina e dragão celestial.",
    "Blade and celestial dragon evolution line.",
    "Línea de espada y dragón celestial.",
    "Linha evolutiva de lâmina e dragão celestial."
  ],
  [
    "Linha Algomon",
    "Algomon Line",
    "Línea Algomon",
    "Linha Algomon"
  ],
  [
    "Linha evolutiva de mutação algorítmica e controle de dados.",
    "Algorithmic mutation and data control evolution line.",
    "Línea de mutación algorítmica y control de datos.",
    "Linha evolutiva de mutação algorítmica e controle de dados."
  ],
  [
    "Linha Bombmon",
    "Bombmon Line",
    "Línea Bombmon",
    "Linha Bombmon"
  ],
  [
    "Linha evolutiva militar de explosão, armadura e combate pesado.",
    "Military evolution line of explosions, armor and heavy combat.",
    "Línea militar de explosiones, armadura y combate pesado.",
    "Linha evolutiva militar de explosão, armadura e combate pesado."
  ],
  [
    "Linha Bommon",
    "Bommon Line",
    "Línea Bommon",
    "Linha Bommon"
  ],
  [
    "Linha evolutiva de demônio ígneo e poder das trevas.",
    "Evolution line of fiery demons and dark power.",
    "Línea de demonios ígneos y poder oscuro.",
    "Linha evolutiva de demônio ígneo e poder das trevas."
  ],
  [
    "Linha Bubbmon",
    "Bubbmon Line",
    "Línea Bubbmon",
    "Linha Bubbmon"
  ],
  [
    "Linha evolutiva aquática de anfíbio a entidade marinha.",
    "Aquatic evolution line from amphibian to marine being.",
    "Línea acuática de anfibio a entidad marina.",
    "Linha evolutiva aquática de anfíbio a entidade marinha."
  ],
  [
    "Linha Chibickmon",
    "Chibickmon Line",
    "Línea Chibickmon",
    "Linha Chibickmon"
  ],
  [
    "Linha evolutiva de pequenos guerreiros e fusão Xros.",
    "Evolution line of small warriors and Xros fusion.",
    "Línea de pequeños guerreros y fusión Xros.",
    "Linha evolutiva de pequenos guerreiros e fusão Xros."
  ],
  [
    "Linha Choromon",
    "Choromon Line",
    "Línea Choromon",
    "Linha Choromon"
  ],
  [
    "Linha evolutiva de malware elétrico e máquinas sombrias.",
    "Evolution line of electric malware and dark machines.",
    "Línea de malware eléctrico y máquinas oscuras.",
    "Linha evolutiva de malware elétrico e máquinas sombrias."
  ],
  [
    "Linha Cotsucomon",
    "Cotsucomon Line",
    "Línea Cotsucomon",
    "Linha Cotsucomon"
  ],
  [
    "Linha evolutiva de armas vivas e cavaleiros de metal.",
    "Evolution line of living weapons and metal knights.",
    "Línea de armas vivas y caballeros de metal.",
    "Linha evolutiva de armas vivas e cavaleiros de metal."
  ],
  [
    "Linha Curimon",
    "Curimon Line",
    "Línea Curimon",
    "Linha Curimon"
  ],
  [
    "Linha evolutiva de primata brincalhão a senhor do entretenimento.",
    "Evolution line from playful primate to lord of entertainment.",
    "Línea de primate juguetón a señor del entretenimiento.",
    "Linha evolutiva de primata brincalhão a senhor do entretenimento."
  ],
  [
    "Linha Dokimon",
    "Dokimon Line",
    "Línea Dokimon",
    "Linha Dokimon"
  ],
  [
    "Linha evolutiva de inseto mecânico e androide de combate.",
    "Evolution line of mechanical insects and combat androids.",
    "Línea de insectos mecánicos y androides de combate.",
    "Linha evolutiva de inseto mecânico e androide de combate."
  ],
  [
    "Linha Fufumon",
    "Fufumon Line",
    "Línea Fufumon",
    "Linha Fufumon"
  ],
  [
    "Linha evolutiva de dragão luminoso e cavaleiro dracônico.",
    "Evolution line of luminous dragons and draconic knights.",
    "Línea de dragones luminosos y caballeros dracónicos.",
    "Linha evolutiva de dragão luminoso e cavaleiro dracônico."
  ],
  [
    "Linha Fukamon",
    "Fukamon Line",
    "Línea Fukamon",
    "Linha Fukamon"
  ],
  [
    "Linha evolutiva de réptil aquático e dragão marinho.",
    "Evolution line of aquatic reptiles and sea dragons.",
    "Línea de reptiles acuáticos y dragones marinos.",
    "Linha evolutiva de réptil aquático e dragão marinho."
  ],
  [
    "Linha Fusamon",
    "Fusamon Line",
    "Línea Fusamon",
    "Linha Fusamon"
  ],
  [
    "Linha evolutiva de fera alada e demônio felino.",
    "Evolution line of winged beasts and feline demons.",
    "Línea de bestias aladas y demonios felinos.",
    "Linha evolutiva de fera alada e demônio felino."
  ],
  [
    "Linha Keemon",
    "Keemon Line",
    "Línea Keemon",
    "Linha Keemon"
  ],
  [
    "Linha evolutiva de lobo demoníaco e força destrutiva.",
    "Evolution line of demonic wolves and destructive force.",
    "Línea de lobos demoníacos y fuerza destructiva.",
    "Linha evolutiva de lobo demoníaco e força destrutiva."
  ],
  [
    "Linha Kekomon",
    "Kekomon Line",
    "Línea Kekomon",
    "Linha Kekomon"
  ],
  [
    "Linha evolutiva aquática e felina de combate.",
    "Aquatic and feline combat evolution line.",
    "Línea acuática y felina de combate.",
    "Linha evolutiva aquática e felina de combate."
  ],
  [
    "Linha Ketomon",
    "Ketomon Line",
    "Línea Ketomon",
    "Linha Ketomon"
  ],
  [
    "Linha evolutiva de urso, fera e leão marcial.",
    "Evolution line of bears, beasts and martial lions.",
    "Línea de osos, bestias y leones marciales.",
    "Linha evolutiva de urso, fera e leão marcial."
  ],
  [
    "Linha Mokumon",
    "Mokumon Line",
    "Línea Mokumon",
    "Linha Mokumon"
  ],
  [
    "Linha evolutiva solar de fera flamejante.",
    "Solar evolution line of flaming beasts.",
    "Línea solar de bestias llameantes.",
    "Linha evolutiva solar de fera flamejante."
  ],
  [
    "Linha Nyokimon",
    "Nyokimon Line",
    "Línea Nyokimon",
    "Linha Nyokimon"
  ],
  [
    "Linha evolutiva vegetal de broto a rosa guerreira.",
    "Plant evolution line from sprout to warrior rose.",
    "Línea vegetal de brote a rosa guerrera.",
    "Linha evolutiva vegetal de broto a rosa guerreira."
  ],
  [
    "Linha Pafumon",
    "Pafumon Line",
    "Línea Pafumon",
    "Linha Pafumon"
  ],
  [
    "Linha evolutiva de fera veloz e combate aéreo.",
    "Evolution line of swift beasts and aerial combat.",
    "Línea de bestias veloces y combate aéreo.",
    "Linha evolutiva de fera veloz e combate aéreo."
  ],
  [
    "Linha Paomon",
    "Paomon Line",
    "Línea Paomon",
    "Linha Paomon"
  ],
  [
    "Linha evolutiva canídea de guarda e submundo.",
    "Canine evolution line of guardians and the underworld.",
    "Línea canina de guardianes y submundo.",
    "Linha evolutiva canídea de guarda e submundo."
  ],
  [
    "Linha Peti Meramon",
    "Peti Meramon Line",
    "Línea Peti Meramon",
    "Linha Peti Meramon"
  ],
  [
    "Linha evolutiva de chama, fogo espectral e energia elétrica.",
    "Evolution line of flame, spectral fire and electricity.",
    "Línea de llama, fuego espectral y electricidad.",
    "Linha evolutiva de chama, fogo espectral e energia elétrica."
  ],
  [
    "Linha Petitmon",
    "Petitmon Line",
    "Línea Petitmon",
    "Linha Petitmon"
  ],
  [
    "Linha evolutiva de dragão sagrado e cavaleiro santo.",
    "Evolution line of sacred dragons and holy knights.",
    "Línea de dragones sagrados y caballeros santos.",
    "Linha evolutiva de dragão sagrado e cavaleiro santo."
  ],
  [
    "Linha Pipimon",
    "Pipimon Line",
    "Línea Pipimon",
    "Linha Pipimon"
  ],
  [
    "Linha evolutiva lunar de fera e magia astral.",
    "Lunar evolution line of beasts and astral magic.",
    "Línea lunar de bestias y magia astral.",
    "Linha evolutiva lunar de fera e magia astral."
  ],
  [
    "Linha Pitchmon",
    "Pitchmon Line",
    "Línea Pitchmon",
    "Linha Pitchmon"
  ],
  [
    "Linha evolutiva de crustáceo, pirata e monstro marinho.",
    "Evolution line of crustaceans, pirates and sea monsters.",
    "Línea de crustáceos, piratas y monstruos marinos.",
    "Linha evolutiva de crustáceo, pirata e monstro marinho."
  ],
  [
    "Linha Popomon",
    "Popomon Line",
    "Línea Popomon",
    "Linha Popomon"
  ],
  [
    "Linha evolutiva de fera vegetal a leão mecânico pesado.",
    "Evolution line from plant beast to heavy mechanical lion.",
    "Línea de bestia vegetal a león mecánico pesado.",
    "Linha evolutiva de fera vegetal a leão mecânico pesado."
  ],
  [
    "Linha Pupumon",
    "Pupumon Line",
    "Línea Pupumon",
    "Linha Pupumon"
  ],
  [
    "Linha evolutiva de abelha e artilharia aérea.",
    "Evolution line of bees and aerial artillery.",
    "Línea de abejas y artillería aérea.",
    "Linha evolutiva de abelha e artilharia aérea."
  ],
  [
    "Linha Pururumon",
    "Pururumon Line",
    "Línea Pururumon",
    "Linha Pururumon"
  ],
  [
    "Linha evolutiva de ave sagrada e guerreira celestial.",
    "Evolution line of sacred birds and celestial warriors.",
    "Línea de aves sagradas y guerreras celestiales.",
    "Linha evolutiva de ave sagrada e guerreira celestial."
  ],
  [
    "Linha Puttimon",
    "Puttimon Line",
    "Línea Puttimon",
    "Linha Puttimon"
  ],
  [
    "Linha evolutiva angelical de luz e proteção.",
    "Angelic evolution line of light and protection.",
    "Línea angelical de luz y protección.",
    "Linha evolutiva angelical de luz e proteção."
  ],
  [
    "Linha Puwamon",
    "Puwamon Line",
    "Línea Puwamon",
    "Linha Puwamon"
  ],
  [
    "Linha evolutiva de ave pré-histórica e grifo.",
    "Evolution line of prehistoric birds and griffins.",
    "Línea de aves prehistóricas y grifos.",
    "Linha evolutiva de ave pré-histórica e grifo."
  ],
  [
    "Linha Puyomon",
    "Puyomon Line",
    "Línea Puyomon",
    "Linha Puyomon"
  ],
  [
    "Linha evolutiva aquática de energia elétrica e mar profundo.",
    "Aquatic evolution line of electricity and deep seas.",
    "Línea acuática de electricidad y mar profundo.",
    "Linha evolutiva aquática de energia elétrica e mar profundo."
  ],
  [
    "Linha Pyonmon",
    "Pyonmon Line",
    "Línea Pyonmon",
    "Linha Pyonmon"
  ],
  [
    "Linha evolutiva de fera espiritual e coelho de combate.",
    "Evolution line of spiritual beasts and combat rabbits.",
    "Línea de bestias espirituales y conejos de combate.",
    "Linha evolutiva de fera espiritual e coelho de combate."
  ],
  [
    "Linha Relemon",
    "Relemon Line",
    "Línea Relemon",
    "Linha Relemon"
  ],
  [
    "Linha evolutiva mística de raposa e sacerdotisa.",
    "Mystical evolution line of foxes and priestesses.",
    "Línea mística de zorros y sacerdotisas.",
    "Linha evolutiva mística de raposa e sacerdotisa."
  ],
  [
    "Linha Sunamon",
    "Sunamon Line",
    "Línea Sunamon",
    "Linha Sunamon"
  ],
  [
    "Linha evolutiva terrestre de escavador a guardião ancestral.",
    "Earth evolution line from digger to ancestral guardian.",
    "Línea terrestre de excavador a guardián ancestral.",
    "Linha evolutiva terrestre de escavador a guardião ancestral."
  ],
  [
    "Linha Tomorimon",
    "Tomorimon Line",
    "Línea Tomorimon",
    "Linha Tomorimon"
  ],
  [
    "Linha evolutiva de inseto adaptativo e colmeia mecânica.",
    "Evolution line of adaptive insects and mechanical hives.",
    "Línea de insectos adaptativos y colmenas mecánicas.",
    "Linha evolutiva de inseto adaptativo e colmeia mecânica."
  ],
  [
    "Linha Torikara Ballmon",
    "Torikara Ballmon Line",
    "Línea Torikara Ballmon",
    "Linha Torikara Ballmon"
  ],
  [
    "Linha evolutiva de espadachim e cavaleiro sagrado.",
    "Evolution line of swordsmen and holy knights.",
    "Línea de espadachines y caballeros sagrados.",
    "Linha evolutiva de espadachim e cavaleiro sagrado."
  ],
  [
    "Linha Tsubumon",
    "Tsubumon Line",
    "Línea Tsubumon",
    "Linha Tsubumon"
  ],
  [
    "Linha evolutiva de armadura terrestre e tiranossauro.",
    "Evolution line of land armor and tyrannosaurs.",
    "Línea de armadura terrestre y tiranosaurios.",
    "Linha evolutiva de armadura terrestre e tiranossauro."
  ],
  [
    "Linha Yolkmon",
    "Yolkmon Line",
    "Línea Yolkmon",
    "Linha Yolkmon"
  ],
  [
    "Linha evolutiva aérea de pterossauro e dragão do vento.",
    "Aerial evolution line of pterosaurs and wind dragons.",
    "Línea aérea de pterosaurios y dragones de viento.",
    "Linha evolutiva aérea de pterossauro e dragão do vento."
  ],
  [
    "Linha Zurumon",
    "Zurumon Line",
    "Línea Zurumon",
    "Linha Zurumon"
  ],
  [
    "Linha evolutiva fantasmagórica de trevas e ilusão.",
    "Ghostly evolution line of darkness and illusion.",
    "Línea fantasmal de oscuridad e ilusión.",
    "Linha evolutiva fantasmagórica de trevas e ilusão."
  ],
  [
    "Linha MetalKoromon",
    "MetalKoromon Line",
    "Línea MetalKoromon",
    "Linha MetalKoromon"
  ],
  [
    "Linha evolutiva de máquina metálica até HiAndromon.",
    "Evolution line from metal machines to HiAndromon.",
    "Línea de máquinas metálicas hasta HiAndromon.",
    "Linha evolutiva de máquina metálica até HiAndromon."
  ],
  [
    "Fragmento do WarGreymon",
    "WarGreymon Fragment",
    "Fragmento de WarGreymon",
    "Fragmento do WarGreymon"
  ],
  [
    "Fragmento do MetalGreymon",
    "MetalGreymon Fragment",
    "Fragmento de MetalGreymon",
    "Fragmento do MetalGreymon"
  ],
  [
    "Fragmento do Greymon",
    "Greymon Fragment",
    "Fragmento de Greymon",
    "Fragmento do Greymon"
  ],
  [
    "Fragmento do Agumon",
    "Agumon Fragment",
    "Fragmento de Agumon",
    "Fragmento do Agumon"
  ],
  [
    "Fragmento do Koromon",
    "Koromon Fragment",
    "Fragmento de Koromon",
    "Fragmento do Koromon"
  ],
  [
    "Fragmento do MetalGarurumon",
    "MetalGarurumon Fragment",
    "Fragmento de MetalGarurumon",
    "Fragmento do MetalGarurumon"
  ],
  [
    "Fragmento do WereGarurumon",
    "WereGarurumon Fragment",
    "Fragmento de WereGarurumon",
    "Fragmento do WereGarurumon"
  ],
  [
    "Fragmento do Garurumon",
    "Garurumon Fragment",
    "Fragmento de Garurumon",
    "Fragmento do Garurumon"
  ],
  [
    "Fragmento do Gabumon",
    "Gabumon Fragment",
    "Fragmento de Gabumon",
    "Fragmento do Gabumon"
  ],
  [
    "Fragmento do Tsunomon",
    "Tsunomon Fragment",
    "Fragmento de Tsunomon",
    "Fragmento do Tsunomon"
  ],
  [
    "Fragmento do Vikemon",
    "Vikemon Fragment",
    "Fragmento de Vikemon",
    "Fragmento do Vikemon"
  ],
  [
    "Fragmento do Zudomon",
    "Zudomon Fragment",
    "Fragmento de Zudomon",
    "Fragmento do Zudomon"
  ],
  [
    "Fragmento do Ikkakumon",
    "Ikkakumon Fragment",
    "Fragmento de Ikkakumon",
    "Fragmento do Ikkakumon"
  ],
  [
    "Fragmento do Gomamon",
    "Gomamon Fragment",
    "Fragmento de Gomamon",
    "Fragmento do Gomamon"
  ],
  [
    "Fragmento do Bukamon",
    "Bukamon Fragment",
    "Fragmento de Bukamon",
    "Fragmento do Bukamon"
  ],
  [
    "Fragmento do Seraphimon",
    "Seraphimon Fragment",
    "Fragmento de Seraphimon",
    "Fragmento do Seraphimon"
  ],
  [
    "Fragmento do MagnaAngemon",
    "MagnaAngemon Fragment",
    "Fragmento de MagnaAngemon",
    "Fragmento do MagnaAngemon"
  ],
  [
    "Fragmento do Angemon",
    "Angemon Fragment",
    "Fragmento de Angemon",
    "Fragmento do Angemon"
  ],
  [
    "Fragmento do Patamon",
    "Patamon Fragment",
    "Fragmento de Patamon",
    "Fragmento do Patamon"
  ],
  [
    "Fragmento do Tokomon",
    "Tokomon Fragment",
    "Fragmento de Tokomon",
    "Fragmento do Tokomon"
  ],
  [
    "Fragmento do HerculesKabuterimon",
    "HerculesKabuterimon Fragment",
    "Fragmento de HerculesKabuterimon",
    "Fragmento do HerculesKabuterimon"
  ],
  [
    "Fragmento do MegaKabuterimon",
    "MegaKabuterimon Fragment",
    "Fragmento de MegaKabuterimon",
    "Fragmento do MegaKabuterimon"
  ],
  [
    "Fragmento do Kabuterimon",
    "Kabuterimon Fragment",
    "Fragmento de Kabuterimon",
    "Fragmento do Kabuterimon"
  ],
  [
    "Fragmento do Tentomon",
    "Tentomon Fragment",
    "Fragmento de Tentomon",
    "Fragmento do Tentomon"
  ],
  [
    "Fragmento do Motimon",
    "Motimon Fragment",
    "Fragmento de Motimon",
    "Fragmento do Motimon"
  ],
  [
    "Fragmento do Phoenixmon",
    "Phoenixmon Fragment",
    "Fragmento de Phoenixmon",
    "Fragmento do Phoenixmon"
  ],
  [
    "Fragmento do Garudamon",
    "Garudamon Fragment",
    "Fragmento de Garudamon",
    "Fragmento do Garudamon"
  ],
  [
    "Fragmento do Birdramon",
    "Birdramon Fragment",
    "Fragmento de Birdramon",
    "Fragmento do Birdramon"
  ],
  [
    "Fragmento do Biyomon",
    "Biyomon Fragment",
    "Fragmento de Biyomon",
    "Fragmento do Biyomon"
  ],
  [
    "Fragmento do Yokomon",
    "Yokomon Fragment",
    "Fragmento de Yokomon",
    "Fragmento do Yokomon"
  ],
  [
    "Fragmento do Gigimon",
    "Gigimon Fragment",
    "Fragmento de Gigimon",
    "Fragmento do Gigimon"
  ],
  [
    "Fragmento do Guilmon",
    "Guilmon Fragment",
    "Fragmento de Guilmon",
    "Fragmento do Guilmon"
  ],
  [
    "Fragmento do Growmon",
    "Growmon Fragment",
    "Fragmento de Growmon",
    "Fragmento do Growmon"
  ],
  [
    "Fragmento do Megalo Growmon",
    "Megalo Growmon Fragment",
    "Fragmento de Megalo Growmon",
    "Fragmento do Megalo Growmon"
  ],
  [
    "Fragmento do Dukemon",
    "Dukemon Fragment",
    "Fragmento de Dukemon",
    "Fragmento do Dukemon"
  ],
  [
    "Fragmento do Dorimon",
    "Dorimon Fragment",
    "Fragmento de Dorimon",
    "Fragmento do Dorimon"
  ],
  [
    "Fragmento do DORUmon",
    "DORUmon Fragment",
    "Fragmento de DORUmon",
    "Fragmento do DORUmon"
  ],
  [
    "Fragmento do DORUgamon",
    "DORUgamon Fragment",
    "Fragmento de DORUgamon",
    "Fragmento do DORUgamon"
  ],
  [
    "Fragmento do DORUguremon",
    "DORUguremon Fragment",
    "Fragmento de DORUguremon",
    "Fragmento do DORUguremon"
  ],
  [
    "Fragmento do DORUgoramon",
    "DORUgoramon Fragment",
    "Fragmento de DORUgoramon",
    "Fragmento do DORUgoramon"
  ],
  [
    "Fragmento do Tsumemon",
    "Tsumemon Fragment",
    "Fragmento de Tsumemon",
    "Fragmento do Tsumemon"
  ],
  [
    "Fragmento do Keramon",
    "Keramon Fragment",
    "Fragmento de Keramon",
    "Fragmento do Keramon"
  ],
  [
    "Fragmento do Chrysalimon",
    "Chrysalimon Fragment",
    "Fragmento de Chrysalimon",
    "Fragmento do Chrysalimon"
  ],
  [
    "Fragmento do Infermon",
    "Infermon Fragment",
    "Fragmento de Infermon",
    "Fragmento do Infermon"
  ],
  [
    "Fragmento do Diablomon",
    "Diablomon Fragment",
    "Fragmento de Diablomon",
    "Fragmento do Diablomon"
  ],
  [
    "Fragmento do Minomon",
    "Minomon Fragment",
    "Fragmento de Minomon",
    "Fragmento do Minomon"
  ],
  [
    "Fragmento do Wormmon",
    "Wormmon Fragment",
    "Fragmento de Wormmon",
    "Fragmento do Wormmon"
  ],
  [
    "Fragmento do Stingmon",
    "Stingmon Fragment",
    "Fragmento de Stingmon",
    "Fragmento do Stingmon"
  ],
  [
    "Fragmento do Jewelbeemon",
    "Jewelbeemon Fragment",
    "Fragmento de Jewelbeemon",
    "Fragmento do Jewelbeemon"
  ],
  [
    "Fragmento do Gran Kuwagamon",
    "Gran Kuwagamon Fragment",
    "Fragmento de Gran Kuwagamon",
    "Fragmento do Gran Kuwagamon"
  ],
  [
    "Fragmento do Gummymon",
    "Gummymon Fragment",
    "Fragmento de Gummymon",
    "Fragmento do Gummymon"
  ],
  [
    "Fragmento do Terriermon",
    "Terriermon Fragment",
    "Fragmento de Terriermon",
    "Fragmento do Terriermon"
  ],
  [
    "Fragmento do Gargomon",
    "Gargomon Fragment",
    "Fragmento de Gargomon",
    "Fragmento do Gargomon"
  ],
  [
    "Fragmento do Rapidmon Perfect",
    "Rapidmon Perfect Fragment",
    "Fragmento de Rapidmon Perfect",
    "Fragmento do Rapidmon Perfect"
  ],
  [
    "Fragmento do Saint Galgomon",
    "Saint Galgomon Fragment",
    "Fragmento de Saint Galgomon",
    "Fragmento do Saint Galgomon"
  ],
  [
    "Fragmento do Chocomon",
    "Chocomon Fragment",
    "Fragmento de Chocomon",
    "Fragmento do Chocomon"
  ],
  [
    "Fragmento do Lopmon",
    "Lopmon Fragment",
    "Fragmento de Lopmon",
    "Fragmento do Lopmon"
  ],
  [
    "Fragmento do Turuiemon",
    "Turuiemon Fragment",
    "Fragmento de Turuiemon",
    "Fragmento do Turuiemon"
  ],
  [
    "Fragmento do Andiramon",
    "Andiramon Fragment",
    "Fragmento de Andiramon",
    "Fragmento do Andiramon"
  ],
  [
    "Fragmento do Cherubimon (Virtue)",
    "Cherubimon (Virtue) Fragment",
    "Fragmento de Cherubimon (Virtue)",
    "Fragmento do Cherubimon (Virtue)"
  ],
  [
    "Fragmento do Pusurimon",
    "Pusurimon Fragment",
    "Fragmento de Pusurimon",
    "Fragmento do Pusurimon"
  ],
  [
    "Fragmento do Pulsemon",
    "Pulsemon Fragment",
    "Fragmento de Pulsemon",
    "Fragmento do Pulsemon"
  ],
  [
    "Fragmento do Bulkmon",
    "Bulkmon Fragment",
    "Fragmento de Bulkmon",
    "Fragmento do Bulkmon"
  ],
  [
    "Fragmento do Boutmon",
    "Boutmon Fragment",
    "Fragmento de Boutmon",
    "Fragmento do Boutmon"
  ],
  [
    "Fragmento do Kazuchimon",
    "Kazuchimon Fragment",
    "Fragmento de Kazuchimon",
    "Fragmento do Kazuchimon"
  ],
  [
    "Fragmento do Chibimon",
    "Chibimon Fragment",
    "Fragmento de Chibimon",
    "Fragmento do Chibimon"
  ],
  [
    "Fragmento do V-mon",
    "V-mon Fragment",
    "Fragmento de V-mon",
    "Fragmento do V-mon"
  ],
  [
    "Fragmento do XV-mon",
    "XV-mon Fragment",
    "Fragmento de XV-mon",
    "Fragmento do XV-mon"
  ],
  [
    "Fragmento do Paildramon",
    "Paildramon Fragment",
    "Fragmento de Paildramon",
    "Fragmento do Paildramon"
  ],
  [
    "Fragmento do Imperialdramon (Dragon Mode)",
    "Imperialdramon (Dragon Mode) Fragment",
    "Fragmento de Imperialdramon (Dragon Mode)",
    "Fragmento do Imperialdramon (Dragon Mode)"
  ],
  [
    "Fragmento do Hiyarimon",
    "Hiyarimon Fragment",
    "Fragmento de Hiyarimon",
    "Fragmento do Hiyarimon"
  ],
  [
    "Fragmento do Blucomon",
    "Blucomon Fragment",
    "Fragmento de Blucomon",
    "Fragmento do Blucomon"
  ],
  [
    "Fragmento do Paledramon",
    "Paledramon Fragment",
    "Fragmento de Paledramon",
    "Fragmento do Paledramon"
  ],
  [
    "Fragmento do Crys Paledramon",
    "Crys Paledramon Fragment",
    "Fragmento de Crys Paledramon",
    "Fragmento do Crys Paledramon"
  ],
  [
    "Fragmento do Hexeblaumon",
    "Hexeblaumon Fragment",
    "Fragmento de Hexeblaumon",
    "Fragmento do Hexeblaumon"
  ],
  [
    "Fragmento do Sakuttomon",
    "Sakuttomon Fragment",
    "Fragmento de Sakuttomon",
    "Fragmento do Sakuttomon"
  ],
  [
    "Fragmento do Ryudamon",
    "Ryudamon Fragment",
    "Fragmento de Ryudamon",
    "Fragmento do Ryudamon"
  ],
  [
    "Fragmento do Ginryumon",
    "Ginryumon Fragment",
    "Fragmento de Ginryumon",
    "Fragmento do Ginryumon"
  ],
  [
    "Fragmento do Hisyaryumon",
    "Hisyaryumon Fragment",
    "Fragmento de Hisyaryumon",
    "Fragmento do Hisyaryumon"
  ],
  [
    "Fragmento do Ouryumon",
    "Ouryumon Fragment",
    "Fragmento de Ouryumon",
    "Fragmento do Ouryumon"
  ],
  [
    "Fragmento do Algomon (Baby II)",
    "Algomon (Baby II) Fragment",
    "Fragmento de Algomon (Baby II)",
    "Fragmento do Algomon (Baby II)"
  ],
  [
    "Fragmento do Algomon (Child)",
    "Algomon (Child) Fragment",
    "Fragmento de Algomon (Child)",
    "Fragmento do Algomon (Child)"
  ],
  [
    "Fragmento do Algomon (Adult)",
    "Algomon (Adult) Fragment",
    "Fragmento de Algomon (Adult)",
    "Fragmento do Algomon (Adult)"
  ],
  [
    "Fragmento do Algomon (Perfect)",
    "Algomon (Perfect) Fragment",
    "Fragmento de Algomon (Perfect)",
    "Fragmento do Algomon (Perfect)"
  ],
  [
    "Fragmento do Algomon (Ultimate)",
    "Algomon (Ultimate) Fragment",
    "Fragmento de Algomon (Ultimate)",
    "Fragmento do Algomon (Ultimate)"
  ],
  [
    "Fragmento do Missimon",
    "Missimon Fragment",
    "Fragmento de Missimon",
    "Fragmento do Missimon"
  ],
  [
    "Fragmento do Commandramon",
    "Commandramon Fragment",
    "Fragmento de Commandramon",
    "Fragmento do Commandramon"
  ],
  [
    "Fragmento do Sealsdramon",
    "Sealsdramon Fragment",
    "Fragmento de Sealsdramon",
    "Fragmento do Sealsdramon"
  ],
  [
    "Fragmento do Tankdramon",
    "Tankdramon Fragment",
    "Fragmento de Tankdramon",
    "Fragmento do Tankdramon"
  ],
  [
    "Fragmento do Darkdramon",
    "Darkdramon Fragment",
    "Fragmento de Darkdramon",
    "Fragmento do Darkdramon"
  ],
  [
    "Fragmento do Kapurimon",
    "Kapurimon Fragment",
    "Fragmento de Kapurimon",
    "Fragmento do Kapurimon"
  ],
  [
    "Fragmento do Impmon",
    "Impmon Fragment",
    "Fragmento de Impmon",
    "Fragmento do Impmon"
  ],
  [
    "Fragmento do Bakemon",
    "Bakemon Fragment",
    "Fragmento de Bakemon",
    "Fragmento do Bakemon"
  ],
  [
    "Fragmento do Myotismon",
    "Myotismon Fragment",
    "Fragmento de Myotismon",
    "Fragmento do Myotismon"
  ],
  [
    "Fragmento do Beelzebumon",
    "Beelzebumon Fragment",
    "Fragmento de Beelzebumon",
    "Fragmento do Beelzebumon"
  ],
  [
    "Fragmento do Otamamon",
    "Otamamon Fragment",
    "Fragmento de Otamamon",
    "Fragmento do Otamamon"
  ],
  [
    "Fragmento do Gekomon",
    "Gekomon Fragment",
    "Fragmento de Gekomon",
    "Fragmento do Gekomon"
  ],
  [
    "Fragmento do ShogunGekomon",
    "ShogunGekomon Fragment",
    "Fragmento de ShogunGekomon",
    "Fragmento do ShogunGekomon"
  ],
  [
    "Fragmento do MarineAngemon",
    "MarineAngemon Fragment",
    "Fragmento de MarineAngemon",
    "Fragmento do MarineAngemon"
  ],
  [
    "Fragmento do Pickmon",
    "Pickmon Fragment",
    "Fragmento de Pickmon",
    "Fragmento do Pickmon"
  ],
  [
    "Fragmento do Starmons",
    "Starmons Fragment",
    "Fragmento de Starmons",
    "Fragmento do Starmons"
  ],
  [
    "Fragmento do Shoutmon",
    "Shoutmon Fragment",
    "Fragmento de Shoutmon",
    "Fragmento do Shoutmon"
  ],
  [
    "Fragmento do OmegaShoutmon",
    "OmegaShoutmon Fragment",
    "Fragmento de OmegaShoutmon",
    "Fragmento do OmegaShoutmon"
  ],
  [
    "Fragmento do Shoutmon X7 (Superior Mode)",
    "Shoutmon X7 (Superior Mode) Fragment",
    "Fragmento de Shoutmon X7 (Superior Mode)",
    "Fragmento do Shoutmon X7 (Superior Mode)"
  ],
  [
    "Fragmento do Pagumon",
    "Pagumon Fragment",
    "Fragmento de Pagumon",
    "Fragmento do Pagumon"
  ],
  [
    "Fragmento do Gazimon",
    "Gazimon Fragment",
    "Fragmento de Gazimon",
    "Fragmento do Gazimon"
  ],
  [
    "Fragmento do Devidramon",
    "Devidramon Fragment",
    "Fragmento de Devidramon",
    "Fragmento do Devidramon"
  ],
  [
    "Fragmento do Cyberdramon",
    "Cyberdramon Fragment",
    "Fragmento de Cyberdramon",
    "Fragmento do Cyberdramon"
  ],
  [
    "Fragmento do Justimon",
    "Justimon Fragment",
    "Fragmento de Justimon",
    "Fragmento do Justimon"
  ],
  [
    "Fragmento do Kakkinmon",
    "Kakkinmon Fragment",
    "Fragmento de Kakkinmon",
    "Fragmento do Kakkinmon"
  ],
  [
    "Fragmento do Ludomon",
    "Ludomon Fragment",
    "Fragmento de Ludomon",
    "Fragmento do Ludomon"
  ],
  [
    "Fragmento do TiaLudomon",
    "TiaLudomon Fragment",
    "Fragmento de TiaLudomon",
    "Fragmento do TiaLudomon"
  ],
  [
    "Fragmento do Durandamon",
    "Durandamon Fragment",
    "Fragmento de Durandamon",
    "Fragmento do Durandamon"
  ],
  [
    "Fragmento do Ragna Lordmon",
    "Ragna Lordmon Fragment",
    "Fragmento de Ragna Lordmon",
    "Fragmento do Ragna Lordmon"
  ],
  [
    "Fragmento do Gurimon",
    "Gurimon Fragment",
    "Fragmento de Gurimon",
    "Fragmento do Gurimon"
  ],
  [
    "Fragmento do Koemon",
    "Koemon Fragment",
    "Fragmento de Koemon",
    "Fragmento do Koemon"
  ],
  [
    "Fragmento do Monmon",
    "Monmon Fragment",
    "Fragmento de Monmon",
    "Fragmento do Monmon"
  ],
  [
    "Fragmento do Etemon",
    "Etemon Fragment",
    "Fragmento de Etemon",
    "Fragmento do Etemon"
  ],
  [
    "Fragmento do MetalEtemon",
    "MetalEtemon Fragment",
    "Fragmento de MetalEtemon",
    "Fragmento do MetalEtemon"
  ],
  [
    "Fragmento do Bibimon",
    "Bibimon Fragment",
    "Fragmento de Bibimon",
    "Fragmento do Bibimon"
  ],
  [
    "Fragmento do Kokuwamon",
    "Kokuwamon Fragment",
    "Fragmento de Kokuwamon",
    "Fragmento do Kokuwamon"
  ],
  [
    "Fragmento do Guardromon",
    "Guardromon Fragment",
    "Fragmento de Guardromon",
    "Fragmento do Guardromon"
  ],
  [
    "Fragmento do Andromon",
    "Andromon Fragment",
    "Fragmento de Andromon",
    "Fragmento do Andromon"
  ],
  [
    "Fragmento do HiAndromon",
    "HiAndromon Fragment",
    "Fragmento de HiAndromon",
    "Fragmento do HiAndromon"
  ],
  [
    "Fragmento do Kyokyomon",
    "Kyokyomon Fragment",
    "Fragmento de Kyokyomon",
    "Fragmento do Kyokyomon"
  ],
  [
    "Fragmento do Dracomon",
    "Dracomon Fragment",
    "Fragmento de Dracomon",
    "Fragmento do Dracomon"
  ],
  [
    "Fragmento do Coredramon (Blue)",
    "Coredramon (Blue) Fragment",
    "Fragmento de Coredramon (Blue)",
    "Fragmento do Coredramon (Blue)"
  ],
  [
    "Fragmento do Wingdramon",
    "Wingdramon Fragment",
    "Fragmento de Wingdramon",
    "Fragmento do Wingdramon"
  ],
  [
    "Fragmento do Slayerdramon",
    "Slayerdramon Fragment",
    "Fragmento de Slayerdramon",
    "Fragmento do Slayerdramon"
  ],
  [
    "Fragmento do Betamon",
    "Betamon Fragment",
    "Fragmento de Betamon",
    "Fragmento do Betamon"
  ],
  [
    "Fragmento do Seadramon",
    "Seadramon Fragment",
    "Fragmento de Seadramon",
    "Fragmento do Seadramon"
  ],
  [
    "Fragmento do MegaSeadramon",
    "MegaSeadramon Fragment",
    "Fragmento de MegaSeadramon",
    "Fragmento do MegaSeadramon"
  ],
  [
    "Fragmento do MetalSeadramon",
    "MetalSeadramon Fragment",
    "Fragmento de MetalSeadramon",
    "Fragmento do MetalSeadramon"
  ],
  [
    "Fragmento do Bowmon",
    "Bowmon Fragment",
    "Fragmento de Bowmon",
    "Fragmento do Bowmon"
  ],
  [
    "Fragmento do Salamon",
    "Salamon Fragment",
    "Fragmento de Salamon",
    "Fragmento do Salamon"
  ],
  [
    "Fragmento do BlackGatomon",
    "BlackGatomon Fragment",
    "Fragmento de BlackGatomon",
    "Fragmento do BlackGatomon"
  ],
  [
    "Fragmento do LadyDevimon",
    "LadyDevimon Fragment",
    "Fragmento de LadyDevimon",
    "Fragmento do LadyDevimon"
  ],
  [
    "Fragmento do Lilithmon",
    "Lilithmon Fragment",
    "Fragmento de Lilithmon",
    "Fragmento do Lilithmon"
  ],
  [
    "Fragmento do Yarmon",
    "Yarmon Fragment",
    "Fragmento de Yarmon",
    "Fragmento do Yarmon"
  ],
  [
    "Fragmento do Loogamon",
    "Loogamon Fragment",
    "Fragmento de Loogamon",
    "Fragmento do Loogamon"
  ],
  [
    "Fragmento do Fangmon",
    "Fangmon Fragment",
    "Fragmento de Fangmon",
    "Fragmento do Fangmon"
  ],
  [
    "Fragmento do Astamon",
    "Astamon Fragment",
    "Fragmento de Astamon",
    "Fragmento do Astamon"
  ],
  [
    "Fragmento do Belphemon: Sleep Mode",
    "Belphemon: Sleep Mode Fragment",
    "Fragmento de Belphemon: Sleep Mode",
    "Fragmento do Belphemon: Sleep Mode"
  ],
  [
    "Fragmento do Chapmon",
    "Chapmon Fragment",
    "Fragmento de Chapmon",
    "Fragmento do Chapmon"
  ],
  [
    "Fragmento do Kamemon",
    "Kamemon Fragment",
    "Fragmento de Kamemon",
    "Fragmento do Kamemon"
  ],
  [
    "Fragmento do Gawappamon",
    "Gawappamon Fragment",
    "Fragmento de Gawappamon",
    "Fragmento do Gawappamon"
  ],
  [
    "Fragmento do GrapLeomon",
    "GrapLeomon Fragment",
    "Fragmento de GrapLeomon",
    "Fragmento do GrapLeomon"
  ],
  [
    "Fragmento do SaberLeomon",
    "SaberLeomon Fragment",
    "Fragmento de SaberLeomon",
    "Fragmento do SaberLeomon"
  ],
  [
    "Fragmento do Hopmon",
    "Hopmon Fragment",
    "Fragmento de Hopmon",
    "Fragmento do Hopmon"
  ],
  [
    "Fragmento do Bearmon",
    "Bearmon Fragment",
    "Fragmento de Bearmon",
    "Fragmento do Bearmon"
  ],
  [
    "Fragmento do Gryzmon",
    "Gryzmon Fragment",
    "Fragmento de Gryzmon",
    "Fragmento do Gryzmon"
  ],
  [
    "Fragmento do BanchoLeomon",
    "BanchoLeomon Fragment",
    "Fragmento de BanchoLeomon",
    "Fragmento do BanchoLeomon"
  ],
  [
    "Fragmento do Sunmon",
    "Sunmon Fragment",
    "Fragmento de Sunmon",
    "Fragmento do Sunmon"
  ],
  [
    "Fragmento do Coronamon",
    "Coronamon Fragment",
    "Fragmento de Coronamon",
    "Fragmento do Coronamon"
  ],
  [
    "Fragmento do Firamon",
    "Firamon Fragment",
    "Fragmento de Firamon",
    "Fragmento do Firamon"
  ],
  [
    "Fragmento do Flaremon",
    "Flaremon Fragment",
    "Fragmento de Flaremon",
    "Fragmento do Flaremon"
  ],
  [
    "Fragmento do Apollomon",
    "Apollomon Fragment",
    "Fragmento de Apollomon",
    "Fragmento do Apollomon"
  ],
  [
    "Fragmento do Budmon",
    "Budmon Fragment",
    "Fragmento de Budmon",
    "Fragmento do Budmon"
  ],
  [
    "Fragmento do Lalamon",
    "Lalamon Fragment",
    "Fragmento de Lalamon",
    "Fragmento do Lalamon"
  ],
  [
    "Fragmento do Sunflowmon",
    "Sunflowmon Fragment",
    "Fragmento de Sunflowmon",
    "Fragmento do Sunflowmon"
  ],
  [
    "Fragmento do Lilamon",
    "Lilamon Fragment",
    "Fragmento de Lilamon",
    "Fragmento do Lilamon"
  ],
  [
    "Fragmento do Rosemon",
    "Rosemon Fragment",
    "Fragmento de Rosemon",
    "Fragmento do Rosemon"
  ],
  [
    "Fragmento do Kyaromon",
    "Kyaromon Fragment",
    "Fragmento de Kyaromon",
    "Fragmento do Kyaromon"
  ],
  [
    "Fragmento do Gaomon",
    "Gaomon Fragment",
    "Fragmento de Gaomon",
    "Fragmento do Gaomon"
  ],
  [
    "Fragmento do Gaogamon",
    "Gaogamon Fragment",
    "Fragmento de Gaogamon",
    "Fragmento do Gaogamon"
  ],
  [
    "Fragmento do MachGaogamon",
    "MachGaogamon Fragment",
    "Fragmento de MachGaogamon",
    "Fragmento do MachGaogamon"
  ],
  [
    "Fragmento do MirageGaogamon",
    "MirageGaogamon Fragment",
    "Fragmento de MirageGaogamon",
    "Fragmento do MirageGaogamon"
  ],
  [
    "Fragmento do Xiaomon",
    "Xiaomon Fragment",
    "Fragmento de Xiaomon",
    "Fragmento do Xiaomon"
  ],
  [
    "Fragmento do Labramon",
    "Labramon Fragment",
    "Fragmento de Labramon",
    "Fragmento do Labramon"
  ],
  [
    "Fragmento do Dobermon",
    "Dobermon Fragment",
    "Fragmento de Dobermon",
    "Fragmento do Dobermon"
  ],
  [
    "Fragmento do Cerberumon",
    "Cerberumon Fragment",
    "Fragmento de Cerberumon",
    "Fragmento do Cerberumon"
  ],
  [
    "Fragmento do Plutomon",
    "Plutomon Fragment",
    "Fragmento de Plutomon",
    "Fragmento do Plutomon"
  ],
  [
    "Fragmento do Candmon",
    "Candmon Fragment",
    "Fragmento de Candmon",
    "Fragmento do Candmon"
  ],
  [
    "Fragmento do Candlemon",
    "Candlemon Fragment",
    "Fragmento de Candlemon",
    "Fragmento do Candlemon"
  ],
  [
    "Fragmento do Meramon",
    "Meramon Fragment",
    "Fragmento de Meramon",
    "Fragmento do Meramon"
  ],
  [
    "Fragmento do SkullMeramon",
    "SkullMeramon Fragment",
    "Fragmento de SkullMeramon",
    "Fragmento do SkullMeramon"
  ],
  [
    "Fragmento do Boltmon",
    "Boltmon Fragment",
    "Fragmento de Boltmon",
    "Fragmento do Boltmon"
  ],
  [
    "Fragmento do Babydmon",
    "Babydmon Fragment",
    "Fragmento de Babydmon",
    "Fragmento do Babydmon"
  ],
  [
    "Fragmento do Hackmon",
    "Hackmon Fragment",
    "Fragmento de Hackmon",
    "Fragmento do Hackmon"
  ],
  [
    "Fragmento do Bao Hackmon",
    "Bao Hackmon Fragment",
    "Fragmento de Bao Hackmon",
    "Fragmento do Bao Hackmon"
  ],
  [
    "Fragmento do SaviorHackmon",
    "SaviorHackmon Fragment",
    "Fragmento de SaviorHackmon",
    "Fragmento do SaviorHackmon"
  ],
  [
    "Fragmento do Jesmon",
    "Jesmon Fragment",
    "Fragmento de Jesmon",
    "Fragmento do Jesmon"
  ],
  [
    "Fragmento do Frimon",
    "Frimon Fragment",
    "Fragmento de Frimon",
    "Fragmento do Frimon"
  ],
  [
    "Fragmento do Lunamon",
    "Lunamon Fragment",
    "Fragmento de Lunamon",
    "Fragmento do Lunamon"
  ],
  [
    "Fragmento do Lekismon",
    "Lekismon Fragment",
    "Fragmento de Lekismon",
    "Fragmento do Lekismon"
  ],
  [
    "Fragmento do Crescemon",
    "Crescemon Fragment",
    "Fragmento de Crescemon",
    "Fragmento do Crescemon"
  ],
  [
    "Fragmento do Dianamon",
    "Dianamon Fragment",
    "Fragmento de Dianamon",
    "Fragmento do Dianamon"
  ],
  [
    "Fragmento do Ganimon",
    "Ganimon Fragment",
    "Fragmento de Ganimon",
    "Fragmento do Ganimon"
  ],
  [
    "Fragmento do Hookmon",
    "Hookmon Fragment",
    "Fragmento de Hookmon",
    "Fragmento do Hookmon"
  ],
  [
    "Fragmento do MarineDevimon",
    "MarineDevimon Fragment",
    "Fragmento de MarineDevimon",
    "Fragmento do MarineDevimon"
  ],
  [
    "Fragmento do Pukumon",
    "Pukumon Fragment",
    "Fragmento de Pukumon",
    "Fragmento do Pukumon"
  ],
  [
    "Fragmento do Wanyamon",
    "Wanyamon Fragment",
    "Fragmento de Wanyamon",
    "Fragmento do Wanyamon"
  ],
  [
    "Fragmento do Liollmon",
    "Liollmon Fragment",
    "Fragmento de Liollmon",
    "Fragmento do Liollmon"
  ],
  [
    "Fragmento do Liamon",
    "Liamon Fragment",
    "Fragmento de Liamon",
    "Fragmento do Liamon"
  ],
  [
    "Fragmento do LoaderLiomon",
    "LoaderLiomon Fragment",
    "Fragmento de LoaderLiomon",
    "Fragmento do LoaderLiomon"
  ],
  [
    "Fragmento do HeavyLeomon",
    "HeavyLeomon Fragment",
    "Fragmento de HeavyLeomon",
    "Fragmento do HeavyLeomon"
  ],
  [
    "Fragmento do Puroromon",
    "Puroromon Fragment",
    "Fragmento de Puroromon",
    "Fragmento do Puroromon"
  ],
  [
    "Fragmento do Funbeemon",
    "Funbeemon Fragment",
    "Fragmento de Funbeemon",
    "Fragmento do Funbeemon"
  ],
  [
    "Fragmento do Waspmon",
    "Waspmon Fragment",
    "Fragmento de Waspmon",
    "Fragmento do Waspmon"
  ],
  [
    "Fragmento do CannonBeemon",
    "CannonBeemon Fragment",
    "Fragmento de CannonBeemon",
    "Fragmento do CannonBeemon"
  ],
  [
    "Fragmento do TigerVespamon",
    "TigerVespamon Fragment",
    "Fragmento de TigerVespamon",
    "Fragmento do TigerVespamon"
  ],
  [
    "Fragmento do Poromon",
    "Poromon Fragment",
    "Fragmento de Poromon",
    "Fragmento do Poromon"
  ],
  [
    "Fragmento do Hawkmon",
    "Hawkmon Fragment",
    "Fragmento de Hawkmon",
    "Fragmento do Hawkmon"
  ],
  [
    "Fragmento do Aquilamon",
    "Aquilamon Fragment",
    "Fragmento de Aquilamon",
    "Fragmento do Aquilamon"
  ],
  [
    "Fragmento do Silphymon",
    "Silphymon Fragment",
    "Fragmento de Silphymon",
    "Fragmento do Silphymon"
  ],
  [
    "Fragmento do Valkyrimon",
    "Valkyrimon Fragment",
    "Fragmento de Valkyrimon",
    "Fragmento do Valkyrimon"
  ],
  [
    "Fragmento do Cupimon",
    "Cupimon Fragment",
    "Fragmento de Cupimon",
    "Fragmento do Cupimon"
  ],
  [
    "Fragmento do Plotmon",
    "Plotmon Fragment",
    "Fragmento de Plotmon",
    "Fragmento do Plotmon"
  ],
  [
    "Fragmento do Tailmon",
    "Tailmon Fragment",
    "Fragmento de Tailmon",
    "Fragmento do Tailmon"
  ],
  [
    "Fragmento do Angewomon",
    "Angewomon Fragment",
    "Fragmento de Angewomon",
    "Fragmento do Angewomon"
  ],
  [
    "Fragmento do Ophanimon",
    "Ophanimon Fragment",
    "Fragmento de Ophanimon",
    "Fragmento do Ophanimon"
  ],
  [
    "Fragmento do Pinamon",
    "Pinamon Fragment",
    "Fragmento de Pinamon",
    "Fragmento do Pinamon"
  ],
  [
    "Fragmento do Pomumon",
    "Pomumon Fragment",
    "Fragmento de Pomumon",
    "Fragmento do Pomumon"
  ],
  [
    "Fragmento do Parasaurmon",
    "Parasaurmon Fragment",
    "Fragmento de Parasaurmon",
    "Fragmento do Parasaurmon"
  ],
  [
    "Fragmento do Parrotmon",
    "Parrotmon Fragment",
    "Fragmento de Parrotmon",
    "Fragmento do Parrotmon"
  ],
  [
    "Fragmento do Gryphonmon",
    "Gryphonmon Fragment",
    "Fragmento de Gryphonmon",
    "Fragmento do Gryphonmon"
  ],
  [
    "Fragmento do Puyoyomon",
    "Puyoyomon Fragment",
    "Fragmento de Puyoyomon",
    "Fragmento do Puyoyomon"
  ],
  [
    "Fragmento do Jellymon",
    "Jellymon Fragment",
    "Fragmento de Jellymon",
    "Fragmento do Jellymon"
  ],
  [
    "Fragmento do TeslaJellymon",
    "TeslaJellymon Fragment",
    "Fragmento de TeslaJellymon",
    "Fragmento do TeslaJellymon"
  ],
  [
    "Fragmento do Amphimon",
    "Amphimon Fragment",
    "Fragmento de Amphimon",
    "Fragmento do Amphimon"
  ],
  [
    "Fragmento do Cthyllamon",
    "Cthyllamon Fragment",
    "Fragmento de Cthyllamon",
    "Fragmento do Cthyllamon"
  ],
  [
    "Fragmento do Bosamon",
    "Bosamon Fragment",
    "Fragmento de Bosamon",
    "Fragmento do Bosamon"
  ],
  [
    "Fragmento do Angoramon",
    "Angoramon Fragment",
    "Fragmento de Angoramon",
    "Fragmento do Angoramon"
  ],
  [
    "Fragmento do SymbareAngoramon",
    "SymbareAngoramon Fragment",
    "Fragmento de SymbareAngoramon",
    "Fragmento do SymbareAngoramon"
  ],
  [
    "Fragmento do Lamortmon",
    "Lamortmon Fragment",
    "Fragmento de Lamortmon",
    "Fragmento do Lamortmon"
  ],
  [
    "Fragmento do Diarbbitmon",
    "Diarbbitmon Fragment",
    "Fragmento de Diarbbitmon",
    "Fragmento do Diarbbitmon"
  ],
  [
    "Fragmento do Pokomon",
    "Pokomon Fragment",
    "Fragmento de Pokomon",
    "Fragmento do Pokomon"
  ],
  [
    "Fragmento do Renamon",
    "Renamon Fragment",
    "Fragmento de Renamon",
    "Fragmento do Renamon"
  ],
  [
    "Fragmento do Kyubimon",
    "Kyubimon Fragment",
    "Fragmento de Kyubimon",
    "Fragmento do Kyubimon"
  ],
  [
    "Fragmento do Taomon",
    "Taomon Fragment",
    "Fragmento de Taomon",
    "Fragmento do Taomon"
  ],
  [
    "Fragmento do Sakuyamon",
    "Sakuyamon Fragment",
    "Fragmento de Sakuyamon",
    "Fragmento do Sakuyamon"
  ],
  [
    "Fragmento do Goromon",
    "Goromon Fragment",
    "Fragmento de Goromon",
    "Fragmento do Goromon"
  ],
  [
    "Fragmento do Sunarizamon",
    "Sunarizamon Fragment",
    "Fragmento de Sunarizamon",
    "Fragmento do Sunarizamon"
  ],
  [
    "Fragmento do Vermilimon",
    "Vermilimon Fragment",
    "Fragmento de Vermilimon",
    "Fragmento do Vermilimon"
  ],
  [
    "Fragmento do SkullGreymon",
    "SkullGreymon Fragment",
    "Fragmento de SkullGreymon",
    "Fragmento do SkullGreymon"
  ],
  [
    "Fragmento do Ebonwumon",
    "Ebonwumon Fragment",
    "Fragmento de Ebonwumon",
    "Fragmento do Ebonwumon"
  ],
  [
    "Fragmento do Morphomon",
    "Morphomon Fragment",
    "Fragmento de Morphomon",
    "Fragmento do Morphomon"
  ],
  [
    "Fragmento do Dokugumon",
    "Dokugumon Fragment",
    "Fragmento de Dokugumon",
    "Fragmento do Dokugumon"
  ],
  [
    "Fragmento do Okuwamon",
    "Okuwamon Fragment",
    "Fragmento de Okuwamon",
    "Fragmento do Okuwamon"
  ],
  [
    "Fragmento do QueenBeemon",
    "QueenBeemon Fragment",
    "Fragmento de QueenBeemon",
    "Fragmento do QueenBeemon"
  ],
  [
    "Fragmento do Kotemon",
    "Kotemon Fragment",
    "Fragmento de Kotemon",
    "Fragmento do Kotemon"
  ],
  [
    "Fragmento do Gladimon",
    "Gladimon Fragment",
    "Fragmento de Gladimon",
    "Fragmento do Gladimon"
  ],
  [
    "Fragmento do Knightmon",
    "Knightmon Fragment",
    "Fragmento de Knightmon",
    "Fragmento do Knightmon"
  ],
  [
    "Fragmento do Craniummon",
    "Craniummon Fragment",
    "Fragmento de Craniummon",
    "Fragmento do Craniummon"
  ],
  [
    "Fragmento do Upamon",
    "Upamon Fragment",
    "Fragmento de Upamon",
    "Fragmento do Upamon"
  ],
  [
    "Fragmento do Armadimon",
    "Armadimon Fragment",
    "Fragmento de Armadimon",
    "Fragmento do Armadimon"
  ],
  [
    "Fragmento do Ankylomon",
    "Ankylomon Fragment",
    "Fragmento de Ankylomon",
    "Fragmento do Ankylomon"
  ],
  [
    "Fragmento do Triceramon",
    "Triceramon Fragment",
    "Fragmento de Triceramon",
    "Fragmento do Triceramon"
  ],
  [
    "Fragmento do RustTyrannomon",
    "RustTyrannomon Fragment",
    "Fragmento de RustTyrannomon",
    "Fragmento do RustTyrannomon"
  ],
  [
    "Fragmento do Fluffymon",
    "Fluffymon Fragment",
    "Fragmento de Fluffymon",
    "Fragmento do Fluffymon"
  ],
  [
    "Fragmento do Pteromon",
    "Pteromon Fragment",
    "Fragmento de Pteromon",
    "Fragmento do Pteromon"
  ],
  [
    "Fragmento do Galemon",
    "Galemon Fragment",
    "Fragmento de Galemon",
    "Fragmento do Galemon"
  ],
  [
    "Fragmento do GrandGalemon",
    "GrandGalemon Fragment",
    "Fragmento de GrandGalemon",
    "Fragmento do GrandGalemon"
  ],
  [
    "Fragmento do Zephagamon",
    "Zephagamon Fragment",
    "Fragmento de Zephagamon",
    "Fragmento do Zephagamon"
  ],
  [
    "Fragmento do Ghostmon",
    "Ghostmon Fragment",
    "Fragmento de Ghostmon",
    "Fragmento do Ghostmon"
  ],
  [
    "Fragmento do Phantomon",
    "Phantomon Fragment",
    "Fragmento de Phantomon",
    "Fragmento do Phantomon"
  ],
  [
    "Fragmento do Piemon",
    "Piemon Fragment",
    "Fragmento de Piemon",
    "Fragmento do Piemon"
  ],
  [
    "Fragmento do Hagurumon",
    "Hagurumon Fragment",
    "Fragmento de Hagurumon",
    "Fragmento do Hagurumon"
  ],
  [
    "Fragmento do Grappu Leomon",
    "Grappu Leomon Fragment",
    "Fragmento de Grappu Leomon",
    "Fragmento do Grappu Leomon"
  ],
  [
    "Fragmento do Tunomon",
    "Tunomon Fragment",
    "Fragmento de Tunomon",
    "Fragmento do Tunomon"
  ],
  [
    "Fragmento do Mochimon",
    "Mochimon Fragment",
    "Fragmento de Mochimon",
    "Fragmento do Mochimon"
  ],
  [
    "Fragmento do Pukamon",
    "Pukamon Fragment",
    "Fragmento de Pukamon",
    "Fragmento do Pukamon"
  ],
  [
    "Fragmento Rookie",
    "Rookie Fragment",
    "Fragmento Rookie",
    "Fragmento Rookie"
  ],
  [
    "Fragmento genérico para evolução Rookie.",
    "Generic fragment for Rookie evolution.",
    "Fragmento genérico para evolución Rookie.",
    "Fragmento genérico para evolução Rookie."
  ],
  [
    "Fragmento Champion",
    "Champion Fragment",
    "Fragmento Champion",
    "Fragmento Champion"
  ],
  [
    "Fragmento genérico para evolução Champion.",
    "Generic fragment for Champion evolution.",
    "Fragmento genérico para evolución Champion.",
    "Fragmento genérico para evolução Champion."
  ],
  [
    "Fragmento Ultimate",
    "Ultimate Fragment",
    "Fragmento Ultimate",
    "Fragmento Ultimate"
  ],
  [
    "Fragmento genérico para evolução Ultimate.",
    "Generic fragment for Ultimate evolution.",
    "Fragmento genérico para evolución Ultimate.",
    "Fragmento genérico para evolução Ultimate."
  ],
  [
    "Fragmento Mega",
    "Mega Fragment",
    "Fragmento Mega",
    "Fragmento Mega"
  ],
  [
    "Fragmento genérico para evolução Mega.",
    "Generic fragment for Mega evolution.",
    "Fragmento genérico para evolución Mega.",
    "Fragmento genérico para evolução Mega."
  ],
  [
    "Incubadora Comum",
    "Common Incubator",
    "Incubadora común",
    "Incubadora Comum"
  ],
  [
    "Incubadora comum para Digitamas.",
    "Common incubator for Digitamas.",
    "Incubadora común para Digitamas.",
    "Incubadora comum para Digitamas."
  ],
  [
    "Incubadora Rara",
    "Rare Incubator",
    "Incubadora rara",
    "Incubadora Rara"
  ],
  [
    "Incubadora rara para Digitamas.",
    "Rare incubator for Digitamas.",
    "Incubadora rara para Digitamas.",
    "Incubadora rara para Digitamas."
  ],
  [
    "Incubadora Épica",
    "Epic Incubator",
    "Incubadora épica",
    "Incubadora Épica"
  ],
  [
    "Incubadora épica para Digitamas.",
    "Epic incubator for Digitamas.",
    "Incubadora épica para Digitamas.",
    "Incubadora épica para Digitamas."
  ],
  [
    "Digitama de início de jogo.",
    "Starter Digitama.",
    "Digitama de inicio del juego.",
    "Digitama de início de jogo."
  ],
  [
    "Digitama do elemento fogo.",
    "Fire-element Digitama.",
    "Digitama del elemento fuego.",
    "Digitama do elemento fogo."
  ],
  [
    "Digitama do elemento água.",
    "Water-element Digitama.",
    "Digitama del elemento agua.",
    "Digitama do elemento água."
  ],
  [
    "Digitama da Natureza",
    "Nature Digitama",
    "Digitama de naturaleza",
    "Digitama da Natureza"
  ],
  [
    "Digitama do elemento natureza.",
    "Nature-element Digitama.",
    "Digitama del elemento naturaleza.",
    "Digitama do elemento natureza."
  ],
  [
    "Restaura uma pequena quantidade de HP.",
    "Restores a small amount of HP.",
    "Restaura una pequeña cantidad de HP.",
    "Restaura uma pequena quantidade de HP."
  ],
  [
    "Pedra de Treino",
    "Training Stone",
    "Piedra de entrenamiento",
    "Pedra de Treino"
  ],
  [
    "Item básico para melhorar o crescimento.",
    "Basic item for improving growth.",
    "Objeto básico para mejorar el crecimiento.",
    "Item básico para melhorar o crescimento."
  ],
  [
    "Material usado em upgrades digitais.",
    "Material used in digital upgrades.",
    "Material usado en mejoras digitales.",
    "Material usado em upgrades digitais."
  ],
  [
    "Fragmento para evoluir para Koromon.",
    "Fragment used to evolve into Koromon.",
    "Fragmento para evolucionar a Koromon.",
    "Fragmento para evoluir para Koromon."
  ],
  [
    "Fragmento para evoluir para Tsunomon.",
    "Fragment used to evolve into Tsunomon.",
    "Fragmento para evolucionar a Tsunomon.",
    "Fragmento para evoluir para Tsunomon."
  ],
  [
    "Fragmento para evoluir para Tokomon.",
    "Fragment used to evolve into Tokomon.",
    "Fragmento para evolucionar a Tokomon.",
    "Fragmento para evoluir para Tokomon."
  ],
  [
    "Fragmento para evoluir para Yokomon.",
    "Fragment used to evolve into Yokomon.",
    "Fragmento para evolucionar a Yokomon.",
    "Fragmento para evoluir para Yokomon."
  ],
  [
    "Fragmento para evoluir para Motimon.",
    "Fragment used to evolve into Motimon.",
    "Fragmento para evolucionar a Motimon.",
    "Fragmento para evoluir para Motimon."
  ],
  [
    "Fragmento para evoluir para Bukamon.",
    "Fragment used to evolve into Bukamon.",
    "Fragmento para evolucionar a Bukamon.",
    "Fragmento para evoluir para Bukamon."
  ],
  [
    "Fragmento para evoluir para Agumon.",
    "Fragment used to evolve into Agumon.",
    "Fragmento para evolucionar a Agumon.",
    "Fragmento para evoluir para Agumon."
  ],
  [
    "Fragmento para evoluir para Gabumon.",
    "Fragment used to evolve into Gabumon.",
    "Fragmento para evolucionar a Gabumon.",
    "Fragmento para evoluir para Gabumon."
  ],
  [
    "Fragmento para evoluir para Patamon.",
    "Fragment used to evolve into Patamon.",
    "Fragmento para evolucionar a Patamon.",
    "Fragmento para evoluir para Patamon."
  ],
  [
    "Fragmento para evoluir para Biyomon.",
    "Fragment used to evolve into Biyomon.",
    "Fragmento para evolucionar a Biyomon.",
    "Fragmento para evoluir para Biyomon."
  ],
  [
    "Fragmento para evoluir para Tentomon.",
    "Fragment used to evolve into Tentomon.",
    "Fragmento para evolucionar a Tentomon.",
    "Fragmento para evoluir para Tentomon."
  ],
  [
    "Fragmento para evoluir para Gomamon.",
    "Fragment used to evolve into Gomamon.",
    "Fragmento para evolucionar a Gomamon.",
    "Fragmento para evoluir para Gomamon."
  ],
  [
    "Fragmento para evoluir para Greymon.",
    "Fragment used to evolve into Greymon.",
    "Fragmento para evolucionar a Greymon.",
    "Fragmento para evoluir para Greymon."
  ],
  [
    "Fragmento para evoluir para Garurumon.",
    "Fragment used to evolve into Garurumon.",
    "Fragmento para evolucionar a Garurumon.",
    "Fragmento para evoluir para Garurumon."
  ],
  [
    "Fragmento para evoluir para Angemon.",
    "Fragment used to evolve into Angemon.",
    "Fragmento para evolucionar a Angemon.",
    "Fragmento para evoluir para Angemon."
  ],
  [
    "Fragmento para evoluir para Birdramon.",
    "Fragment used to evolve into Birdramon.",
    "Fragmento para evolucionar a Birdramon.",
    "Fragmento para evoluir para Birdramon."
  ],
  [
    "Fragmento para evoluir para Kabuterimon.",
    "Fragment used to evolve into Kabuterimon.",
    "Fragmento para evolucionar a Kabuterimon.",
    "Fragmento para evoluir para Kabuterimon."
  ],
  [
    "Fragmento para evoluir para Ikkakumon.",
    "Fragment used to evolve into Ikkakumon.",
    "Fragmento para evolucionar a Ikkakumon.",
    "Fragmento para evoluir para Ikkakumon."
  ],
  [
    "Fragmento para evoluir para MetalGreymon.",
    "Fragment used to evolve into MetalGreymon.",
    "Fragmento para evolucionar a MetalGreymon.",
    "Fragmento para evoluir para MetalGreymon."
  ],
  [
    "Fragmento para evoluir para WereGarurumon.",
    "Fragment used to evolve into WereGarurumon.",
    "Fragmento para evolucionar a WereGarurumon.",
    "Fragmento para evoluir para WereGarurumon."
  ],
  [
    "Fragmento para evoluir para MagnaAngemon.",
    "Fragment used to evolve into MagnaAngemon.",
    "Fragmento para evolucionar a MagnaAngemon.",
    "Fragmento para evoluir para MagnaAngemon."
  ],
  [
    "Fragmento para evoluir para Garudamon.",
    "Fragment used to evolve into Garudamon.",
    "Fragmento para evolucionar a Garudamon.",
    "Fragmento para evoluir para Garudamon."
  ],
  [
    "Fragmento para evoluir para MegaKabuterimon.",
    "Fragment used to evolve into MegaKabuterimon.",
    "Fragmento para evolucionar a MegaKabuterimon.",
    "Fragmento para evoluir para MegaKabuterimon."
  ],
  [
    "Fragmento para evoluir para Zudomon.",
    "Fragment used to evolve into Zudomon.",
    "Fragmento para evolucionar a Zudomon.",
    "Fragmento para evoluir para Zudomon."
  ],
  [
    "Fragmento para evoluir para WarGreymon.",
    "Fragment used to evolve into WarGreymon.",
    "Fragmento para evolucionar a WarGreymon.",
    "Fragmento para evoluir para WarGreymon."
  ],
  [
    "Fragmento para evoluir para MetalGarurumon.",
    "Fragment used to evolve into MetalGarurumon.",
    "Fragmento para evolucionar a MetalGarurumon.",
    "Fragmento para evoluir para MetalGarurumon."
  ],
  [
    "Fragmento para evoluir para Seraphimon.",
    "Fragment used to evolve into Seraphimon.",
    "Fragmento para evolucionar a Seraphimon.",
    "Fragmento para evoluir para Seraphimon."
  ],
  [
    "Fragmento para evoluir para Phoenixmon.",
    "Fragment used to evolve into Phoenixmon.",
    "Fragmento para evolucionar a Phoenixmon.",
    "Fragmento para evoluir para Phoenixmon."
  ],
  [
    "Fragmento para evoluir para HerculesKabuterimon.",
    "Fragment used to evolve into HerculesKabuterimon.",
    "Fragmento para evolucionar a HerculesKabuterimon.",
    "Fragmento para evoluir para HerculesKabuterimon."
  ],
  [
    "Fragmento para evoluir para Vikemon.",
    "Fragment used to evolve into Vikemon.",
    "Fragmento para evolucionar a Vikemon.",
    "Fragmento para evoluir para Vikemon."
  ],
  [
    "Usada para refinar equipamentos, aumentando seus atributos.",
    "Used to refine equipment, increasing its stats.",
    "Se usa para refinar equipos y aumentar sus atributos.",
    "Usada para refinar equipamentos, aumentando seus atributos."
  ],
  [
    "Expansor de Slot de Incubação",
    "Incubation Slot Expander",
    "Expansor de espacio de incubación",
    "Expansor de Slot de Incubação"
  ],
  [
    "Desbloqueia mais um slot de incubação para o jogador, até o limite de três.",
    "Unlocks one more incubation slot, up to three.",
    "Desbloquea un espacio de incubación adicional, hasta tres.",
    "Desbloqueia mais um slot de incubação para o jogador, até o limite de três."
  ],
  [
    "Disco de XP +1%",
    "XP Disc +1%",
    "Disco de XP +1%",
    "Disco de XP +1%"
  ],
  [
    "Concede instantaneamente 1% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 1% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 1% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 1% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Disco de XP +3%",
    "XP Disc +3%",
    "Disco de XP +3%",
    "Disco de XP +3%"
  ],
  [
    "Concede instantaneamente 3% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 3% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 3% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 3% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Disco de XP +5%",
    "XP Disc +5%",
    "Disco de XP +5%",
    "Disco de XP +5%"
  ],
  [
    "Concede instantaneamente 5% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 5% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 5% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 5% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Disco de XP +10%",
    "XP Disc +10%",
    "Disco de XP +10%",
    "Disco de XP +10%"
  ],
  [
    "Concede instantaneamente 10% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 10% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 10% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 10% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Disco de XP +15%",
    "XP Disc +15%",
    "Disco de XP +15%",
    "Disco de XP +15%"
  ],
  [
    "Concede instantaneamente 15% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 15% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 15% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 15% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Disco de XP +20%",
    "XP Disc +20%",
    "Disco de XP +20%",
    "Disco de XP +20%"
  ],
  [
    "Concede instantaneamente 20% da experiência necessária para o próximo nível do Digimon.",
    "Instantly grants 20% of the XP needed for the Digimon's next level.",
    "Otorga al instante un 20% de la XP necesaria para el siguiente nivel del Digimon.",
    "Concede instantaneamente 20% da experiência necessária para o próximo nível do Digimon."
  ],
  [
    "Digitama do elemento terra.",
    "Earth-element Digitama.",
    "Digitama del elemento tierra.",
    "Digitama do elemento terra."
  ],
  [
    "Digitama do elemento vento.",
    "Wind-element Digitama.",
    "Digitama del elemento viento.",
    "Digitama do elemento vento."
  ],
  [
    "Digitama do elemento luz.",
    "Light-element Digitama.",
    "Digitama del elemento luz.",
    "Digitama do elemento luz."
  ],
  [
    "Digitama do elemento trevas.",
    "Dark-element Digitama.",
    "Digitama del elemento oscuridad.",
    "Digitama do elemento trevas."
  ],
  [
    "Digitama do elemento trovão.",
    "Thunder-element Digitama.",
    "Digitama del elemento trueno.",
    "Digitama do elemento trovão."
  ],
  [
    "Digitama do elemento neutro.",
    "Neutral-element Digitama.",
    "Digitama del elemento neutro.",
    "Digitama do elemento neutro."
  ],
  [
    "Digitama do elemento gelo.",
    "Ice-element Digitama.",
    "Digitama del elemento hielo.",
    "Digitama do elemento gelo."
  ],
  [
    "Digitama do elemento metal.",
    "Steel-element Digitama.",
    "Digitama del elemento metal.",
    "Digitama do elemento metal."
  ],
  [
    "Código Infinito",
    "Infinite Code",
    "Código infinito",
    "Código Infinito"
  ],
  [
    "Código raro da Infinity Mountain usado para aumentar o IV mínimo de HP, ATK ou DEF durante o Rebirth.",
    "Rare Infinity Mountain code used to increase minimum HP, ATK or DEF IV during Rebirth.",
    "Código raro de Infinity Mountain que aumenta el IV mínimo de HP, ATK o DEF durante el renacimiento.",
    "Código raro da Infinity Mountain usado para aumentar o IV mínimo de HP, ATK ou DEF durante o Rebirth."
  ],
  [
    "+1 Storage",
    "+1 Storage",
    "+1 Almacén",
    "+1 Storage"
  ],
  [
    "Aumenta permanentemente a capacidade do Storage em 1 espaço.",
    "Permanently adds 1 storage slot.",
    "Añade permanentemente 1 espacio al almacén.",
    "Aumenta permanentemente a capacidade do Storage em 1 espaço."
  ],
  [
    "+5 Storage",
    "+5 Storage",
    "+5 Almacén",
    "+5 Storage"
  ],
  [
    "Aumenta permanentemente a capacidade do Storage em 5 espaços.",
    "Permanently adds 5 storage slots.",
    "Añade permanentemente 5 espacios al almacén.",
    "Aumenta permanentemente a capacidade do Storage em 5 espaços."
  ],
  [
    "+10 Storage",
    "+10 Storage",
    "+10 Almacén",
    "+10 Storage"
  ],
  [
    "Aumenta permanentemente a capacidade do Storage em 10 espaços.",
    "Permanently adds 10 storage slots.",
    "Añade permanentemente 10 espacios al almacén.",
    "Aumenta permanentemente a capacidade do Storage em 10 espaços."
  ],
  [
    "Fragmento para evoluir para Gigimon.",
    "Fragment used to evolve into Gigimon.",
    "Fragmento para evolucionar a Gigimon.",
    "Fragmento para evoluir para Gigimon."
  ],
  [
    "Fragmento para evoluir para Dorimon.",
    "Fragment used to evolve into Dorimon.",
    "Fragmento para evolucionar a Dorimon.",
    "Fragmento para evoluir para Dorimon."
  ],
  [
    "Fragmento para evoluir para Tsumemon.",
    "Fragment used to evolve into Tsumemon.",
    "Fragmento para evolucionar a Tsumemon.",
    "Fragmento para evoluir para Tsumemon."
  ],
  [
    "Fragmento para evoluir para Minomon.",
    "Fragment used to evolve into Minomon.",
    "Fragmento para evolucionar a Minomon.",
    "Fragmento para evoluir para Minomon."
  ],
  [
    "Fragmento para evoluir para Gummymon.",
    "Fragment used to evolve into Gummymon.",
    "Fragmento para evolucionar a Gummymon.",
    "Fragmento para evoluir para Gummymon."
  ],
  [
    "Fragmento para evoluir para Chocomon.",
    "Fragment used to evolve into Chocomon.",
    "Fragmento para evolucionar a Chocomon.",
    "Fragmento para evoluir para Chocomon."
  ],
  [
    "Fragmento para evoluir para Koemon.",
    "Fragment used to evolve into Koemon.",
    "Fragmento para evolucionar a Koemon.",
    "Fragmento para evoluir para Koemon."
  ],
  [
    "Fragmento para evoluir para Monmon.",
    "Fragment used to evolve into Monmon.",
    "Fragmento para evolucionar a Monmon.",
    "Fragmento para evoluir para Monmon."
  ],
  [
    "Fragmento para evoluir para Etemon.",
    "Fragment used to evolve into Etemon.",
    "Fragmento para evolucionar a Etemon.",
    "Fragmento para evoluir para Etemon."
  ],
  [
    "Fragmento para evoluir para Bibimon.",
    "Fragment used to evolve into Bibimon.",
    "Fragmento para evolucionar a Bibimon.",
    "Fragmento para evoluir para Bibimon."
  ],
  [
    "Fragmento para evoluir para Kokuwamon.",
    "Fragment used to evolve into Kokuwamon.",
    "Fragmento para evolucionar a Kokuwamon.",
    "Fragmento para evoluir para Kokuwamon."
  ],
  [
    "Fragmento para evoluir para Pusurimon.",
    "Fragment used to evolve into Pusurimon.",
    "Fragmento para evolucionar a Pusurimon.",
    "Fragmento para evoluir para Pusurimon."
  ],
  [
    "Fragmento para evoluir para Chibimon.",
    "Fragment used to evolve into Chibimon.",
    "Fragmento para evolucionar a Chibimon.",
    "Fragmento para evoluir para Chibimon."
  ],
  [
    "Fragmento para evoluir para Hiyarimon.",
    "Fragment used to evolve into Hiyarimon.",
    "Fragmento para evolucionar a Hiyarimon.",
    "Fragmento para evoluir para Hiyarimon."
  ],
  [
    "Fragmento para evoluir para Sakuttomon.",
    "Fragment used to evolve into Sakuttomon.",
    "Fragmento para evolucionar a Sakuttomon.",
    "Fragmento para evoluir para Sakuttomon."
  ],
  [
    "Fragmento para evoluir para Guilmon.",
    "Fragment used to evolve into Guilmon.",
    "Fragmento para evolucionar a Guilmon.",
    "Fragmento para evoluir para Guilmon."
  ],
  [
    "Fragmento para evoluir para DORUmon.",
    "Fragment used to evolve into DORUmon.",
    "Fragmento para evolucionar a DORUmon.",
    "Fragmento para evoluir para DORUmon."
  ],
  [
    "Fragmento para evoluir para Keramon.",
    "Fragment used to evolve into Keramon.",
    "Fragmento para evolucionar a Keramon.",
    "Fragmento para evoluir para Keramon."
  ],
  [
    "Fragmento para evoluir para Wormmon.",
    "Fragment used to evolve into Wormmon.",
    "Fragmento para evolucionar a Wormmon.",
    "Fragmento para evoluir para Wormmon."
  ],
  [
    "Fragmento para evoluir para Terriermon.",
    "Fragment used to evolve into Terriermon.",
    "Fragmento para evolucionar a Terriermon.",
    "Fragmento para evoluir para Terriermon."
  ],
  [
    "Fragmento para evoluir para Lopmon.",
    "Fragment used to evolve into Lopmon.",
    "Fragmento para evolucionar a Lopmon.",
    "Fragmento para evoluir para Lopmon."
  ],
  [
    "Fragmento para evoluir para Pulsemon.",
    "Fragment used to evolve into Pulsemon.",
    "Fragmento para evolucionar a Pulsemon.",
    "Fragmento para evoluir para Pulsemon."
  ],
  [
    "Fragmento para evoluir para V-mon.",
    "Fragment used to evolve into V-mon.",
    "Fragmento para evolucionar a V-mon.",
    "Fragmento para evoluir para V-mon."
  ],
  [
    "Fragmento para evoluir para Blucomon.",
    "Fragment used to evolve into Blucomon.",
    "Fragmento para evolucionar a Blucomon.",
    "Fragmento para evoluir para Blucomon."
  ],
  [
    "Fragmento para evoluir para Ryudamon.",
    "Fragment used to evolve into Ryudamon.",
    "Fragmento para evolucionar a Ryudamon.",
    "Fragmento para evoluir para Ryudamon."
  ],
  [
    "Fragmento para evoluir para Growmon.",
    "Fragment used to evolve into Growmon.",
    "Fragmento para evolucionar a Growmon.",
    "Fragmento para evoluir para Growmon."
  ],
  [
    "Fragmento para evoluir para DORUgamon.",
    "Fragment used to evolve into DORUgamon.",
    "Fragmento para evolucionar a DORUgamon.",
    "Fragmento para evoluir para DORUgamon."
  ],
  [
    "Fragmento para evoluir para Chrysalimon.",
    "Fragment used to evolve into Chrysalimon.",
    "Fragmento para evolucionar a Chrysalimon.",
    "Fragmento para evoluir para Chrysalimon."
  ],
  [
    "Fragmento para evoluir para Stingmon.",
    "Fragment used to evolve into Stingmon.",
    "Fragmento para evolucionar a Stingmon.",
    "Fragmento para evoluir para Stingmon."
  ],
  [
    "Fragmento para evoluir para Gargomon.",
    "Fragment used to evolve into Gargomon.",
    "Fragmento para evolucionar a Gargomon.",
    "Fragmento para evoluir para Gargomon."
  ],
  [
    "Fragmento para evoluir para Turuiemon.",
    "Fragment used to evolve into Turuiemon.",
    "Fragmento para evolucionar a Turuiemon.",
    "Fragmento para evoluir para Turuiemon."
  ],
  [
    "Fragmento para evoluir para Bulkmon.",
    "Fragment used to evolve into Bulkmon.",
    "Fragmento para evolucionar a Bulkmon.",
    "Fragmento para evoluir para Bulkmon."
  ],
  [
    "Fragmento para evoluir para XV-mon.",
    "Fragment used to evolve into XV-mon.",
    "Fragmento para evolucionar a XV-mon.",
    "Fragmento para evoluir para XV-mon."
  ],
  [
    "Fragmento para evoluir para Paledramon.",
    "Fragment used to evolve into Paledramon.",
    "Fragmento para evolucionar a Paledramon.",
    "Fragmento para evoluir para Paledramon."
  ],
  [
    "Fragmento para evoluir para Ginryumon.",
    "Fragment used to evolve into Ginryumon.",
    "Fragmento para evolucionar a Ginryumon.",
    "Fragmento para evoluir para Ginryumon."
  ],
  [
    "Fragmento para evoluir para Megalo Growmon.",
    "Fragment used to evolve into Megalo Growmon.",
    "Fragmento para evolucionar a Megalo Growmon.",
    "Fragmento para evoluir para Megalo Growmon."
  ],
  [
    "Fragmento para evoluir para DORUguremon.",
    "Fragment used to evolve into DORUguremon.",
    "Fragmento para evolucionar a DORUguremon.",
    "Fragmento para evoluir para DORUguremon."
  ],
  [
    "Fragmento para evoluir para Infermon.",
    "Fragment used to evolve into Infermon.",
    "Fragmento para evolucionar a Infermon.",
    "Fragmento para evoluir para Infermon."
  ],
  [
    "Fragmento para evoluir para Jewelbeemon.",
    "Fragment used to evolve into Jewelbeemon.",
    "Fragmento para evolucionar a Jewelbeemon.",
    "Fragmento para evoluir para Jewelbeemon."
  ],
  [
    "Fragmento para evoluir para Rapidmon Perfect.",
    "Fragment used to evolve into Rapidmon Perfect.",
    "Fragmento para evolucionar a Rapidmon Perfect.",
    "Fragmento para evoluir para Rapidmon Perfect."
  ],
  [
    "Fragmento para evoluir para Andiramon.",
    "Fragment used to evolve into Andiramon.",
    "Fragmento para evolucionar a Andiramon.",
    "Fragmento para evoluir para Andiramon."
  ],
  [
    "Fragmento para evoluir para Boutmon.",
    "Fragment used to evolve into Boutmon.",
    "Fragmento para evolucionar a Boutmon.",
    "Fragmento para evoluir para Boutmon."
  ],
  [
    "Fragmento para evoluir para Paildramon.",
    "Fragment used to evolve into Paildramon.",
    "Fragmento para evolucionar a Paildramon.",
    "Fragmento para evoluir para Paildramon."
  ],
  [
    "Fragmento para evoluir para Crys Paledramon.",
    "Fragment used to evolve into Crys Paledramon.",
    "Fragmento para evolucionar a Crys Paledramon.",
    "Fragmento para evoluir para Crys Paledramon."
  ],
  [
    "Fragmento para evoluir para Hisyaryumon.",
    "Fragment used to evolve into Hisyaryumon.",
    "Fragmento para evolucionar a Hisyaryumon.",
    "Fragmento para evoluir para Hisyaryumon."
  ],
  [
    "Fragmento para evoluir para Guardromon.",
    "Fragment used to evolve into Guardromon.",
    "Fragmento para evolucionar a Guardromon.",
    "Fragmento para evoluir para Guardromon."
  ],
  [
    "Fragmento para evoluir para Algomon (Baby II).",
    "Fragment used to evolve into Algomon (Baby II).",
    "Fragmento para evolucionar a Algomon (Baby II).",
    "Fragmento para evoluir para Algomon (Baby II)."
  ],
  [
    "Fragmento para evoluir para Algomon (Child).",
    "Fragment used to evolve into Algomon (Child).",
    "Fragmento para evolucionar a Algomon (Child).",
    "Fragmento para evoluir para Algomon (Child)."
  ],
  [
    "Fragmento para evoluir para Algomon (Adult).",
    "Fragment used to evolve into Algomon (Adult).",
    "Fragmento para evolucionar a Algomon (Adult).",
    "Fragmento para evoluir para Algomon (Adult)."
  ],
  [
    "Fragmento para evoluir para Algomon (Perfect).",
    "Fragment used to evolve into Algomon (Perfect).",
    "Fragmento para evolucionar a Algomon (Perfect).",
    "Fragmento para evoluir para Algomon (Perfect)."
  ],
  [
    "Fragmento para evoluir para Missimon.",
    "Fragment used to evolve into Missimon.",
    "Fragmento para evolucionar a Missimon.",
    "Fragmento para evoluir para Missimon."
  ],
  [
    "Fragmento para evoluir para Commandramon.",
    "Fragment used to evolve into Commandramon.",
    "Fragmento para evolucionar a Commandramon.",
    "Fragmento para evoluir para Commandramon."
  ],
  [
    "Fragmento para evoluir para Sealsdramon.",
    "Fragment used to evolve into Sealsdramon.",
    "Fragmento para evolucionar a Sealsdramon.",
    "Fragmento para evoluir para Sealsdramon."
  ],
  [
    "Fragmento para evoluir para Tankdramon.",
    "Fragment used to evolve into Tankdramon.",
    "Fragmento para evolucionar a Tankdramon.",
    "Fragmento para evoluir para Tankdramon."
  ],
  [
    "Fragmento para evoluir para Kapurimon.",
    "Fragment used to evolve into Kapurimon.",
    "Fragmento para evolucionar a Kapurimon.",
    "Fragmento para evoluir para Kapurimon."
  ],
  [
    "Fragmento para evoluir para Impmon.",
    "Fragment used to evolve into Impmon.",
    "Fragmento para evolucionar a Impmon.",
    "Fragmento para evoluir para Impmon."
  ],
  [
    "Fragmento para evoluir para Bakemon.",
    "Fragment used to evolve into Bakemon.",
    "Fragmento para evolucionar a Bakemon.",
    "Fragmento para evoluir para Bakemon."
  ],
  [
    "Fragmento para evoluir para Myotismon.",
    "Fragment used to evolve into Myotismon.",
    "Fragmento para evolucionar a Myotismon.",
    "Fragmento para evoluir para Myotismon."
  ],
  [
    "Fragmento para evoluir para Otamamon.",
    "Fragment used to evolve into Otamamon.",
    "Fragmento para evolucionar a Otamamon.",
    "Fragmento para evoluir para Otamamon."
  ],
  [
    "Fragmento para evoluir para Gekomon.",
    "Fragment used to evolve into Gekomon.",
    "Fragmento para evolucionar a Gekomon.",
    "Fragmento para evoluir para Gekomon."
  ],
  [
    "Fragmento para evoluir para ShogunGekomon.",
    "Fragment used to evolve into ShogunGekomon.",
    "Fragmento para evolucionar a ShogunGekomon.",
    "Fragmento para evoluir para ShogunGekomon."
  ],
  [
    "Fragmento para evoluir para Pickmon.",
    "Fragment used to evolve into Pickmon.",
    "Fragmento para evolucionar a Pickmon.",
    "Fragmento para evoluir para Pickmon."
  ],
  [
    "Fragmento para evoluir para Starmons.",
    "Fragment used to evolve into Starmons.",
    "Fragmento para evolucionar a Starmons.",
    "Fragmento para evoluir para Starmons."
  ],
  [
    "Fragmento para evoluir para Shoutmon.",
    "Fragment used to evolve into Shoutmon.",
    "Fragmento para evolucionar a Shoutmon.",
    "Fragmento para evoluir para Shoutmon."
  ],
  [
    "Fragmento para evoluir para OmegaShoutmon.",
    "Fragment used to evolve into OmegaShoutmon.",
    "Fragmento para evolucionar a OmegaShoutmon.",
    "Fragmento para evoluir para OmegaShoutmon."
  ],
  [
    "Fragmento para evoluir para Pagumon.",
    "Fragment used to evolve into Pagumon.",
    "Fragmento para evolucionar a Pagumon.",
    "Fragmento para evoluir para Pagumon."
  ],
  [
    "Fragmento para evoluir para Gazimon.",
    "Fragment used to evolve into Gazimon.",
    "Fragmento para evolucionar a Gazimon.",
    "Fragmento para evoluir para Gazimon."
  ],
  [
    "Fragmento para evoluir para Devidramon.",
    "Fragment used to evolve into Devidramon.",
    "Fragmento para evolucionar a Devidramon.",
    "Fragmento para evoluir para Devidramon."
  ],
  [
    "Fragmento para evoluir para Cyberdramon.",
    "Fragment used to evolve into Cyberdramon.",
    "Fragmento para evolucionar a Cyberdramon.",
    "Fragmento para evoluir para Cyberdramon."
  ],
  [
    "Fragmento para evoluir para Kakkinmon.",
    "Fragment used to evolve into Kakkinmon.",
    "Fragmento para evolucionar a Kakkinmon.",
    "Fragmento para evoluir para Kakkinmon."
  ],
  [
    "Fragmento para evoluir para Ludomon.",
    "Fragment used to evolve into Ludomon.",
    "Fragmento para evolucionar a Ludomon.",
    "Fragmento para evoluir para Ludomon."
  ],
  [
    "Fragmento para evoluir para TiaLudomon.",
    "Fragment used to evolve into TiaLudomon.",
    "Fragmento para evolucionar a TiaLudomon.",
    "Fragmento para evoluir para TiaLudomon."
  ],
  [
    "Fragmento para evoluir para Durandamon.",
    "Fragment used to evolve into Durandamon.",
    "Fragmento para evolucionar a Durandamon.",
    "Fragmento para evoluir para Durandamon."
  ],
  [
    "Fragmento para evoluir para Gurimon.",
    "Fragment used to evolve into Gurimon.",
    "Fragmento para evolucionar a Gurimon.",
    "Fragmento para evoluir para Gurimon."
  ],
  [
    "Fragmento para evoluir para Andromon.",
    "Fragment used to evolve into Andromon.",
    "Fragmento para evolucionar a Andromon.",
    "Fragmento para evoluir para Andromon."
  ],
  [
    "Fragmento para evoluir para Kyokyomon.",
    "Fragment used to evolve into Kyokyomon.",
    "Fragmento para evolucionar a Kyokyomon.",
    "Fragmento para evoluir para Kyokyomon."
  ],
  [
    "Fragmento para evoluir para Dracomon.",
    "Fragment used to evolve into Dracomon.",
    "Fragmento para evolucionar a Dracomon.",
    "Fragmento para evoluir para Dracomon."
  ],
  [
    "Fragmento para evoluir para Coredramon (Blue).",
    "Fragment used to evolve into Coredramon (Blue).",
    "Fragmento para evolucionar a Coredramon (Blue).",
    "Fragmento para evoluir para Coredramon (Blue)."
  ],
  [
    "Fragmento para evoluir para Wingdramon.",
    "Fragment used to evolve into Wingdramon.",
    "Fragmento para evolucionar a Wingdramon.",
    "Fragmento para evoluir para Wingdramon."
  ],
  [
    "Fragmento para evoluir para Betamon.",
    "Fragment used to evolve into Betamon.",
    "Fragmento para evolucionar a Betamon.",
    "Fragmento para evoluir para Betamon."
  ],
  [
    "Fragmento para evoluir para Seadramon.",
    "Fragment used to evolve into Seadramon.",
    "Fragmento para evolucionar a Seadramon.",
    "Fragmento para evoluir para Seadramon."
  ],
  [
    "Fragmento para evoluir para MegaSeadramon.",
    "Fragment used to evolve into MegaSeadramon.",
    "Fragmento para evolucionar a MegaSeadramon.",
    "Fragmento para evoluir para MegaSeadramon."
  ],
  [
    "Fragmento para evoluir para Bowmon.",
    "Fragment used to evolve into Bowmon.",
    "Fragmento para evolucionar a Bowmon.",
    "Fragmento para evoluir para Bowmon."
  ],
  [
    "Fragmento para evoluir para Salamon.",
    "Fragment used to evolve into Salamon.",
    "Fragmento para evolucionar a Salamon.",
    "Fragmento para evoluir para Salamon."
  ],
  [
    "Fragmento para evoluir para BlackGatomon.",
    "Fragment used to evolve into BlackGatomon.",
    "Fragmento para evolucionar a BlackGatomon.",
    "Fragmento para evoluir para BlackGatomon."
  ],
  [
    "Fragmento para evoluir para LadyDevimon.",
    "Fragment used to evolve into LadyDevimon.",
    "Fragmento para evolucionar a LadyDevimon.",
    "Fragmento para evoluir para LadyDevimon."
  ],
  [
    "Fragmento para evoluir para Yarmon.",
    "Fragment used to evolve into Yarmon.",
    "Fragmento para evolucionar a Yarmon.",
    "Fragmento para evoluir para Yarmon."
  ],
  [
    "Fragmento para evoluir para Loogamon.",
    "Fragment used to evolve into Loogamon.",
    "Fragmento para evolucionar a Loogamon.",
    "Fragmento para evoluir para Loogamon."
  ],
  [
    "Fragmento para evoluir para Fangmon.",
    "Fragment used to evolve into Fangmon.",
    "Fragmento para evolucionar a Fangmon.",
    "Fragmento para evoluir para Fangmon."
  ],
  [
    "Fragmento para evoluir para Astamon.",
    "Fragment used to evolve into Astamon.",
    "Fragmento para evolucionar a Astamon.",
    "Fragmento para evoluir para Astamon."
  ],
  [
    "Fragmento para evoluir para Chapmon.",
    "Fragment used to evolve into Chapmon.",
    "Fragmento para evolucionar a Chapmon.",
    "Fragmento para evoluir para Chapmon."
  ],
  [
    "Fragmento para evoluir para Kamemon.",
    "Fragment used to evolve into Kamemon.",
    "Fragmento para evolucionar a Kamemon.",
    "Fragmento para evoluir para Kamemon."
  ],
  [
    "Fragmento para evoluir para Gawappamon.",
    "Fragment used to evolve into Gawappamon.",
    "Fragmento para evolucionar a Gawappamon.",
    "Fragmento para evoluir para Gawappamon."
  ],
  [
    "Fragmento para evoluir para GrapLeomon.",
    "Fragment used to evolve into GrapLeomon.",
    "Fragmento para evolucionar a GrapLeomon.",
    "Fragmento para evoluir para GrapLeomon."
  ],
  [
    "Fragmento para evoluir para Hopmon.",
    "Fragment used to evolve into Hopmon.",
    "Fragmento para evolucionar a Hopmon.",
    "Fragmento para evoluir para Hopmon."
  ],
  [
    "Fragmento para evoluir para Bearmon.",
    "Fragment used to evolve into Bearmon.",
    "Fragmento para evolucionar a Bearmon.",
    "Fragmento para evoluir para Bearmon."
  ],
  [
    "Fragmento para evoluir para Gryzmon.",
    "Fragment used to evolve into Gryzmon.",
    "Fragmento para evolucionar a Gryzmon.",
    "Fragmento para evoluir para Gryzmon."
  ],
  [
    "Fragmento para evoluir para Sunmon.",
    "Fragment used to evolve into Sunmon.",
    "Fragmento para evolucionar a Sunmon.",
    "Fragmento para evoluir para Sunmon."
  ],
  [
    "Fragmento para evoluir para Coronamon.",
    "Fragment used to evolve into Coronamon.",
    "Fragmento para evolucionar a Coronamon.",
    "Fragmento para evoluir para Coronamon."
  ],
  [
    "Fragmento para evoluir para Firamon.",
    "Fragment used to evolve into Firamon.",
    "Fragmento para evolucionar a Firamon.",
    "Fragmento para evoluir para Firamon."
  ],
  [
    "Fragmento para evoluir para Flaremon.",
    "Fragment used to evolve into Flaremon.",
    "Fragmento para evolucionar a Flaremon.",
    "Fragmento para evoluir para Flaremon."
  ],
  [
    "Fragmento para evoluir para Budmon.",
    "Fragment used to evolve into Budmon.",
    "Fragmento para evolucionar a Budmon.",
    "Fragmento para evoluir para Budmon."
  ],
  [
    "Fragmento para evoluir para Lalamon.",
    "Fragment used to evolve into Lalamon.",
    "Fragmento para evolucionar a Lalamon.",
    "Fragmento para evoluir para Lalamon."
  ],
  [
    "Fragmento para evoluir para Sunflowmon.",
    "Fragment used to evolve into Sunflowmon.",
    "Fragmento para evolucionar a Sunflowmon.",
    "Fragmento para evoluir para Sunflowmon."
  ],
  [
    "Fragmento para evoluir para Lilamon.",
    "Fragment used to evolve into Lilamon.",
    "Fragmento para evolucionar a Lilamon.",
    "Fragmento para evoluir para Lilamon."
  ],
  [
    "Fragmento para evoluir para Kyaromon.",
    "Fragment used to evolve into Kyaromon.",
    "Fragmento para evolucionar a Kyaromon.",
    "Fragmento para evoluir para Kyaromon."
  ],
  [
    "Fragmento para evoluir para Gaomon.",
    "Fragment used to evolve into Gaomon.",
    "Fragmento para evolucionar a Gaomon.",
    "Fragmento para evoluir para Gaomon."
  ],
  [
    "Fragmento para evoluir para Gaogamon.",
    "Fragment used to evolve into Gaogamon.",
    "Fragmento para evolucionar a Gaogamon.",
    "Fragmento para evoluir para Gaogamon."
  ],
  [
    "Fragmento para evoluir para MachGaogamon.",
    "Fragment used to evolve into MachGaogamon.",
    "Fragmento para evolucionar a MachGaogamon.",
    "Fragmento para evoluir para MachGaogamon."
  ],
  [
    "Fragmento para evoluir para Xiaomon.",
    "Fragment used to evolve into Xiaomon.",
    "Fragmento para evolucionar a Xiaomon.",
    "Fragmento para evoluir para Xiaomon."
  ],
  [
    "Fragmento para evoluir para Labramon.",
    "Fragment used to evolve into Labramon.",
    "Fragmento para evolucionar a Labramon.",
    "Fragmento para evoluir para Labramon."
  ],
  [
    "Fragmento para evoluir para Dobermon.",
    "Fragment used to evolve into Dobermon.",
    "Fragmento para evolucionar a Dobermon.",
    "Fragmento para evoluir para Dobermon."
  ],
  [
    "Fragmento para evoluir para Cerberumon.",
    "Fragment used to evolve into Cerberumon.",
    "Fragmento para evolucionar a Cerberumon.",
    "Fragmento para evoluir para Cerberumon."
  ],
  [
    "Fragmento para evoluir para Candmon.",
    "Fragment used to evolve into Candmon.",
    "Fragmento para evolucionar a Candmon.",
    "Fragmento para evoluir para Candmon."
  ],
  [
    "Fragmento para evoluir para Candlemon.",
    "Fragment used to evolve into Candlemon.",
    "Fragmento para evolucionar a Candlemon.",
    "Fragmento para evoluir para Candlemon."
  ],
  [
    "Fragmento para evoluir para Meramon.",
    "Fragment used to evolve into Meramon.",
    "Fragmento para evolucionar a Meramon.",
    "Fragmento para evoluir para Meramon."
  ],
  [
    "Fragmento para evoluir para SkullMeramon.",
    "Fragment used to evolve into SkullMeramon.",
    "Fragmento para evolucionar a SkullMeramon.",
    "Fragmento para evoluir para SkullMeramon."
  ],
  [
    "Fragmento para evoluir para Babydmon.",
    "Fragment used to evolve into Babydmon.",
    "Fragmento para evolucionar a Babydmon.",
    "Fragmento para evoluir para Babydmon."
  ],
  [
    "Fragmento para evoluir para Hackmon.",
    "Fragment used to evolve into Hackmon.",
    "Fragmento para evolucionar a Hackmon.",
    "Fragmento para evoluir para Hackmon."
  ],
  [
    "Fragmento para evoluir para Bao Hackmon.",
    "Fragment used to evolve into Bao Hackmon.",
    "Fragmento para evolucionar a Bao Hackmon.",
    "Fragmento para evoluir para Bao Hackmon."
  ],
  [
    "Fragmento para evoluir para SaviorHackmon.",
    "Fragment used to evolve into SaviorHackmon.",
    "Fragmento para evolucionar a SaviorHackmon.",
    "Fragmento para evoluir para SaviorHackmon."
  ],
  [
    "Fragmento para evoluir para Frimon.",
    "Fragment used to evolve into Frimon.",
    "Fragmento para evolucionar a Frimon.",
    "Fragmento para evoluir para Frimon."
  ],
  [
    "Fragmento para evoluir para Lunamon.",
    "Fragment used to evolve into Lunamon.",
    "Fragmento para evolucionar a Lunamon.",
    "Fragmento para evoluir para Lunamon."
  ],
  [
    "Fragmento para evoluir para Lekismon.",
    "Fragment used to evolve into Lekismon.",
    "Fragmento para evolucionar a Lekismon.",
    "Fragmento para evoluir para Lekismon."
  ],
  [
    "Fragmento para evoluir para Crescemon.",
    "Fragment used to evolve into Crescemon.",
    "Fragmento para evolucionar a Crescemon.",
    "Fragmento para evoluir para Crescemon."
  ],
  [
    "Fragmento para evoluir para Ganimon.",
    "Fragment used to evolve into Ganimon.",
    "Fragmento para evolucionar a Ganimon.",
    "Fragmento para evoluir para Ganimon."
  ],
  [
    "Fragmento para evoluir para Hookmon.",
    "Fragment used to evolve into Hookmon.",
    "Fragmento para evolucionar a Hookmon.",
    "Fragmento para evoluir para Hookmon."
  ],
  [
    "Fragmento para evoluir para MarineDevimon.",
    "Fragment used to evolve into MarineDevimon.",
    "Fragmento para evolucionar a MarineDevimon.",
    "Fragmento para evoluir para MarineDevimon."
  ],
  [
    "Fragmento para evoluir para Wanyamon.",
    "Fragment used to evolve into Wanyamon.",
    "Fragmento para evolucionar a Wanyamon.",
    "Fragmento para evoluir para Wanyamon."
  ],
  [
    "Fragmento para evoluir para Liollmon.",
    "Fragment used to evolve into Liollmon.",
    "Fragmento para evolucionar a Liollmon.",
    "Fragmento para evoluir para Liollmon."
  ],
  [
    "Fragmento para evoluir para Liamon.",
    "Fragment used to evolve into Liamon.",
    "Fragmento para evolucionar a Liamon.",
    "Fragmento para evoluir para Liamon."
  ],
  [
    "Fragmento para evoluir para LoaderLiomon.",
    "Fragment used to evolve into LoaderLiomon.",
    "Fragmento para evolucionar a LoaderLiomon.",
    "Fragmento para evoluir para LoaderLiomon."
  ],
  [
    "Fragmento para evoluir para Puroromon.",
    "Fragment used to evolve into Puroromon.",
    "Fragmento para evolucionar a Puroromon.",
    "Fragmento para evoluir para Puroromon."
  ],
  [
    "Fragmento para evoluir para Funbeemon.",
    "Fragment used to evolve into Funbeemon.",
    "Fragmento para evolucionar a Funbeemon.",
    "Fragmento para evoluir para Funbeemon."
  ],
  [
    "Fragmento para evoluir para Waspmon.",
    "Fragment used to evolve into Waspmon.",
    "Fragmento para evolucionar a Waspmon.",
    "Fragmento para evoluir para Waspmon."
  ],
  [
    "Fragmento para evoluir para CannonBeemon.",
    "Fragment used to evolve into CannonBeemon.",
    "Fragmento para evolucionar a CannonBeemon.",
    "Fragmento para evoluir para CannonBeemon."
  ],
  [
    "Fragmento para evoluir para Poromon.",
    "Fragment used to evolve into Poromon.",
    "Fragmento para evolucionar a Poromon.",
    "Fragmento para evoluir para Poromon."
  ],
  [
    "Fragmento para evoluir para Hawkmon.",
    "Fragment used to evolve into Hawkmon.",
    "Fragmento para evolucionar a Hawkmon.",
    "Fragmento para evoluir para Hawkmon."
  ],
  [
    "Fragmento para evoluir para Aquilamon.",
    "Fragment used to evolve into Aquilamon.",
    "Fragmento para evolucionar a Aquilamon.",
    "Fragmento para evoluir para Aquilamon."
  ],
  [
    "Fragmento para evoluir para Silphymon.",
    "Fragment used to evolve into Silphymon.",
    "Fragmento para evolucionar a Silphymon.",
    "Fragmento para evoluir para Silphymon."
  ],
  [
    "Fragmento para evoluir para Cupimon.",
    "Fragment used to evolve into Cupimon.",
    "Fragmento para evolucionar a Cupimon.",
    "Fragmento para evoluir para Cupimon."
  ],
  [
    "Fragmento para evoluir para Plotmon.",
    "Fragment used to evolve into Plotmon.",
    "Fragmento para evolucionar a Plotmon.",
    "Fragmento para evoluir para Plotmon."
  ],
  [
    "Fragmento para evoluir para Tailmon.",
    "Fragment used to evolve into Tailmon.",
    "Fragmento para evolucionar a Tailmon.",
    "Fragmento para evoluir para Tailmon."
  ],
  [
    "Fragmento para evoluir para Angewomon.",
    "Fragment used to evolve into Angewomon.",
    "Fragmento para evolucionar a Angewomon.",
    "Fragmento para evoluir para Angewomon."
  ],
  [
    "Fragmento para evoluir para Pinamon.",
    "Fragment used to evolve into Pinamon.",
    "Fragmento para evolucionar a Pinamon.",
    "Fragmento para evoluir para Pinamon."
  ],
  [
    "Fragmento para evoluir para Pomumon.",
    "Fragment used to evolve into Pomumon.",
    "Fragmento para evolucionar a Pomumon.",
    "Fragmento para evoluir para Pomumon."
  ],
  [
    "Fragmento para evoluir para Parasaurmon.",
    "Fragment used to evolve into Parasaurmon.",
    "Fragmento para evolucionar a Parasaurmon.",
    "Fragmento para evoluir para Parasaurmon."
  ],
  [
    "Fragmento para evoluir para Parrotmon.",
    "Fragment used to evolve into Parrotmon.",
    "Fragmento para evolucionar a Parrotmon.",
    "Fragmento para evoluir para Parrotmon."
  ],
  [
    "Fragmento para evoluir para Puyoyomon.",
    "Fragment used to evolve into Puyoyomon.",
    "Fragmento para evolucionar a Puyoyomon.",
    "Fragmento para evoluir para Puyoyomon."
  ],
  [
    "Fragmento para evoluir para Jellymon.",
    "Fragment used to evolve into Jellymon.",
    "Fragmento para evolucionar a Jellymon.",
    "Fragmento para evoluir para Jellymon."
  ],
  [
    "Fragmento para evoluir para TeslaJellymon.",
    "Fragment used to evolve into TeslaJellymon.",
    "Fragmento para evolucionar a TeslaJellymon.",
    "Fragmento para evoluir para TeslaJellymon."
  ],
  [
    "Fragmento para evoluir para Amphimon.",
    "Fragment used to evolve into Amphimon.",
    "Fragmento para evolucionar a Amphimon.",
    "Fragmento para evoluir para Amphimon."
  ],
  [
    "Fragmento para evoluir para Bosamon.",
    "Fragment used to evolve into Bosamon.",
    "Fragmento para evolucionar a Bosamon.",
    "Fragmento para evoluir para Bosamon."
  ],
  [
    "Fragmento para evoluir para Angoramon.",
    "Fragment used to evolve into Angoramon.",
    "Fragmento para evolucionar a Angoramon.",
    "Fragmento para evoluir para Angoramon."
  ],
  [
    "Fragmento para evoluir para SymbareAngoramon.",
    "Fragment used to evolve into SymbareAngoramon.",
    "Fragmento para evolucionar a SymbareAngoramon.",
    "Fragmento para evoluir para SymbareAngoramon."
  ],
  [
    "Fragmento para evoluir para Lamortmon.",
    "Fragment used to evolve into Lamortmon.",
    "Fragmento para evolucionar a Lamortmon.",
    "Fragmento para evoluir para Lamortmon."
  ],
  [
    "Fragmento para evoluir para Pokomon.",
    "Fragment used to evolve into Pokomon.",
    "Fragmento para evolucionar a Pokomon.",
    "Fragmento para evoluir para Pokomon."
  ],
  [
    "Fragmento para evoluir para Renamon.",
    "Fragment used to evolve into Renamon.",
    "Fragmento para evolucionar a Renamon.",
    "Fragmento para evoluir para Renamon."
  ],
  [
    "Fragmento para evoluir para Kyubimon.",
    "Fragment used to evolve into Kyubimon.",
    "Fragmento para evolucionar a Kyubimon.",
    "Fragmento para evoluir para Kyubimon."
  ],
  [
    "Fragmento para evoluir para Taomon.",
    "Fragment used to evolve into Taomon.",
    "Fragmento para evolucionar a Taomon.",
    "Fragmento para evoluir para Taomon."
  ],
  [
    "Fragmento para evoluir para Goromon.",
    "Fragment used to evolve into Goromon.",
    "Fragmento para evolucionar a Goromon.",
    "Fragmento para evoluir para Goromon."
  ],
  [
    "Fragmento para evoluir para Sunarizamon.",
    "Fragment used to evolve into Sunarizamon.",
    "Fragmento para evolucionar a Sunarizamon.",
    "Fragmento para evoluir para Sunarizamon."
  ],
  [
    "Fragmento para evoluir para Vermilimon.",
    "Fragment used to evolve into Vermilimon.",
    "Fragmento para evolucionar a Vermilimon.",
    "Fragmento para evoluir para Vermilimon."
  ],
  [
    "Fragmento para evoluir para SkullGreymon.",
    "Fragment used to evolve into SkullGreymon.",
    "Fragmento para evolucionar a SkullGreymon.",
    "Fragmento para evoluir para SkullGreymon."
  ],
  [
    "Fragmento para evoluir para Morphomon.",
    "Fragment used to evolve into Morphomon.",
    "Fragmento para evolucionar a Morphomon.",
    "Fragmento para evoluir para Morphomon."
  ],
  [
    "Fragmento para evoluir para Dokugumon.",
    "Fragment used to evolve into Dokugumon.",
    "Fragmento para evolucionar a Dokugumon.",
    "Fragmento para evoluir para Dokugumon."
  ],
  [
    "Fragmento para evoluir para Okuwamon.",
    "Fragment used to evolve into Okuwamon.",
    "Fragmento para evolucionar a Okuwamon.",
    "Fragmento para evoluir para Okuwamon."
  ],
  [
    "Fragmento para evoluir para Kotemon.",
    "Fragment used to evolve into Kotemon.",
    "Fragmento para evolucionar a Kotemon.",
    "Fragmento para evoluir para Kotemon."
  ],
  [
    "Fragmento para evoluir para Gladimon.",
    "Fragment used to evolve into Gladimon.",
    "Fragmento para evolucionar a Gladimon.",
    "Fragmento para evoluir para Gladimon."
  ],
  [
    "Fragmento para evoluir para Knightmon.",
    "Fragment used to evolve into Knightmon.",
    "Fragmento para evolucionar a Knightmon.",
    "Fragmento para evoluir para Knightmon."
  ],
  [
    "Fragmento para evoluir para Upamon.",
    "Fragment used to evolve into Upamon.",
    "Fragmento para evolucionar a Upamon.",
    "Fragmento para evoluir para Upamon."
  ],
  [
    "Fragmento para evoluir para Armadimon.",
    "Fragment used to evolve into Armadimon.",
    "Fragmento para evolucionar a Armadimon.",
    "Fragmento para evoluir para Armadimon."
  ],
  [
    "Fragmento para evoluir para Ankylomon.",
    "Fragment used to evolve into Ankylomon.",
    "Fragmento para evolucionar a Ankylomon.",
    "Fragmento para evoluir para Ankylomon."
  ],
  [
    "Fragmento para evoluir para Triceramon.",
    "Fragment used to evolve into Triceramon.",
    "Fragmento para evolucionar a Triceramon.",
    "Fragmento para evoluir para Triceramon."
  ],
  [
    "Fragmento para evoluir para Fluffymon.",
    "Fragment used to evolve into Fluffymon.",
    "Fragmento para evolucionar a Fluffymon.",
    "Fragmento para evoluir para Fluffymon."
  ],
  [
    "Fragmento para evoluir para Pteromon.",
    "Fragment used to evolve into Pteromon.",
    "Fragmento para evolucionar a Pteromon.",
    "Fragmento para evoluir para Pteromon."
  ],
  [
    "Fragmento para evoluir para Galemon.",
    "Fragment used to evolve into Galemon.",
    "Fragmento para evolucionar a Galemon.",
    "Fragmento para evoluir para Galemon."
  ],
  [
    "Fragmento para evoluir para GrandGalemon.",
    "Fragment used to evolve into GrandGalemon.",
    "Fragmento para evolucionar a GrandGalemon.",
    "Fragmento para evoluir para GrandGalemon."
  ],
  [
    "Fragmento para evoluir para Ghostmon.",
    "Fragment used to evolve into Ghostmon.",
    "Fragmento para evolucionar a Ghostmon.",
    "Fragmento para evoluir para Ghostmon."
  ],
  [
    "Fragmento para evoluir para Phantomon.",
    "Fragment used to evolve into Phantomon.",
    "Fragmento para evolucionar a Phantomon.",
    "Fragmento para evoluir para Phantomon."
  ],
  [
    "Fragmento para evoluir para Hagurumon.",
    "Fragment used to evolve into Hagurumon.",
    "Fragmento para evolucionar a Hagurumon.",
    "Fragmento para evoluir para Hagurumon."
  ],
  [
    "Dado de Raridade",
    "Rarity Die",
    "Dado de rareza",
    "Dado de Raridade"
  ],
  [
    "Usa este dado para gerar uma nova proposta de raridade para o seu Digimon ativo.",
    "Use this die to roll a new rarity proposal for your active Digimon.",
    "Usa este dado para generar una nueva propuesta de rareza para tu Digimon activo.",
    "Usa este dado para gerar uma nova proposta de raridade para o seu Digimon ativo."
  ],
  [
    "Fragmento para evoluir para MetalEtemon.",
    "Fragment used to evolve into MetalEtemon.",
    "Fragmento para evolucionar a MetalEtemon.",
    "Fragmento para evoluir para MetalEtemon."
  ],
  [
    "Fragmento para evoluir para Dukemon.",
    "Fragment used to evolve into Dukemon.",
    "Fragmento para evolucionar a Dukemon.",
    "Fragmento para evoluir para Dukemon."
  ],
  [
    "Fragmento para evoluir para DORUgoramon.",
    "Fragment used to evolve into DORUgoramon.",
    "Fragmento para evolucionar a DORUgoramon.",
    "Fragmento para evoluir para DORUgoramon."
  ],
  [
    "Fragmento para evoluir para Diablomon.",
    "Fragment used to evolve into Diablomon.",
    "Fragmento para evolucionar a Diablomon.",
    "Fragmento para evoluir para Diablomon."
  ],
  [
    "Fragmento para evoluir para Gran Kuwagamon.",
    "Fragment used to evolve into Gran Kuwagamon.",
    "Fragmento para evolucionar a Gran Kuwagamon.",
    "Fragmento para evoluir para Gran Kuwagamon."
  ],
  [
    "Fragmento para evoluir para Saint Galgomon.",
    "Fragment used to evolve into Saint Galgomon.",
    "Fragmento para evolucionar a Saint Galgomon.",
    "Fragmento para evoluir para Saint Galgomon."
  ],
  [
    "Fragmento para evoluir para Cherubimon (Virtue).",
    "Fragment used to evolve into Cherubimon (Virtue).",
    "Fragmento para evolucionar a Cherubimon (Virtue).",
    "Fragmento para evoluir para Cherubimon (Virtue)."
  ],
  [
    "Fragmento para evoluir para Kazuchimon.",
    "Fragment used to evolve into Kazuchimon.",
    "Fragmento para evolucionar a Kazuchimon.",
    "Fragmento para evoluir para Kazuchimon."
  ],
  [
    "Fragmento para evoluir para Imperialdramon (Dragon Mode).",
    "Fragment used to evolve into Imperialdramon (Dragon Mode).",
    "Fragmento para evolucionar a Imperialdramon (Dragon Mode).",
    "Fragmento para evoluir para Imperialdramon (Dragon Mode)."
  ],
  [
    "Fragmento para evoluir para Ebonwumon.",
    "Fragment used to evolve into Ebonwumon.",
    "Fragmento para evolucionar a Ebonwumon.",
    "Fragmento para evoluir para Ebonwumon."
  ],
  [
    "Fragmento para evoluir para QueenBeemon.",
    "Fragment used to evolve into QueenBeemon.",
    "Fragmento para evolucionar a QueenBeemon.",
    "Fragmento para evoluir para QueenBeemon."
  ],
  [
    "Fragmento para evoluir para Craniummon.",
    "Fragment used to evolve into Craniummon.",
    "Fragmento para evolucionar a Craniummon.",
    "Fragmento para evoluir para Craniummon."
  ],
  [
    "Fragmento para evoluir para Zephagamon.",
    "Fragment used to evolve into Zephagamon.",
    "Fragmento para evolucionar a Zephagamon.",
    "Fragmento para evoluir para Zephagamon."
  ],
  [
    "Fragmento para evoluir para Hexeblaumon.",
    "Fragment used to evolve into Hexeblaumon.",
    "Fragmento para evolucionar a Hexeblaumon.",
    "Fragmento para evoluir para Hexeblaumon."
  ],
  [
    "Fragmento para evoluir para Ouryumon.",
    "Fragment used to evolve into Ouryumon.",
    "Fragmento para evolucionar a Ouryumon.",
    "Fragmento para evoluir para Ouryumon."
  ],
  [
    "Fragmento para evoluir para Algomon (Ultimate).",
    "Fragment used to evolve into Algomon (Ultimate).",
    "Fragmento para evolucionar a Algomon (Ultimate).",
    "Fragmento para evoluir para Algomon (Ultimate)."
  ],
  [
    "Fragmento para evoluir para Darkdramon.",
    "Fragment used to evolve into Darkdramon.",
    "Fragmento para evolucionar a Darkdramon.",
    "Fragmento para evoluir para Darkdramon."
  ],
  [
    "Fragmento para evoluir para Beelzebumon.",
    "Fragment used to evolve into Beelzebumon.",
    "Fragmento para evolucionar a Beelzebumon.",
    "Fragmento para evoluir para Beelzebumon."
  ],
  [
    "Fragmento para evoluir para MarineAngemon.",
    "Fragment used to evolve into MarineAngemon.",
    "Fragmento para evolucionar a MarineAngemon.",
    "Fragmento para evoluir para MarineAngemon."
  ],
  [
    "Fragmento para evoluir para Shoutmon X7 (Superior Mode).",
    "Fragment used to evolve into Shoutmon X7 (Superior Mode).",
    "Fragmento para evolucionar a Shoutmon X7 (Superior Mode).",
    "Fragmento para evoluir para Shoutmon X7 (Superior Mode)."
  ],
  [
    "Fragmento para evoluir para Justimon.",
    "Fragment used to evolve into Justimon.",
    "Fragmento para evolucionar a Justimon.",
    "Fragmento para evoluir para Justimon."
  ],
  [
    "Fragmento para evoluir para Ragna Lordmon.",
    "Fragment used to evolve into Ragna Lordmon.",
    "Fragmento para evolucionar a Ragna Lordmon.",
    "Fragmento para evoluir para Ragna Lordmon."
  ],
  [
    "Fragmento para evoluir para HiAndromon.",
    "Fragment used to evolve into HiAndromon.",
    "Fragmento para evolucionar a HiAndromon.",
    "Fragmento para evoluir para HiAndromon."
  ],
  [
    "Fragmento para evoluir para Slayerdramon.",
    "Fragment used to evolve into Slayerdramon.",
    "Fragmento para evolucionar a Slayerdramon.",
    "Fragmento para evoluir para Slayerdramon."
  ],
  [
    "Fragmento para evoluir para MetalSeadramon.",
    "Fragment used to evolve into MetalSeadramon.",
    "Fragmento para evolucionar a MetalSeadramon.",
    "Fragmento para evoluir para MetalSeadramon."
  ],
  [
    "Fragmento para evoluir para Lilithmon.",
    "Fragment used to evolve into Lilithmon.",
    "Fragmento para evolucionar a Lilithmon.",
    "Fragmento para evoluir para Lilithmon."
  ],
  [
    "Fragmento para evoluir para Belphemon: Sleep Mode.",
    "Fragment used to evolve into Belphemon: Sleep Mode.",
    "Fragmento para evolucionar a Belphemon: Sleep Mode.",
    "Fragmento para evoluir para Belphemon: Sleep Mode."
  ],
  [
    "Fragmento para evoluir para SaberLeomon.",
    "Fragment used to evolve into SaberLeomon.",
    "Fragmento para evolucionar a SaberLeomon.",
    "Fragmento para evoluir para SaberLeomon."
  ],
  [
    "Fragmento para evoluir para BanchoLeomon.",
    "Fragment used to evolve into BanchoLeomon.",
    "Fragmento para evolucionar a BanchoLeomon.",
    "Fragmento para evoluir para BanchoLeomon."
  ],
  [
    "Fragmento para evoluir para Apollomon.",
    "Fragment used to evolve into Apollomon.",
    "Fragmento para evolucionar a Apollomon.",
    "Fragmento para evoluir para Apollomon."
  ],
  [
    "Fragmento para evoluir para Rosemon.",
    "Fragment used to evolve into Rosemon.",
    "Fragmento para evolucionar a Rosemon.",
    "Fragmento para evoluir para Rosemon."
  ],
  [
    "Fragmento para evoluir para MirageGaogamon.",
    "Fragment used to evolve into MirageGaogamon.",
    "Fragmento para evolucionar a MirageGaogamon.",
    "Fragmento para evoluir para MirageGaogamon."
  ],
  [
    "Fragmento para evoluir para Plutomon.",
    "Fragment used to evolve into Plutomon.",
    "Fragmento para evolucionar a Plutomon.",
    "Fragmento para evoluir para Plutomon."
  ],
  [
    "Fragmento para evoluir para Boltmon.",
    "Fragment used to evolve into Boltmon.",
    "Fragmento para evolucionar a Boltmon.",
    "Fragmento para evoluir para Boltmon."
  ],
  [
    "Fragmento para evoluir para Jesmon.",
    "Fragment used to evolve into Jesmon.",
    "Fragmento para evolucionar a Jesmon.",
    "Fragmento para evoluir para Jesmon."
  ],
  [
    "Fragmento para evoluir para Dianamon.",
    "Fragment used to evolve into Dianamon.",
    "Fragmento para evolucionar a Dianamon.",
    "Fragmento para evoluir para Dianamon."
  ],
  [
    "Fragmento para evoluir para Pukumon.",
    "Fragment used to evolve into Pukumon.",
    "Fragmento para evolucionar a Pukumon.",
    "Fragmento para evoluir para Pukumon."
  ],
  [
    "Fragmento para evoluir para HeavyLeomon.",
    "Fragment used to evolve into HeavyLeomon.",
    "Fragmento para evolucionar a HeavyLeomon.",
    "Fragmento para evoluir para HeavyLeomon."
  ],
  [
    "Fragmento para evoluir para TigerVespamon.",
    "Fragment used to evolve into TigerVespamon.",
    "Fragmento para evolucionar a TigerVespamon.",
    "Fragmento para evoluir para TigerVespamon."
  ],
  [
    "Fragmento para evoluir para Valkyrimon.",
    "Fragment used to evolve into Valkyrimon.",
    "Fragmento para evolucionar a Valkyrimon.",
    "Fragmento para evoluir para Valkyrimon."
  ],
  [
    "Fragmento para evoluir para Ophanimon.",
    "Fragment used to evolve into Ophanimon.",
    "Fragmento para evolucionar a Ophanimon.",
    "Fragmento para evoluir para Ophanimon."
  ],
  [
    "Fragmento para evoluir para Gryphonmon.",
    "Fragment used to evolve into Gryphonmon.",
    "Fragmento para evolucionar a Gryphonmon.",
    "Fragmento para evoluir para Gryphonmon."
  ],
  [
    "Fragmento para evoluir para Cthyllamon.",
    "Fragment used to evolve into Cthyllamon.",
    "Fragmento para evolucionar a Cthyllamon.",
    "Fragmento para evoluir para Cthyllamon."
  ],
  [
    "Fragmento para evoluir para Diarbbitmon.",
    "Fragment used to evolve into Diarbbitmon.",
    "Fragmento para evolucionar a Diarbbitmon.",
    "Fragmento para evoluir para Diarbbitmon."
  ],
  [
    "Fragmento para evoluir para Sakuyamon.",
    "Fragment used to evolve into Sakuyamon.",
    "Fragmento para evolucionar a Sakuyamon.",
    "Fragmento para evoluir para Sakuyamon."
  ],
  [
    "Fragmento para evoluir para RustTyrannomon.",
    "Fragment used to evolve into RustTyrannomon.",
    "Fragmento para evolucionar a RustTyrannomon.",
    "Fragmento para evoluir para RustTyrannomon."
  ],
  [
    "Fragmento para evoluir para Piemon.",
    "Fragment used to evolve into Piemon.",
    "Fragmento para evolucionar a Piemon.",
    "Fragmento para evoluir para Piemon."
  ],
  [
    "Garante que o Digimon renascido mantenha a mesma raridade do Digimon original.",
    "Ensures the reborn Digimon keeps its original rarity.",
    "Garantiza que el Digimon renacido conserve su rareza original.",
    "Garante que o Digimon renascido mantenha a mesma raridade do Digimon original."
  ],
  [
    "Registra uma espécie e raridade na Coleção consumindo o Digimon selecionado.",
    "Registers a species and rarity in the Collection by consuming the selected Digimon.",
    "Registra una especie y rareza en la colección consumiendo al Digimon seleccionado.",
    "Registra uma espécie e raridade na Coleção consumindo o Digimon selecionado."
  ],
  [
    "Impede que o equipamento seja destruído caso ocorra uma quebra no refinamento +10 para +11.",
    "Prevents equipment destruction if it breaks during +10 to +11 refinement.",
    "Impide la destrucción del equipo si se rompe al refinar de +10 a +11.",
    "Impede que o equipamento seja destruído caso ocorra uma quebra no refinamento +10 para +11."
  ],
  [
    "Núcleo de Ascensão",
    "Ascension Core",
    "Núcleo de ascensión",
    "Núcleo de Ascensão"
  ],
  [
    "Material usado para ascender equipamentos completamente refinados.",
    "Material used to ascend fully refined equipment.",
    "Material para ascender equipos completamente refinados.",
    "Material usado para ascender equipamentos completamente refinados."
  ],
  [
    "Incubadora Lendária",
    "Legendary Incubator",
    "Incubadora legendaria",
    "Incubadora Lendária"
  ],
  [
    "Incubadora lendária para Digitamas. Tempo inicial configurado em 0 segundos.",
    "Legendary incubator for Digitamas. Initial time configured at 0 seconds.",
    "Incubadora legendaria para Digitamas. Tiempo inicial configurado en 0 segundos.",
    "Incubadora lendária para Digitamas. Tempo inicial configurado em 0 segundos."
  ],
  [
    "Expansor de Slot de Missão",
    "Mission Slot Expander",
    "Expansor de espacio de misión",
    "Expansor de Slot de Missão"
  ],
  [
    "Desbloqueia mais um slot de missão para o jogador, até o limite de três.",
    "Unlocks one more mission slot, up to three.",
    "Desbloquea un espacio de misión adicional, hasta tres.",
    "Desbloqueia mais um slot de missão para o jogador, até o limite de três."
  ],
  [
    "Aumenta em 10 pontos percentuais a chance de sucesso de um refinamento.",
    "Adds 10 percentage points to refinement success chance.",
    "Añade 10 puntos porcentuales a la probabilidad de éxito del refinamiento.",
    "Aumenta em 10 pontos percentuais a chance de sucesso de um refinamento."
  ],
  [
    "Núcleo de Aprimoramento",
    "Enhancement Core",
    "Núcleo de mejora",
    "Núcleo de Aprimoramento"
  ],
  [
    "Necessário para aprimorar equipamentos até T4.",
    "Required to enhance equipment up to T4.",
    "Necesario para mejorar equipos hasta T4.",
    "Necessário para aprimorar equipamentos até T4."
  ],
  [
    "Núcleo Avançado de Aprimoramento",
    "Advanced Enhancement Core",
    "Núcleo avanzado de mejora",
    "Núcleo Avançado de Aprimoramento"
  ],
  [
    "Necessário para aprimorar equipamentos de T5 a T7.",
    "Required to enhance T5 to T7 equipment.",
    "Necesario para mejorar equipos de T5 a T7.",
    "Necessário para aprimorar equipamentos de T5 a T7."
  ],
  [
    "Núcleo Supremo de Aprimoramento",
    "Supreme Enhancement Core",
    "Núcleo supremo de mejora",
    "Núcleo Supremo de Aprimoramento"
  ],
  [
    "Necessário para aprimorar equipamentos de T8 a T10.",
    "Required to enhance T8 to T10 equipment.",
    "Necesario para mejorar equipos de T8 a T10.",
    "Necessário para aprimorar equipamentos de T8 a T10."
  ],
  [
    "Expansor de Slot de Time",
    "Team Slot Expander",
    "Expansor de espacio de equipo",
    "Expansor de Slot de Time"
  ],
  [
    "Aumenta em 1 a capacidade máxima de times, até o limite de 10 times.",
    "Adds 1 team slot, up to 10 teams.",
    "Añade 1 espacio de equipo, hasta 10 equipos.",
    "Aumenta em 1 a capacidade máxima de times, até o limite de 10 times."
  ],
  [
    "Fragmento do Thunderballmon",
    "Thunderballmon Fragment",
    "Fragmento de Thunderballmon",
    "Fragmento do Thunderballmon"
  ],
  [
    "Fragmento colecionável obtido em baús de fragmento.",
    "Collectible fragment obtained from fragment chests.",
    "Fragmento coleccionable obtenido de cofres de fragmentos.",
    "Fragmento colecionável obtido em baús de fragmento."
  ],
  [
    "Fragmento do Megadramon",
    "Megadramon Fragment",
    "Fragmento de Megadramon",
    "Fragmento do Megadramon"
  ],
  [
    "Fragmento do Machinedramon",
    "Machinedramon Fragment",
    "Fragmento de Machinedramon",
    "Fragmento do Machinedramon"
  ],
  [
    "Célula de Energia",
    "Energy Cell",
    "Célula de energía",
    "Célula de Energia"
  ],
  [
    "Recupera 10% da energia máxima do Digimon ativo.",
    "Restores 10% of the active Digimon's maximum energy.",
    "Recupera el 10% de la energía máxima del Digimon activo.",
    "Recupera 10% da energia máxima do Digimon ativo."
  ],
  [
    "Carga de Energia Total",
    "Full Energy Charge",
    "Carga de energía total",
    "Carga de Energia Total"
  ],
  [
    "Preenche a barra de energia do Digimon ativo.",
    "Fills the active Digimon's energy bar.",
    "Llena la barra de energía del Digimon activo.",
    "Preenche a barra de energia do Digimon ativo."
  ],
  [
    "Passe VIP de 1 Dia",
    "1-Day VIP Pass",
    "Pase VIP de 1 día",
    "Passe VIP de 1 Dia"
  ],
  [
    "Concede 24 horas de VIP ao usar. Se já estiver ativo, acrescenta 24 horas à validade atual.",
    "Grants 24 hours of VIP on use. If already active, adds 24 hours to the current expiry.",
    "Otorga 24 horas de VIP al usarlo. Si ya está activo, añade 24 horas a su vigencia actual.",
    "Concede 24 horas de VIP ao usar. Se já estiver ativo, acrescenta 24 horas à validade atual."
  ],
  [
    "Caçada em Gear Savanna",
    "Gear Savanna Hunt",
    "Cacería en la Sabana Gear",
    "Caçada em Gear Savanna"
  ],
  [
    "Enfrente Digimons selvagens nas vastas planícies mecânicas de Gear Savanna.",
    "Face wild Digimons across Gear Savanna's vast mechanical plains.",
    "Enfrenta a Digimons salvajes en las vastas llanuras mecánicas de Gear Savanna.",
    "Enfrente Digimons selvagens nas vastas planícies mecânicas de Gear Savanna."
  ],
  [
    "Missão de Teste",
    "Test Mission",
    "Misión de prueba",
    "Missão de Teste"
  ],
  [
    "Missão administrativa para testes e debug.",
    "Administrative mission for testing and debugging.",
    "Misión administrativa para pruebas y depuración.",
    "Missão administrativa para testes e debug."
  ],
  [
    "Patrulha na Floresta Nativa",
    "Native Forest Patrol",
    "Patrulla en el Bosque Nativo",
    "Patrulha na Floresta Nativa"
  ],
  [
    "Explore a floresta onde os Digimons recém-nascidos dão seus primeiros passos.",
    "Explore the forest where newborn Digimons take their first steps.",
    "Explora el bosque donde los Digimons recién nacidos dan sus primeros pasos.",
    "Explore a floresta onde os Digimons recém-nascidos dão seus primeiros passos."
  ],
  [
    "Investigação em Factorial Town",
    "Factorial Town Investigation",
    "Investigación en Ciudad Factorial",
    "Investigação em Factorial Town"
  ],
  [
    "Infiltre-se na cidade-fábrica e colete dados das máquinas descontroladas.",
    "Infiltrate the factory town and collect data from out-of-control machines.",
    "Infíltrate en la ciudad fábrica y recopila datos de las máquinas descontroladas.",
    "Infiltre-se na cidade-fábrica e colete dados das máquinas descontroladas."
  ],
  [
    "Expedição em Freezeland",
    "Freezeland Expedition",
    "Expedición en Tierra Helada",
    "Expedição em Freezeland"
  ],
  [
    "Sobreviva ao frio extremo de Freezeland e derrote os Digimons de gelo.",
    "Survive Freezeland's extreme cold and defeat Ice Digimons.",
    "Sobrevive al frío extremo de Freezeland y derrota a los Digimons de hielo.",
    "Sobreviva ao frio extremo de Freezeland e derrote os Digimons de gelo."
  ],
  [
    "Travessia do Deserto do Server",
    "Server Desert Crossing",
    "Travesía del Desierto Server",
    "Travessia do Deserto do Server"
  ],
  [
    "Cruze o vasto deserto do Server Continent enfrentando Digimons poderosos.",
    "Cross Server Continent's vast desert, facing powerful Digimons.",
    "Cruza el vasto desierto de Server Continent y enfréntate a poderosos Digimons.",
    "Cruze o vasto deserto do Server Continent enfrentando Digimons poderosos."
  ],
  [
    "Ascensão à Infinity Mountain",
    "Infinity Mountain Ascent",
    "Ascenso a la Montaña Infinita",
    "Ascensão à Infinity Mountain"
  ],
  [
    "Escale a lendária Infinity Mountain e enfrente os Digimons mais poderosos do Mundo Digital.",
    "Climb legendary Infinity Mountain and face the Digital World's strongest Digimons.",
    "Escala la legendaria Infinity Mountain y enfrenta a los Digimons más poderosos del Mundo Digital.",
    "Escale a lendária Infinity Mountain e enfrente os Digimons mais poderosos do Mundo Digital."
  ],
  [
    "Coleta de Dados na Floresta",
    "Forest Data Gathering",
    "Recopilación de datos en el bosque",
    "Coleta de Dados na Floresta"
  ],
  [
    "Reúna fragmentos de dados espalhados pela floresta para análise.",
    "Gather data fragments scattered through the forest for analysis.",
    "Recoge fragmentos de datos dispersos por el bosque para analizarlos.",
    "Reúna fragmentos de dados espalhados pela floresta para análise."
  ],
  [
    "Emboscada dos Insetos",
    "Insect Ambush",
    "Emboscada de insectos",
    "Emboscada dos Insetos"
  ],
  [
    "Digimons inseto estão agitados na floresta. Investigue a causa.",
    "Insect Digimons are agitated in the forest. Investigate the cause.",
    "Los Digimons insecto están inquietos en el bosque. Investiga la causa.",
    "Digimons inseto estão agitados na floresta. Investigue a causa."
  ],
  [
    "Patrulha nas Engrenagens",
    "Gear Patrol",
    "Patrulla de engranajes",
    "Patrulha nas Engrenagens"
  ],
  [
    "Verifique o funcionamento das engrenagens gigantes da savana mecânica.",
    "Check the giant gears of the mechanical savanna.",
    "Comprueba el funcionamiento de los engranajes gigantes de la sabana mecánica.",
    "Verifique o funcionamento das engrenagens gigantes da savana mecânica."
  ],
  [
    "Caça ao Clockmon Rebelde",
    "Rogue Clockmon Hunt",
    "Cacería del Clockmon rebelde",
    "Caça ao Clockmon Rebelde"
  ],
  [
    "Um Clockmon está desregulando as máquinas da savana. Encontre-o e pare-o.",
    "A Clockmon is disrupting the savanna's machines. Find and stop it.",
    "Un Clockmon está alterando las máquinas de la sabana. Encuéntralo y detenlo.",
    "Um Clockmon está desregulando as máquinas da savana. Encontre-o e pare-o."
  ],
  [
    "Resgate na Fábrica Abandonada",
    "Abandoned Factory Rescue",
    "Rescate en la fábrica abandonada",
    "Resgate na Fábrica Abandonada"
  ],
  [
    "Um Digimon aliado ficou preso nas profundezas da fábrica. Resgate-o antes que as máquinas o destruam.",
    "An allied Digimon is trapped deep in the factory. Rescue it before the machines destroy it.",
    "Un Digimon aliado está atrapado en la fábrica. Rescátalo antes de que las máquinas lo destruyan.",
    "Um Digimon aliado ficou preso nas profundezas da fábrica. Resgate-o antes que as máquinas o destruam."
  ],
  [
    "Sabotagem Industrial",
    "Industrial Sabotage",
    "Sabotaje industrial",
    "Sabotagem Industrial"
  ],
  [
    "Desative os geradores de energia que alimentam os Digimons máquina hostis.",
    "Disable the generators powering hostile Machine Digimons.",
    "Desactiva los generadores que alimentan a los Digimons máquina hostiles.",
    "Desative os geradores de energia que alimentam os Digimons máquina hostis."
  ],
  [
    "Caverna de Cristal",
    "Crystal Cave",
    "Cueva de cristal",
    "Caverna de Cristal"
  ],
  [
    "Explore as cavernas geladas em busca de cristais de dados raros escondidos sob o gelo.",
    "Explore frozen caves for rare data crystals hidden beneath the ice.",
    "Explora las cuevas heladas en busca de cristales de datos raros bajo el hielo.",
    "Explore as cavernas geladas em busca de cristais de dados raros escondidos sob o gelo."
  ],
  [
    "Tempestade de Neve",
    "Snowstorm",
    "Tormenta de nieve",
    "Tempestade de Neve"
  ],
  [
    "Uma nevasca violenta tomou Freezeland. Sobreviva e proteja os Digimons mais fracos da região.",
    "A violent snowstorm has engulfed Freezeland. Survive and protect its weaker Digimons.",
    "Una fuerte nevada ha tomado Freezeland. Sobrevive y protege a los Digimons más débiles.",
    "Uma nevasca violenta tomou Freezeland. Sobreviva e proteja os Digimons mais fracos da região."
  ],
  [
    "Oásis Corrompido",
    "Corrupted Oasis",
    "Oasis corrupto",
    "Oásis Corrompido"
  ],
  [
    "O único oásis do deserto foi corrompido por dados maliciosos. Purifique a fonte antes que se espalhe.",
    "The desert's only oasis is corrupted by malicious data. Purify it before corruption spreads.",
    "El único oasis del desierto está corrupto por datos maliciosos. Purifica la fuente antes de que se extienda.",
    "O único oásis do deserto foi corrompido por dados maliciosos. Purifique a fonte antes que se espalhe."
  ],
  [
    "Ruínas do Server Antigo",
    "Old Server Ruins",
    "Ruinas del Server antiguo",
    "Ruínas do Server Antigo"
  ],
  [
    "Explorar as ruínas de um servidor abandonado repleto de Digimons corrompidos e tesouros esquecidos.",
    "Explore abandoned server ruins filled with corrupted Digimons and forgotten treasures.",
    "Explora las ruinas de un servidor abandonado lleno de Digimons corruptos y tesoros olvidados.",
    "Explorar as ruínas de um servidor abandonado repleto de Digimons corrompidos e tesouros esquecidos."
  ],
  [
    "Portão do Mundo das Trevas",
    "Dark World Gate",
    "Puerta del mundo de oscuridad",
    "Portão do Mundo das Trevas"
  ],
  [
    "Um portão dimensional se abriu no topo da montanha. Feche-o antes que Digimons sombrios invadam.",
    "A dimensional gate opened at the summit. Close it before dark Digimons invade.",
    "Se abrió una puerta dimensional en la cima. Ciérrala antes de que invadan los Digimons oscuros.",
    "Um portão dimensional se abriu no topo da montanha. Feche-o antes que Digimons sombrios invadam."
  ],
  [
    "Desafio do Soberano",
    "Sovereign Challenge",
    "Desafío del soberano",
    "Desafio do Soberano"
  ],
  [
    "Enfrente o teste final dos Quatro Soberanos Sagrados na arena celestial da montanha.",
    "Face the Four Holy Sovereigns' final trial in the mountain's celestial arena.",
    "Enfrenta la prueba final de los Cuatro Soberanos Sagrados en la arena celestial de la montaña.",
    "Enfrente o teste final dos Quatro Soberanos Sagrados na arena celestial da montanha."
  ],
  [
    "Arma do set Berserker. Foco em ATK.",
    "Berserker set weapon. Focuses on ATK.",
    "Arma del conjunto Berserker. Prioriza ATK.",
    "Arma do set Berserker. Foco em ATK."
  ],
  [
    "Armadura do set Berserker.",
    "Berserker set armor.",
    "Armadura del conjunto Berserker.",
    "Armadura do set Berserker."
  ],
  [
    "Acessório do set Berserker.",
    "Berserker set accessory.",
    "Accesorio del conjunto Berserker.",
    "Acessório do set Berserker."
  ],
  [
    "Arma do set Guardião. Foco em DEF/HP.",
    "Guardian set weapon. Focuses on DEF/HP.",
    "Arma del conjunto Guardian. Prioriza DEF/HP.",
    "Arma do set Guardião. Foco em DEF/HP."
  ],
  [
    "Armadura do set Guardião.",
    "Guardian set armor.",
    "Armadura del conjunto Guardian.",
    "Armadura do set Guardião."
  ],
  [
    "Acessório do set Guardião.",
    "Guardian set accessory.",
    "Accesorio del conjunto Guardian.",
    "Acessório do set Guardião."
  ],
  [
    "Arma do set Vitalidade. Foco em HP.",
    "Vitality set weapon. Focuses on HP.",
    "Arma del conjunto Vitality. Prioriza HP.",
    "Arma do set Vitalidade. Foco em HP."
  ],
  [
    "Armadura do set Vitalidade.",
    "Vitality set armor.",
    "Armadura del conjunto Vitality.",
    "Armadura do set Vitalidade."
  ],
  [
    "Acessório do set Vitalidade.",
    "Vitality set accessory.",
    "Accesorio del conjunto Vitality.",
    "Acessório do set Vitalidade."
  ],
  [
    "Arma do set Equilibrado. Escala tudo.",
    "Balanced set weapon. Scales all stats.",
    "Arma del conjunto Balanced. Mejora todos los atributos.",
    "Arma do set Equilibrado. Escala tudo."
  ],
  [
    "Armadura do set Equilibrado.",
    "Balanced set armor.",
    "Armadura del conjunto Balanced.",
    "Armadura do set Equilibrado."
  ],
  [
    "Acessório do set Equilibrado.",
    "Balanced set accessory.",
    "Accesorio del conjunto Balanced.",
    "Acessório do set Equilibrado."
  ],
  [
    "Recupera 10% da energia máxima do Digimon ativo. Limite de 3 compras por dia, com reinício à meia-noite UTC.",
    "Restores 10% of the active Digimon's maximum energy. Limit of 3 purchases per day, resetting at midnight UTC.",
    "Recupera el 10% de la energía máxima del Digimon activo. Límite de 3 compras diarias, con reinicio a medianoche UTC.",
    "Recupera 10% da energia máxima do Digimon ativo. Limite de 3 compras por dia, com reinício à meia-noite UTC."
  ],
  [
    "Consumível que desbloqueia mais um slot de incubação para o jogador.",
    "Consumable that unlocks one additional incubation slot.",
    "Consumible que desbloquea un espacio de incubación adicional.",
    "Consumível que desbloqueia mais um slot de incubação para o jogador."
  ],
  [
    "Baú com um fragmento específico aleatório para evolução Rookie.",
    "Chest with a random specific fragment for Rookie evolution.",
    "Cofre con un fragmento específico aleatorio para evolución Rookie.",
    "Baú com um fragmento específico aleatório para evolução Rookie."
  ],
  [
    "Baú com um fragmento específico aleatório para evolução Champion.",
    "Chest with a random specific fragment for Champion evolution.",
    "Cofre con un fragmento específico aleatorio para evolución Champion.",
    "Baú com um fragmento específico aleatório para evolução Champion."
  ],
  [
    "Baú com um fragmento específico aleatório para evolução Ultimate.",
    "Chest with a random specific fragment for Ultimate evolution.",
    "Cofre con un fragmento específico aleatorio para evolución Ultimate.",
    "Baú com um fragmento específico aleatório para evolução Ultimate."
  ],
  [
    "Baú com um fragmento específico aleatório para evolução Mega.",
    "Chest with a random specific fragment for Mega evolution.",
    "Cofre con un fragmento específico aleatorio para evolución Mega.",
    "Baú com um fragmento específico aleatório para evolução Mega."
  ],
  [
    "Consumível que desbloqueia mais um slot de missão para o jogador.",
    "Consumable that unlocks one additional mission slot.",
    "Consumible que desbloquea un espacio de misión adicional.",
    "Consumível que desbloqueia mais um slot de missão para o jogador."
  ],
  [
    "Bolhas Ácidas",
    "Acid Bubbles",
    "Burbujas ácidas",
    "Bolhas Ácidas"
  ],
  [
    "Fôlego Renovado",
    "Renewed Breath",
    "Aliento renovado",
    "Fôlego Renovado"
  ],
  [
    "Chama Bebê",
    "Baby Flame",
    "Llama bebé",
    "Chama Bebê"
  ],
  [
    "Guarda Jurássica",
    "Jurassic Guard",
    "Guardia jurásica",
    "Guarda Jurássica"
  ],
  [
    "Garra Perfurante",
    "Piercing Claw",
    "Garra perforante",
    "Garra Perfurante"
  ],
  [
    "Força de Gaia",
    "Gaia Force",
    "Fuerza de Gaia",
    "Força de Gaia"
  ],
  [
    "Estalo Explosivo",
    "Explosive Snap",
    "Chasquido explosivo",
    "Estalo Explosivo"
  ],
  [
    "Pétalas de Energia",
    "Energy Petals",
    "Pétalos de energía",
    "Pétalas de Energia"
  ],
  [
    "Pulso Binário",
    "Binary Pulse",
    "Pulso binario",
    "Pulso Binário"
  ],
  [
    "Faísca Saltitante",
    "Bouncing Spark",
    "Chispa saltarina",
    "Faísca Saltitante"
  ],
  [
    "Espuma Borbulhante",
    "Bubbling Foam",
    "Espuma burbujeante",
    "Espuma Borbulhante"
  ],
  [
    "Assobio Cortante",
    "Cutting Whistle",
    "Silbido cortante",
    "Assobio Cortante"
  ],
  [
    "Centelha do Amanhecer",
    "Dawn Spark",
    "Chispa del amanecer",
    "Centelha do Amanhecer"
  ],
  [
    "Choque de Inicialização",
    "Startup Shock",
    "Choque de inicio",
    "Choque de Inicialização"
  ],
  [
    "Salto Elástico",
    "Elastic Leap",
    "Salto elástico",
    "Salto Elástico"
  ],
  [
    "Casulo de Argila",
    "Clay Cocoon",
    "Capullo de arcilla",
    "Casulo de Argila"
  ],
  [
    "Cabeçada Travessa",
    "Mischievous Headbutt",
    "Cabezazo travieso",
    "Cabeçada Travessa"
  ],
  [
    "Mordida do Crepúsculo",
    "Twilight Bite",
    "Mordisco del crepúsculo",
    "Mordida do Crepúsculo"
  ],
  [
    "Descarga Vibrante",
    "Vibrant Discharge",
    "Descarga vibrante",
    "Descarga Vibrante"
  ],
  [
    "Sopro de Claridade",
    "Clarity Breath",
    "Soplo de claridad",
    "Sopro de Claridade"
  ],
  [
    "Jato de Orvalho",
    "Dew Jet",
    "Chorro de rocío",
    "Jato de Orvalho"
  ],
  [
    "Espiral de Penugem",
    "Down Spiral",
    "Espiral de plumón",
    "Espiral de Penugem"
  ],
  [
    "Brasa Inquieta",
    "Restless Ember",
    "Brasa inquieta",
    "Brasa Inquieta"
  ],
  [
    "Fagulha Sombria",
    "Dark Spark",
    "Chispa oscura",
    "Fagulha Sombria"
  ],
  [
    "Gota Rodopiante",
    "Spinning Droplet",
    "Gota giratoria",
    "Gota Rodopiante"
  ],
  [
    "Clarão Miúdo",
    "Tiny Flash",
    "Destello pequeño",
    "Clarão Miúdo"
  ],
  [
    "Ruído Corrompido",
    "Corrupted Noise",
    "Ruido corrupto",
    "Ruído Corrompido"
  ],
  [
    "Chicote de Broto",
    "Sprout Whip",
    "Látigo de brote",
    "Chicote de Broto"
  ],
  [
    "Blindagem de Limalha",
    "Metal Shavings Armor",
    "Blindaje de limaduras",
    "Blindagem de Limalha"
  ],
  [
    "Sopro de Fuligem",
    "Soot Breath",
    "Soplo de hollín",
    "Sopro de Fuligem"
  ],
  [
    "Semente Impulsiva",
    "Impulsive Seed",
    "Semilla impulsiva",
    "Semente Impulsiva"
  ],
  [
    "Nuvem de Impacto",
    "Impact Cloud",
    "Nube de impacto",
    "Nuvem de Impacto"
  ],
  [
    "Rolamento Vigoroso",
    "Vigorous Roll",
    "Rodamiento vigoroso",
    "Rolamento Vigoroso"
  ],
  [
    "Chispa Errante",
    "Wandering Spark",
    "Chispa errante",
    "Chispa Errante"
  ],
  [
    "Luz Faiscante",
    "Sparkling Light",
    "Luz chispeante",
    "Luz Faiscante"
  ],
  [
    "Rajada de Pólen",
    "Pollen Burst",
    "Ráfaga de polen",
    "Rajada de Pólen"
  ],
  [
    "Bolha de Maré",
    "Tidal Bubble",
    "Burbuja de marea",
    "Bolha de Maré"
  ],
  [
    "Pancada de Raiz",
    "Root Strike",
    "Golpe de raíz",
    "Pancada de Raiz"
  ],
  [
    "Brilho Translúcido",
    "Translucent Glow",
    "Brillo translúcido",
    "Brilho Translúcido"
  ],
  [
    "Respingo Feroz",
    "Fierce Splash",
    "Salpicadura feroz",
    "Respingo Feroz"
  ],
  [
    "Dardo de Vento",
    "Wind Dart",
    "Dardo de viento",
    "Dardo de Vento"
  ],
  [
    "Onda Trêmula",
    "Trembling Wave",
    "Ola temblorosa",
    "Onda Trêmula"
  ],
  [
    "Clarão de Arranque",
    "Starting Flash",
    "Destello de arranque",
    "Clarão de Arranque"
  ],
  [
    "Centelha Alada",
    "Winged Spark",
    "Chispa alada",
    "Centelha Alada"
  ],
  [
    "Bicada de Brisa",
    "Breeze Peck",
    "Picotazo de brisa",
    "Bicada de Brisa"
  ],
  [
    "Bolha Saltadora",
    "Leaping Bubble",
    "Burbuja saltarina",
    "Bolha Saltadora"
  ],
  [
    "Pulo Estonteante",
    "Dizzying Jump",
    "Salto aturdidor",
    "Pulo Estonteante"
  ],
  [
    "Ilusão Luminosa",
    "Luminous Illusion",
    "Ilusión luminosa",
    "Ilusão Luminosa"
  ],
  [
    "Guarda de Fragmentos",
    "Fragment Guard",
    "Guardia de fragmentos",
    "Guarda de Fragmentos"
  ],
  [
    "Muralha de Grãos",
    "Grain Wall",
    "Muro de granos",
    "Muralha de Grãos"
  ],
  [
    "Choque de Embalo",
    "Rocking Shock",
    "Choque de balanceo",
    "Choque de Embalo"
  ],
  [
    "Giro Crocante",
    "Crunchy Spin",
    "Giro crujiente",
    "Giro Crocante"
  ],
  [
    "Escudo de Cascalho",
    "Gravel Shield",
    "Escudo de grava",
    "Escudo de Cascalho"
  ],
  [
    "Facho Nascente",
    "Rising Beam",
    "Haz naciente",
    "Facho Nascente"
  ],
  [
    "Sopro de Neve Fina",
    "Fine Snow Breath",
    "Soplo de nieve fina",
    "Sopro de Neve Fina"
  ],
  [
    "Golpe de Germinação",
    "Germination Strike",
    "Golpe de germinación",
    "Golpe de Germinação"
  ],
  [
    "Impulso Primordial",
    "Primordial Boost",
    "Impulso primordial",
    "Impulso Primordial"
  ],
  [
    "Névoa Abrasiva",
    "Abrasive Mist",
    "Niebla abrasiva",
    "Névoa Abrasiva"
  ],
  [
    "Rajada de Código",
    "Code Burst",
    "Ráfaga de código",
    "Rajada de Código"
  ],
  [
    "Fôlego da Alvorada",
    "Dawn Breath",
    "Aliento del alba",
    "Fôlego da Alvorada"
  ],
  [
    "Salto Eletrostático",
    "Electrostatic Leap",
    "Salto electrostático",
    "Salto Eletrostático"
  ],
  [
    "Baque de Brisa",
    "Breeze Slam",
    "Golpe de brisa",
    "Baque de Brisa"
  ],
  [
    "Mordida de Breu",
    "Pitch-Black Bite",
    "Mordisco de oscuridad",
    "Mordida de Breu"
  ],
  [
    "Orvalho Revigorante",
    "Invigorating Dew",
    "Rocío vigorizante",
    "Orvalho Revigorante"
  ],
  [
    "Cauda de Ressaca",
    "Undertow Tail",
    "Cola de resaca",
    "Cauda de Ressaca"
  ],
  [
    "Lambida de Fogo",
    "Fire Lick",
    "Lametazo de fuego",
    "Lambida de Fogo"
  ],
  [
    "Redemoinho Raso",
    "Shallow Whirlpool",
    "Remolino superficial",
    "Redemoinho Raso"
  ],
  [
    "Ânimo Radiante",
    "Radiant Spirit",
    "Ánimo radiante",
    "Ânimo Radiante"
  ],
  [
    "Onda de Ressonância",
    "Resonance Wave",
    "Onda de resonancia",
    "Onda de Ressonância"
  ],
  [
    "Bênção das Nuvens",
    "Cloud Blessing",
    "Bendición de las nubes",
    "Bênção das Nuvens"
  ],
  [
    "Cabeçada de Minério",
    "Ore Headbutt",
    "Cabezazo de mineral",
    "Cabeçada de Minério"
  ],
  [
    "Vendaval Felpudo",
    "Fluffy Gale",
    "Vendaval peludo",
    "Vendaval Felpudo"
  ],
  [
    "Cauda em Espiral",
    "Spiral Tail",
    "Cola en espiral",
    "Cauda em Espiral"
  ],
  [
    "Sopro de Fornalha",
    "Furnace Breath",
    "Soplo de horno",
    "Sopro de Fornalha"
  ],
  [
    "Investida Pedregosa",
    "Rocky Charge",
    "Embestida pedregosa",
    "Investida Pedregosa"
  ],
  [
    "Tornado de Algodão",
    "Cotton Tornado",
    "Tornado de algodón",
    "Tornado de Algodão"
  ],
  [
    "Chama Irrequieta",
    "Restless Flame",
    "Llama inquieta",
    "Chama Irrequieta"
  ],
  [
    "Estilhaço de Geada",
    "Frost Shard",
    "Esquirla de escarcha",
    "Estilhaço de Geada"
  ],
  [
    "Vigor Saltitante",
    "Bouncing Vigor",
    "Vigor saltarín",
    "Vigor Saltitante"
  ],
  [
    "Martelada de Sucata",
    "Scrap Hammer",
    "Martillazo de chatarra",
    "Martelada de Sucata"
  ],
  [
    "Eco Metálico",
    "Metallic Echo",
    "Eco metálico",
    "Eco Metálico"
  ],
  [
    "Impulso das Dunas",
    "Dune Boost",
    "Impulso de las dunas",
    "Impulso das Dunas"
  ],
  [
    "Respiro Dracônico",
    "Draconic Breath",
    "Aliento dracónico",
    "Respiro Dracônico"
  ],
  [
    "Seiva do Casulo",
    "Cocoon Sap",
    "Savia del capullo",
    "Seiva do Casulo"
  ],
  [
    "Fagulha Propulsora",
    "Propelling Spark",
    "Chispa propulsora",
    "Fagulha Propulsora"
  ],
  [
    "Bálsamo Gelatinoso",
    "Gelatinous Balm",
    "Bálsamo gelatinoso",
    "Bálsamo Gelatinoso"
  ],
  [
    "Sussurro Venenoso",
    "Venomous Whisper",
    "Susurro venenoso",
    "Sussurro Venenoso"
  ],
  [
    "Melodia Reconfortante",
    "Comforting Melody",
    "Melodía reconfortante",
    "Melodia Reconfortante"
  ],
  [
    "Pluma Relampejante",
    "Lightning Feather",
    "Pluma relampagueante",
    "Pluma Relampejante"
  ],
  [
    "Serenidade da Raposa",
    "Fox Serenity",
    "Serenidad del zorro",
    "Serenidade da Raposa"
  ],
  [
    "Asa Turbilhonante",
    "Whirling Wing",
    "Ala giratoria",
    "Asa Turbilhonante"
  ],
  [
    "Agulha Vibrátil",
    "Vibrating Needle",
    "Aguja vibrante",
    "Agulha Vibrátil"
  ],
  [
    "Faísca Acelerada",
    "Accelerated Spark",
    "Chispa acelerada",
    "Faísca Acelerada"
  ],
  [
    "Toque Eletromarinho",
    "Electromarine Touch",
    "Toque electromarino",
    "Toque Eletromarinho"
  ],
  [
    "Corte de Afiamento",
    "Sharpening Slash",
    "Corte de afilado",
    "Corte de Afiamento"
  ],
  [
    "Brasa do Horizonte",
    "Horizon Ember",
    "Brasa del horizonte",
    "Brasa do Horizonte"
  ],
  [
    "Sorriso Restaurador",
    "Restoring Smile",
    "Sonrisa restauradora",
    "Sorriso Restaurador"
  ],
  [
    "Arranhão de Falha",
    "Glitch Scratch",
    "Arañazo de fallo",
    "Arranhão de Falha"
  ],
  [
    "Chifre das Correntes",
    "Current Horn",
    "Cuerno de corrientes",
    "Chifre das Correntes"
  ],
  [
    "Salto de Lama",
    "Mud Leap",
    "Salto de barro",
    "Salto de Lama"
  ],
  [
    "Ronronar Vital",
    "Vital Purr",
    "Ronroneo vital",
    "Ronronar Vital"
  ],
  [
    "Latido Ondulante",
    "Rippling Bark",
    "Ladrido ondulante",
    "Latido Ondulante"
  ],
  [
    "Sopro de Pesadelo",
    "Nightmare Breath",
    "Soplo de pesadilla",
    "Sopro de Pesadelo"
  ],
  [
    "Pétala Giratória",
    "Spinning Petal",
    "Pétalo giratorio",
    "Pétala Giratória"
  ],
  [
    "Falha Invasora",
    "Invading Glitch",
    "Fallo invasor",
    "Falha Invasora"
  ],
  [
    "Rajada Acolchoada",
    "Cushioned Burst",
    "Ráfaga acolchada",
    "Rajada Acolchoada"
  ],
  [
    "Rolamento Telúrico",
    "Telluric Roll",
    "Rodamiento telúrico",
    "Rolamento Telúrico"
  ],
  [
    "Punho da Floresta",
    "Forest Fist",
    "Puño del bosque",
    "Punho da Floresta"
  ],
  [
    "Descarga de Lagoa",
    "Pond Discharge",
    "Descarga de laguna",
    "Descarga de Lagoa"
  ],
  [
    "Espiral de Plumas",
    "Feather Spiral",
    "Espiral de plumas",
    "Espiral de Plumas"
  ],
  [
    "Sopro de Cristal Frio",
    "Cold Crystal Breath",
    "Soplo de cristal frío",
    "Sopro de Cristal Frio"
  ],
  [
    "Labareda da Vigília",
    "Vigil Flame",
    "Llama de vigilia",
    "Labareda da Vigília"
  ],
  [
    "Rajada de Patrulha",
    "Patrol Burst",
    "Ráfaga de patrulla",
    "Rajada de Patrulha"
  ],
  [
    "Garra da Aurora",
    "Aurora Claw",
    "Garra de la aurora",
    "Garra da Aurora"
  ],
  [
    "Investida de Aço Vivo",
    "Living Steel Charge",
    "Embestida de acero vivo",
    "Investida de Aço Vivo"
  ],
  [
    "Fagulha Ancestral",
    "Ancestral Spark",
    "Chispa ancestral",
    "Fagulha Ancestral"
  ],
  [
    "Ferrão Desestabilizador",
    "Destabilizing Sting",
    "Aguijón desestabilizador",
    "Ferrão Desestabilizador"
  ],
  [
    "Sopro da Tundra",
    "Tundra Breath",
    "Soplo de tundra",
    "Sopro da Tundra"
  ],
  [
    "Pinça das Rochas",
    "Rock Pincer",
    "Pinza de rocas",
    "Pinça das Rochas"
  ],
  [
    "Jab Relampejante",
    "Lightning Jab",
    "Jab relampagueante",
    "Jab Relampejante"
  ],
  [
    "Garra Ardilosa",
    "Cunning Claw",
    "Garra astuta",
    "Garra Ardilosa"
  ],
  [
    "Fenda Espectral",
    "Spectral Rift",
    "Grieta espectral",
    "Fenda Espectral"
  ],
  [
    "Onda Brincalhona",
    "Playful Wave",
    "Ola juguetona",
    "Onda Brincalhona"
  ],
  [
    "Rugido Incandescente",
    "Incandescent Roar",
    "Rugido incandescente",
    "Rugido Incandescente"
  ],
  [
    "Corte Aprendiz",
    "Apprentice Slash",
    "Corte aprendiz",
    "Corte Aprendiz"
  ],
  [
    "Engrenagem de Impacto",
    "Impact Gear",
    "Engranaje de impacto",
    "Engrenagem de Impacto"
  ],
  [
    "Pluma de Caça",
    "Hunting Feather",
    "Pluma de caza",
    "Pluma de Caça"
  ],
  [
    "Malícia Perfurante",
    "Piercing Malice",
    "Malicia perforante",
    "Malícia Perfurante"
  ],
  [
    "Chicote Voltaico",
    "Voltaic Whip",
    "Látigo voltaico",
    "Chicote Voltaico"
  ],
  [
    "Disparo de Carapaça",
    "Shell Shot",
    "Disparo de caparazón",
    "Disparo de Carapaça"
  ],
  [
    "Erro Devorador",
    "Devouring Error",
    "Error devorador",
    "Erro Devorador"
  ],
  [
    "Arremesso do Bosque",
    "Grove Throw",
    "Lanzamiento del bosque",
    "Arremesso do Bosque"
  ],
  [
    "Pinça Condutora",
    "Conductive Pincer",
    "Pinza conductora",
    "Pinça Condutora"
  ],
  [
    "Estocada de Bambu",
    "Bamboo Thrust",
    "Estocada de bambú",
    "Estocada de Bambu"
  ],
  [
    "Latido de Choque",
    "Shock Bark",
    "Ladrido de choque",
    "Latido de Choque"
  ],
  [
    "Semente Sonora",
    "Sonic Seed",
    "Semilla sonora",
    "Semente Sonora"
  ],
  [
    "Rugido Juvenil",
    "Juvenile Roar",
    "Rugido juvenil",
    "Rugido Juvenil"
  ],
  [
    "Presa da Penumbra",
    "Twilight Fang",
    "Colmillo de penumbra",
    "Presa da Penumbra"
  ],
  [
    "Turbilhão de Orelhas",
    "Ear Whirlwind",
    "Torbellino de orejas",
    "Turbilhão de Orelhas"
  ],
  [
    "Choque de Escudaria",
    "Squire Shock",
    "Choque de escudería",
    "Choque de Escudaria"
  ],
  [
    "Orbe da Lua Nova",
    "New Moon Orb",
    "Orbe de luna nueva",
    "Orbe da Lua Nova"
  ],
  [
    "Escama Desagregante",
    "Disintegrating Scale",
    "Escama disgregadora",
    "Escama Desagregante"
  ],
  [
    "Canto de Enxurrada",
    "Flood Song",
    "Canto de inundación",
    "Canto de Enxurrada"
  ],
  [
    "Sopro Ascendente",
    "Rising Breath",
    "Soplo ascendente",
    "Sopro Ascendente"
  ],
  [
    "Uivo de Claridade",
    "Clarity Howl",
    "Aullido de claridad",
    "Uivo de Claridade"
  ],
  [
    "Projétil Frutífero",
    "Fruitful Projectile",
    "Proyectil frutal",
    "Projétil Frutífero"
  ],
  [
    "Lâmina de Folhagem",
    "Foliage Blade",
    "Hoja de follaje",
    "Lâmina de Folhagem"
  ],
  [
    "Arranque de Voltagem",
    "Voltage Dash",
    "Arranque de voltaje",
    "Arranque de Voltagem"
  ],
  [
    "Cabeçada Imperial",
    "Imperial Headbutt",
    "Cabezazo imperial",
    "Cabeçada Imperial"
  ],
  [
    "Ruptura do Eclipse",
    "Eclipse Break",
    "Ruptura del eclipse",
    "Ruptura do Eclipse"
  ],
  [
    "Chuva de Centelhas",
    "Spark Rain",
    "Lluvia de chispas",
    "Chuva de Centelhas"
  ],
  [
    "Rajada de Arenito",
    "Sandstone Burst",
    "Ráfaga de arenisca",
    "Rajada de Arenito"
  ],
  [
    "Faísca de Élitro",
    "Elytron Spark",
    "Chispa de élitro",
    "Faísca de Élitro"
  ],
  [
    "Turbina de Brisa",
    "Breeze Turbine",
    "Turbina de brisa",
    "Turbina de Brisa"
  ],
  [
    "Impacto do Horizonte",
    "Horizon Impact",
    "Impacto del horizonte",
    "Impacto do Horizonte"
  ],
  [
    "Fio Desgastante",
    "Wearing Edge",
    "Filo desgastante",
    "Fio Desgastante"
  ],
  [
    "Chicote de Circuitos",
    "Circuit Whip",
    "Látigo de circuitos",
    "Chicote de Circuitos"
  ],
  [
    "Punho Celestial",
    "Celestial Fist",
    "Puño celestial",
    "Punho Celestial"
  ],
  [
    "Baluarte Jurássico",
    "Jurassic Bulwark",
    "Baluarte jurásico",
    "Baluarte Jurássico"
  ],
  [
    "Mergulho Escarlate",
    "Scarlet Dive",
    "Picado escarlata",
    "Mergulho Escarlate"
  ],
  [
    "Agarrão Assombrado",
    "Haunted Grip",
    "Agarre embrujado",
    "Agarrão Assombrado"
  ],
  [
    "Lâmina do Discípulo",
    "Disciple Blade",
    "Hoja del discípulo",
    "Lâmina do Discípulo"
  ],
  [
    "Asas de Combustão",
    "Combustion Wings",
    "Alas de combustión",
    "Asas de Combustão"
  ],
  [
    "Garra da Meia-Noite",
    "Midnight Claw",
    "Garra de medianoche",
    "Garra da Meia-Noite"
  ],
  [
    "Soco de Sobrecarga",
    "Overload Punch",
    "Puñetazo de sobrecarga",
    "Soco de Sobrecarga"
  ],
  [
    "Tentáculo de Interferência",
    "Interference Tentacle",
    "Tentáculo de interferencia",
    "Tentáculo de Interferência"
  ],
  [
    "Jato de Zênite Azul",
    "Blue Zenith Jet",
    "Chorro de cénit azul",
    "Jato de Zênite Azul"
  ],
  [
    "Couraça de Minério Vivo",
    "Living Ore Plate",
    "Coraza de mineral vivo",
    "Couraça de Minério Vivo"
  ],
  [
    "Véu de Escamas Negras",
    "Black Scale Veil",
    "Velo de escamas negras",
    "Véu de Escamas Negras"
  ],
  [
    "Uivo da Caçada",
    "Hunt Howl",
    "Aullido de caza",
    "Uivo da Caçada"
  ],
  [
    "Teia Sufocante",
    "Suffocating Web",
    "Telaraña asfixiante",
    "Teia Sufocante"
  ],
  [
    "Bote do Lobo Rubro",
    "Red Wolf Pounce",
    "Salto del lobo rojo",
    "Bote do Lobo Rubro"
  ],
  [
    "Salto da Fornalha",
    "Furnace Leap",
    "Salto de horno",
    "Salto da Fornalha"
  ],
  [
    "Talho de Copa Verde",
    "Green Canopy Slash",
    "Tajo de copa verde",
    "Talho de Copa Verde"
  ],
  [
    "Punho de Ciclone",
    "Cyclone Fist",
    "Puño de ciclón",
    "Punho de Ciclone"
  ],
  [
    "Rajada Giratória",
    "Spinning Burst",
    "Ráfaga giratoria",
    "Rajada Giratória"
  ],
  [
    "Geada da Matilha",
    "Pack Frost",
    "Escarcha de la manada",
    "Geada da Matilha"
  ],
  [
    "Batida das Correntezas",
    "Torrent Strike",
    "Golpe de corrientes",
    "Batida das Correntezas"
  ],
  [
    "Nota de Inundação",
    "Flood Note",
    "Nota de inundación",
    "Nota de Inundação"
  ],
  [
    "Manto de Prata Dracônica",
    "Draconic Silver Mantle",
    "Manto de plata dracónica",
    "Manto de Prata Dracônica"
  ],
  [
    "Estocada de Guarda",
    "Guard Thrust",
    "Estocada de guardia",
    "Estocada de Guarda"
  ],
  [
    "Garra de Magma",
    "Magma Claw",
    "Garra de magma",
    "Garra de Magma"
  ],
  [
    "Punho de Avalanche",
    "Avalanche Fist",
    "Puño de avalancha",
    "Punho de Avalanche"
  ],
  [
    "Protocolo de Contenção",
    "Containment Protocol",
    "Protocolo de contención",
    "Protocolo de Contenção"
  ],
  [
    "Salva do Corsário",
    "Corsair Salvo",
    "Salva de corsario",
    "Salva do Corsário"
  ],
  [
    "Arpão das Geleiras",
    "Glacier Harpoon",
    "Arpón de glaciares",
    "Arpão das Geleiras"
  ],
  [
    "Chifre Trovejante",
    "Thunderous Horn",
    "Cuerno atronador",
    "Chifre Trovejante"
  ],
  [
    "Chama das Nove Trilhas",
    "Nine Trails Flame",
    "Llama de nueve senderos",
    "Chama das Nove Trilhas"
  ],
  [
    "Chute do Crescente",
    "Crescent Kick",
    "Patada creciente",
    "Chute do Crescente"
  ],
  [
    "Presa da Savana",
    "Savanna Fang",
    "Colmillo de sabana",
    "Presa da Savana"
  ],
  [
    "Manto de Brasas",
    "Ember Mantle",
    "Manto de brasas",
    "Manto de Brasas"
  ],
  [
    "Disparo do Dossel",
    "Canopy Shot",
    "Disparo del dosel",
    "Disparo do Dossel"
  ],
  [
    "Sopro de Granizo",
    "Hail Breath",
    "Soplo de granizo",
    "Sopro de Granizo"
  ],
  [
    "Cauda Espinhosa",
    "Spiked Tail",
    "Cola espinosa",
    "Cauda Espinhosa"
  ],
  [
    "Serpentina Abissal",
    "Abyssal Coil",
    "Serpentina abisal",
    "Serpentina Abissal"
  ],
  [
    "Postura de Emboscada",
    "Ambush Stance",
    "Postura de emboscada",
    "Postura de Emboscada"
  ],
  [
    "Acorde de Resistência",
    "Resistance Chord",
    "Acorde de resistencia",
    "Acorde de Resistência"
  ],
  [
    "Estocada Carmesim",
    "Crimson Thrust",
    "Estocada carmesí",
    "Estocada Carmesim"
  ],
  [
    "Facho de Fotossíntese",
    "Photosynthesis Beam",
    "Haz de fotosíntesis",
    "Facho de Fotossíntese"
  ],
  [
    "Dança de Rajadas",
    "Burst Dance",
    "Danza de ráfagas",
    "Dança de Rajadas"
  ],
  [
    "Garra da Sentinela",
    "Sentinel Claw",
    "Garra del centinela",
    "Garra da Sentinela"
  ],
  [
    "Tentáculo de Alta Tensão",
    "High-Voltage Tentacle",
    "Tentáculo de alta tensión",
    "Tentáculo de Alta Tensão"
  ],
  [
    "Égide da Fundição",
    "Foundry Aegis",
    "Égida de fundición",
    "Égide da Fundição"
  ],
  [
    "Guarda do Monastério",
    "Monastery Guard",
    "Guardia del monasterio",
    "Guarda do Monastério"
  ],
  [
    "Carapaça Vulcânica",
    "Volcanic Shell",
    "Caparazón volcánico",
    "Carapaça Vulcânica"
  ],
  [
    "Rajada de Colmeia",
    "Hive Burst",
    "Ráfaga de colmena",
    "Rajada de Colmeia"
  ],
  [
    "Cruzamento de Energia",
    "Energy Cross",
    "Cruce de energía",
    "Cruzamento de Energia"
  ],
  [
    "Invasão de Núcleo",
    "Core Invasion",
    "Invasión de núcleo",
    "Invasão de Núcleo"
  ],
  [
    "Tormenta Eletroabissal",
    "Electroabyssal Storm",
    "Tormenta electroabisal",
    "Tormenta Eletroabissal"
  ],
  [
    "Palma do Equinócio",
    "Equinox Palm",
    "Palma de equinoccio",
    "Palma do Equinócio"
  ],
  [
    "Punho de Indução",
    "Induction Fist",
    "Puño de inducción",
    "Punho de Indução"
  ],
  [
    "Bênção da Flecha Serena",
    "Serene Arrow Blessing",
    "Bendición de la flecha serena",
    "Bênção da Flecha Serena"
  ],
  [
    "Disparo da Ruína",
    "Ruin Shot",
    "Disparo de ruina",
    "Disparo da Ruína"
  ],
  [
    "Combo da Tempestade",
    "Storm Combo",
    "Combo de tormenta",
    "Combo da Tempestade"
  ],
  [
    "Bombardeio Corrosivo",
    "Corrosive Bombardment",
    "Bombardeo corrosivo",
    "Bombardeio Corrosivo"
  ],
  [
    "Mandíbulas do Abismo",
    "Abyss Jaws",
    "Mandíbulas del abismo",
    "Mandíbulas do Abismo"
  ],
  [
    "Foice da Lua Alta",
    "High Moon Scythe",
    "Guadaña de luna alta",
    "Foice da Lua Alta"
  ],
  [
    "Lança de Permafrost",
    "Permafrost Spear",
    "Lanza de permafrost",
    "Lança de Permafrost"
  ],
  [
    "Rasante de Extermínio",
    "Extermination Dive",
    "Picado de exterminio",
    "Rasante de Extermínio"
  ],
  [
    "Esmagamento de Metal Vivo",
    "Living Metal Crush",
    "Aplastamiento de metal vivo",
    "Esmagamento de Metal Vivo"
  ],
  [
    "Fio do Amanhecer",
    "Dawn Edge",
    "Filo del amanecer",
    "Fio do Amanhecer"
  ],
  [
    "Acorde Sísmico",
    "Seismic Chord",
    "Acorde sísmico",
    "Acorde Sísmico"
  ],
  [
    "Punho de Erupção",
    "Eruption Fist",
    "Puño de erupción",
    "Punho de Erupção"
  ],
  [
    "Asa do Firmamento",
    "Firmament Wing",
    "Ala del firmamento",
    "Asa do Firmamento"
  ],
  [
    "Vendaval do Dossel",
    "Canopy Gale",
    "Vendaval del dosel",
    "Vendaval do Dossel"
  ],
  [
    "Martelo da Juba",
    "Mane Hammer",
    "Martillo de melena",
    "Martelo da Juba"
  ],
  [
    "Investida do Dragão Prateado",
    "Silver Dragon Charge",
    "Embestida del dragón plateado",
    "Investida do Dragão Prateado"
  ],
  [
    "Perfuração de Dados",
    "Data Pierce",
    "Perforación de datos",
    "Perfuração de Dados"
  ],
  [
    "Resplendor da Crisálida",
    "Chrysalis Radiance",
    "Resplandor de crisálida",
    "Resplendor da Crisálida"
  ],
  [
    "Talho do Juramento",
    "Oath Slash",
    "Tajo del juramento",
    "Talho do Juramento"
  ],
  [
    "Beijo da Fratura",
    "Fracture Kiss",
    "Beso de fractura",
    "Beijo da Fratura"
  ],
  [
    "Fúria da Lua Selvagem",
    "Wild Moon Fury",
    "Furia de luna salvaje",
    "Fúria da Lua Selvagem"
  ],
  [
    "Néctar Restaurador",
    "Restoring Nectar",
    "Néctar restaurador",
    "Néctar Restaurador"
  ],
  [
    "Reator de Vitalidade",
    "Vitality Reactor",
    "Reactor de vitalidad",
    "Reator de Vitalidade"
  ],
  [
    "Punho Supersônico",
    "Supersonic Fist",
    "Puño supersónico",
    "Punho Supersônico"
  ],
  [
    "Porta da Renovação",
    "Renewal Gate",
    "Puerta de renovación",
    "Porta da Renovação"
  ],
  [
    "Vórtice de Tentáculos",
    "Tentacle Vortex",
    "Vórtice de tentáculos",
    "Vórtice de Tentáculos"
  ],
  [
    "Pulso de Regeneração",
    "Regeneration Pulse",
    "Pulso de regeneración",
    "Pulso de Regeneração"
  ],
  [
    "Arco de Tempestade Marinha",
    "Sea Storm Arc",
    "Arco de tormenta marina",
    "Arco de Tempestade Marinha"
  ],
  [
    "Canhão de Fusão Rubra",
    "Red Fusion Cannon",
    "Cañón de fusión roja",
    "Canhão de Fusão Rubra"
  ],
  [
    "Presa Debilitante",
    "Weakening Fang",
    "Colmillo debilitante",
    "Presa Debilitante"
  ],
  [
    "Tenaz da Destruição",
    "Destruction Pincer",
    "Tenaza de destrucción",
    "Tenaz da Destruição"
  ],
  [
    "Hino de Restauração",
    "Restoration Hymn",
    "Himno de restauración",
    "Hino de Restauração"
  ],
  [
    "Recarga de Fusão",
    "Fusion Recharge",
    "Recarga de fusión",
    "Recarga de Fusão"
  ],
  [
    "Rugido das Nuvens",
    "Cloud Roar",
    "Rugido de nubes",
    "Rugido das Nuvens"
  ],
  [
    "Ceifa da Fragilidade",
    "Frailty Reap",
    "Siega de fragilidad",
    "Ceifa da Fragilidade"
  ],
  [
    "Disparo de Aceleração",
    "Acceleration Shot",
    "Disparo de aceleración",
    "Disparo de Aceleração"
  ],
  [
    "Voto de Recuperação",
    "Recovery Vow",
    "Voto de recuperación",
    "Voto de Recuperação"
  ],
  [
    "Sinfonia do Dilúvio",
    "Deluge Symphony",
    "Sinfonía del diluvio",
    "Sinfonia do Dilúvio"
  ],
  [
    "Rasante de Pressão",
    "Pressure Dive",
    "Picado de presión",
    "Rasante de Pressão"
  ],
  [
    "Rugido de Ossos",
    "Bone Roar",
    "Rugido de huesos",
    "Rugido de Ossos"
  ],
  [
    "Corrente da Forja",
    "Forge Chain",
    "Cadena de forja",
    "Corrente da Forja"
  ],
  [
    "Salva de Cerco",
    "Siege Salvo",
    "Salva de asedio",
    "Salva de Cerco"
  ],
  [
    "Talismã da Serenidade",
    "Serenity Talisman",
    "Talismán de serenidad",
    "Talismã da Serenidade"
  ],
  [
    "Tríplice Investida",
    "Triple Charge",
    "Triple embestida",
    "Tríplice Investida"
  ],
  [
    "Garra da Lua Cheia",
    "Full Moon Claw",
    "Garra de luna llena",
    "Garra da Lua Cheia"
  ],
  [
    "Sopro de Revitalização",
    "Revitalizing Breath",
    "Soplo de revitalización",
    "Sopro de Revitalização"
  ],
  [
    "Martelo da Ressaca",
    "Undertow Hammer",
    "Martillo de resaca",
    "Martelo da Ressaca"
  ],
  [
    "Colapso do Algoritmo",
    "Algorithm Collapse",
    "Colapso de algoritmo",
    "Colapso do Algoritmo"
  ],
  [
    "Fulgor do Sol Soberano",
    "Sovereign Sun Radiance",
    "Fulgor del sol soberano",
    "Fulgor do Sol Soberano"
  ],
  [
    "Espírito Inquebrável",
    "Unbreakable Spirit",
    "Espíritu inquebrantable",
    "Espírito Inquebrável"
  ],
  [
    "Veredito da Devastação",
    "Devastation Verdict",
    "Veredicto de devastación",
    "Veredito da Devastação"
  ],
  [
    "Pesadelo Desintegrador",
    "Disintegrating Nightmare",
    "Pesadilla desintegradora",
    "Pesadelo Desintegrador"
  ],
  [
    "Couraça de Tempestade",
    "Storm Plate",
    "Coraza de tormenta",
    "Couraça de Tempestade"
  ],
  [
    "Graça do Santuário",
    "Sanctuary Grace",
    "Gracia del santuario",
    "Graça do Santuário"
  ],
  [
    "Lança do Crepúsculo",
    "Twilight Spear",
    "Lanza del crepúsculo",
    "Lança do Crepúsculo"
  ],
  [
    "Maré do Terror Profundo",
    "Deep Terror Tide",
    "Marea de terror profundo",
    "Maré do Terror Profundo"
  ],
  [
    "Fortaleza de Metal Vivo",
    "Living Metal Fortress",
    "Fortaleza de metal vivo",
    "Fortaleza de Metal Vivo"
  ],
  [
    "Blindagem de Matéria Escura",
    "Dark Matter Armor",
    "Blindaje de materia oscura",
    "Blindagem de Matéria Escura"
  ],
  [
    "Vírus de Aniquilação",
    "Annihilation Virus",
    "Virus de aniquilación",
    "Vírus de Aniquilação"
  ],
  [
    "Flecha do Luar Gelado",
    "Frozen Moonlight Arrow",
    "Flecha de luz lunar helada",
    "Flecha do Luar Gelado"
  ],
  [
    "Dança das Espadas Reais",
    "Royal Sword Dance",
    "Danza de espadas reales",
    "Dança das Espadas Reais"
  ],
  [
    "Bênção da Lança Rubra",
    "Red Spear Blessing",
    "Bendición de la lanza roja",
    "Bênção da Lança Rubra"
  ],
  [
    "Bastião da Floresta Antiga",
    "Ancient Forest Bastion",
    "Bastión del bosque antiguo",
    "Bastião da Floresta Antiga"
  ],
  [
    "Seiva do Colosso",
    "Colossus Sap",
    "Savia del coloso",
    "Seiva do Colosso"
  ],
  [
    "Vendaval da Quimera",
    "Chimera Gale",
    "Vendaval de quimera",
    "Vendaval da Quimera"
  ],
  [
    "Motor de Ressurgência",
    "Resurgence Engine",
    "Motor de resurgimiento",
    "Motor de Ressurgência"
  ],
  [
    "Vigor do Titã Esmeralda",
    "Emerald Titan Vigor",
    "Vigor del titán esmeralda",
    "Vigor do Titã Esmeralda"
  ],
  [
    "Lâmina do Inverno Eterno",
    "Eternal Winter Blade",
    "Hoja del invierno eterno",
    "Lâmina do Inverno Eterno"
  ],
  [
    "Protocolo de Fortaleza",
    "Fortress Protocol",
    "Protocolo de fortaleza",
    "Protocolo de Fortaleza"
  ],
  [
    "Ressurgimento Imperial",
    "Imperial Resurgence",
    "Resurgimiento imperial",
    "Ressurgimento Imperial"
  ],
  [
    "Juramento da Salvação",
    "Salvation Oath",
    "Juramento de salvación",
    "Juramento da Salvação"
  ],
  [
    "Defesa da Justiça",
    "Justice Defense",
    "Defensa de justicia",
    "Defesa da Justiça"
  ],
  [
    "Espada do Trovão Sagrado",
    "Holy Thunder Sword",
    "Espada del trueno sagrado",
    "Espada do Trovão Sagrado"
  ],
  [
    "Carícia da Decadência",
    "Decay Caress",
    "Caricia de decadencia",
    "Carícia da Decadência"
  ],
  [
    "Onda do Paraíso",
    "Paradise Wave",
    "Ola del paraíso",
    "Onda do Paraíso"
  ],
  [
    "Riff da Liga Suprema",
    "Supreme Alloy Riff",
    "Riff de aleación suprema",
    "Riff da Liga Suprema"
  ],
  [
    "Arsenal de Zero Absoluto",
    "Absolute Zero Arsenal",
    "Arsenal de cero absoluto",
    "Arsenal de Zero Absoluto"
  ],
  [
    "Torrente de Aço Abissal",
    "Abyssal Steel Torrent",
    "Torrente de acero abisal",
    "Torrente de Aço Abissal"
  ],
  [
    "Explosão da Miragem",
    "Mirage Explosion",
    "Explosión de espejismo",
    "Explosão da Miragem"
  ],
  [
    "Cálice da Alvorada",
    "Dawn Chalice",
    "Cáliz del alba",
    "Cálice da Alvorada"
  ],
  [
    "Escamas do Trono Dourado",
    "Golden Throne Scales",
    "Escamas del trono dorado",
    "Escamas do Trono Dourado"
  ],
  [
    "Renascença Flamejante",
    "Flaming Renaissance",
    "Renacimiento llameante",
    "Renascença Flamejante"
  ],
  [
    "Truque da Desintegração",
    "Disintegration Trick",
    "Truco de desintegración",
    "Truque da Desintegração"
  ],
  [
    "Sentença das Trevas",
    "Darkness Sentence",
    "Sentencia de oscuridad",
    "Sentença das Trevas"
  ],
  [
    "Punho da Fossa Oceânica",
    "Ocean Trench Fist",
    "Puño de fosa oceánica",
    "Punho da Fossa Oceânica"
  ],
  [
    "Ferrão da Soberana",
    "Sovereign Sting",
    "Aguijón de la soberana",
    "Ferrão da Soberana"
  ],
  [
    "Baluarte da União Suprema",
    "Supreme Union Bulwark",
    "Baluarte de unión suprema",
    "Baluarte da União Suprema"
  ],
  [
    "Bálsamo da Rosa Soberana",
    "Sovereign Rose Balm",
    "Bálsamo de rosa soberana",
    "Bálsamo da Rosa Soberana"
  ],
  [
    "Muralha de Ferrugem Viva",
    "Living Rust Wall",
    "Muro de óxido vivo",
    "Muralha de Ferrugem Viva"
  ],
  [
    "Presas do Rugido Antigo",
    "Ancient Roar Fangs",
    "Colmillos del rugido antiguo",
    "Presas do Rugido Antigo"
  ],
  [
    "Blindagem do Guardião Celeste",
    "Celestial Guardian Armor",
    "Blindaje del guardián celestial",
    "Blindagem do Guardião Celeste"
  ],
  [
    "Ritual do Florescer",
    "Blooming Ritual",
    "Ritual del florecer",
    "Ritual do Florescer"
  ],
  [
    "Misericórdia das Sete Luzes",
    "Seven Lights Mercy",
    "Misericordia de siete luces",
    "Misericórdia das Sete Luzes"
  ],
  [
    "Sinfonia da União Infinita",
    "Infinite Union Symphony",
    "Sinfonía de unión infinita",
    "Sinfonia da União Infinita"
  ],
  [
    "Fôlego do Cavaleiro Dracônico",
    "Draconic Knight Breath",
    "Aliento del caballero dracónico",
    "Fôlego do Cavaleiro Dracônico"
  ],
  [
    "Estocada da Rainha Rubra",
    "Red Queen Thrust",
    "Estocada de la reina roja",
    "Estocada da Rainha Rubra"
  ],
  [
    "Lâmina do Vento Triunfal",
    "Triumphant Wind Blade",
    "Hoja del viento triunfal",
    "Lâmina do Vento Triunfal"
  ],
  [
    "Machado da Banquisa",
    "Pack Ice Axe",
    "Hacha de banquisa",
    "Machado da Banquisa"
  ],
  [
    "Tempestade das Copas",
    "Canopy Storm",
    "Tormenta de copas",
    "Tempestade das Copas"
  ],
  [
    "Seu progresso",
    "Your progress",
    "Tu progreso",
    "Seu progresso"
  ],
  [
    "Conheça a coleção",
    "Explore the collection",
    "Conoce la colección",
    "Conheça a coleção"
  ],
  [
    "Cada combinação de espécie e raridade obtida pode ser registrada automaticamente na coleção. Repetir a mesma combinação não soma pontos; reunir as quatro raridades de uma espécie libera sua maestria. Consulte os registros e os bônus no álbum.",
    "Every acquired species and rarity combination can be registered automatically. Repeating a combination adds no points; collecting all four rarities of a species unlocks mastery. Check records and bonuses in the album.",
    "Cada combinación de especie y rareza obtenida puede registrarse automáticamente. Repetirla no suma puntos; reunir las cuatro rarezas desbloquea la maestría de la especie. Consulta los registros y bonificaciones en el álbum.",
    "Cada combinação de espécie e raridade obtida pode ser registrada automaticamente na coleção. Repetir a mesma combinação não soma pontos; reunir as quatro raridades de uma espécie libera sua maestria. Consulte os registros e os bônus no álbum."
  ],
  [
    "Acompanhe suas conquistas",
    "Track your achievements",
    "Sigue tus logros",
    "Acompanhe suas conquistas"
  ],
  [
    "Conquistas reconhecem atividades do jogo e oferecem Bits e itens. A atualização é periódica: uma ação pode levar um pouco para aparecer. Quando a meta estiver concluída, resgate a recompensa na página de Conquistas.",
    "Achievements recognize gameplay activities and award Bits and items. Updates are periodic, so actions may take time to appear. Claim your reward on the Achievements page once the goal is complete.",
    "Los logros reconocen actividades y otorgan Bits y objetos. Se actualizan periódicamente, por lo que una acción puede tardar en aparecer. Recoge la recompensa en Logros cuando completes la meta.",
    "Conquistas reconhecem atividades do jogo e oferecem Bits e itens. A atualização é periódica: uma ação pode levar um pouco para aparecer. Quando a meta estiver concluída, resgate a recompensa na página de Conquistas."
  ],
  [
    "Seus parceiros",
    "Your partners",
    "Tus compañeros",
    "Seus parceiros"
  ],
  [
    "Cuide da energia",
    "Manage energy",
    "Cuida la energía",
    "Cuide da energia"
  ],
  [
    "Quando o consumo de energia estiver ativo, confira a energia antes de iniciar atividades. Célula de Energia e Carga de Energia Total ajudam na recuperação. Veja no jogo a quantidade recuperada, o custo e a disponibilidade de cada atividade.",
    "When energy consumption is enabled, check energy before starting activities. Energy Cells and Full Energy Charges help recovery. Check the recovered amount, cost and availability of each activity in the game.",
    "Cuando el consumo de energía esté activo, revísala antes de iniciar actividades. Las células de energía y cargas de energía total ayudan a recuperarla. Consulta en el juego la cantidad recuperada, el coste y la disponibilidad de cada actividad.",
    "Quando o consumo de energia estiver ativo, confira a energia antes de iniciar atividades. Célula de Energia e Carga de Energia Total ajudam na recuperação. Veja no jogo a quantidade recuperada, o custo e a disponibilidade de cada atividade."
  ],
  [
    "Amplie sua equipe",
    "Expand your team",
    "Amplía tu equipo",
    "Amplie sua equipe"
  ],
  [
    "Depois do primeiro parceiro, novos Digitamas podem ser incubados. Confira os recursos e o tempo de cada incubação e resgate o Digimon quando estiver pronto. O primeiro nascimento acontece na tela inicial, não nesta incubação.",
    "After your first partner, you can incubate new Digitamas. Check each incubation's resources and time, then collect the Digimon when ready. Your first hatching takes place on the initial screen, not here.",
    "Después del primer compañero puedes incubar nuevos Digitamas. Revisa los recursos y el tiempo de cada incubación y recoge al Digimon cuando esté listo. El primer nacimiento ocurre en la pantalla inicial, no aquí.",
    "Depois do primeiro parceiro, novos Digitamas podem ser incubados. Confira os recursos e o tempo de cada incubação e resgate o Digimon quando estiver pronto. O primeiro nascimento acontece na tela inicial, não nesta incubação."
  ],
  [
    "Monte seu primeiro time",
    "Build your first team",
    "Crea tu primer equipo",
    "Monte seu primeiro time"
  ],
  [
    "Em Meus Times, reúna de um a três Digimons e escolha o capitão. As formações podem ser usadas nas atividades compatíveis, incluindo a Torre Infinita. Confira os membros disponíveis e as missões pendentes antes de enviá-los.",
    "In My Teams, gather one to three Digimons and choose a captain. Use these formations in compatible activities, including Infinite Tower. Check available members and pending missions before sending them.",
    "En Mis equipos, reúne de uno a tres Digimons y elige al capitán. Usa las formaciones en actividades compatibles, incluida la Torre Infinita. Revisa los miembros disponibles y las misiones pendientes antes de enviarlos.",
    "Em Meus Times, reúna de um a três Digimons e escolha o capitão. As formações podem ser usadas nas atividades compatíveis, incluindo a Torre Infinita. Confira os membros disponíveis e as missões pendentes antes de enviá-los."
  ],
  [
    "Novos desafios",
    "New challenges",
    "Nuevos desafíos",
    "Novos desafios"
  ],
  [
    "Prepare-se para os chefes",
    "Prepare for bosses",
    "Prepárate para los jefes",
    "Prepare-se para os chefes"
  ],
  [
    "Chefes têm requisitos e recompensas próprios. Confira os atributos, a disponibilidade e o intervalo entre desafios antes de lutar. Também existem Chefe Mundial e incursões de clã, acessíveis pelo menu Mais e pelo seu clã.",
    "Bosses have their own requirements and rewards. Check stats, availability and cooldowns before fighting. World Boss and clan raids are also available from More and your clan.",
    "Los jefes tienen requisitos y recompensas propios. Revisa atributos, disponibilidad e intervalos antes de combatir. También hay jefe mundial e incursiones de clan, accesibles desde Más y tu clan.",
    "Chefes têm requisitos e recompensas próprios. Confira os atributos, a disponibilidade e o intervalo entre desafios antes de lutar. Também existem Chefe Mundial e incursões de clã, acessíveis pelo menu Mais e pelo seu clã."
  ],
  [
    "Conheça a arena",
    "Discover the Arena",
    "Conoce la Arena",
    "Conheça a arena"
  ],
  [
    "Na Arena você desafia outros adversários e acompanha sua classificação. Confira os limites, os pontos e as recompensas na própria tela. Uma vitória na arena não é o mesmo que avançar um andar na torre.",
    "Challenge opponents in the Arena and track your standing. Check limits, points and rewards on its screen. Winning in the Arena is different from advancing a tower floor.",
    "Desafía a otros oponentes en la Arena y sigue tu clasificación. Revisa los límites, puntos y recompensas en su pantalla. Ganar en la Arena no equivale a avanzar un piso de la torre.",
    "Na Arena você desafia outros adversários e acompanha sua classificação. Confira os limites, os pontos e as recompensas na própria tela. Uma vitória na arena não é o mesmo que avançar um andar na torre."
  ],
  [
    "Desafie a Torre Infinita",
    "Challenge Infinite Tower",
    "Desafía la Torre Infinita",
    "Desafie a Torre Infinita"
  ],
  [
    "Use um time de um a três Digimons para subir andares permanentes. Vitória avança e entrega a recompensa; derrota mantém seu progresso. Há chefes a cada cinco andares e marcos a cada dez. Não consome energia; respeite o intervalo informado na tela. O resultado permite conferir o HP final dos membros.",
    "Use a team of one to three Digimons to climb permanent floors. Wins advance and grant rewards; losses keep your progress. Bosses appear every five floors and milestones every ten. No energy is consumed; respect the displayed cooldown. Results show each member's final HP.",
    "Usa un equipo de uno a tres Digimons para subir pisos permanentes. Ganar avanza y otorga recompensas; perder mantiene el progreso. Hay jefes cada cinco pisos e hitos cada diez. No consume energía; respeta el intervalo indicado. El resultado muestra el HP final de cada miembro.",
    "Use um time de um a três Digimons para subir andares permanentes. Vitória avança e entrega a recompensa; derrota mantém seu progresso. Há chefes a cada cinco andares e marcos a cada dez. Não consome energia; respeite o intervalo informado na tela. O resultado permite conferir o HP final dos membros."
  ],
  [
    "Compare sua jornada",
    "Compare your journey",
    "Compara tu aventura",
    "Compare sua jornada"
  ],
  [
    "Em Classificação, a aba Jogadores soma o progresso de coleção, conquistas e torre. A atualização é periódica. Alterne entre Geral e Progresso semanal, busque amigos e clique nos nomes para ver os perfis públicos. A variação diária precisa de um registro válido de ontem.",
    "The Players tab in Standings adds collection, achievement and tower progress. Updates are periodic. Switch between Overall and Weekly progress, search friends and select names to view public profiles. Daily movement requires a valid record from yesterday.",
    "La pestaña Jugadores de Clasificación suma el progreso de colección, logros y torre. Se actualiza periódicamente. Alterna entre General y Progreso semanal, busca amigos y selecciona nombres para ver perfiles públicos. La variación diaria necesita un registro válido de ayer.",
    "Em Classificação, a aba Jogadores soma o progresso de coleção, conquistas e torre. A atualização é periódica. Alterne entre Geral e Progresso semanal, busque amigos e clique nos nomes para ver os perfis públicos. A variação diária precisa de um registro válido de ontem."
  ],
  [
    "Próximos objetivos",
    "Next goals",
    "Próximos objetivos",
    "Próximos objetivos"
  ],
  [
    "Aprimore seus equipamentos",
    "Upgrade your equipment",
    "Mejora tus equipos",
    "Aprimore seus equipamentos"
  ],
  [
    "No Ferreiro, confira materiais, Bits, chances e riscos antes de refinar ou ascender um equipamento. Bônus de peças e conjuntos ajudam nos desafios. Não gaste recursos sem verificar as condições exibidas.",
    "At the Blacksmith, check materials, Bits, chances and risks before refining or ascending equipment. Piece and set bonuses help with challenges. Check the displayed conditions before spending resources.",
    "En el herrero, revisa materiales, Bits, probabilidades y riesgos antes de refinar o ascender equipos. Las bonificaciones de piezas y conjuntos ayudan en los desafíos. Comprueba las condiciones antes de gastar recursos.",
    "No Ferreiro, confira materiais, Bits, chances e riscos antes de refinar ou ascender um equipamento. Bônus de peças e conjuntos ajudam nos desafios. Não gaste recursos sem verificar as condições exibidas."
  ],
  [
    "Planeje o renascimento",
    "Plan your rebirth",
    "Planea el renacimiento",
    "Planeje o renascimento"
  ],
  [
    "O Renascimento é uma etapa posterior de progressão. Leia os requisitos, o que será mantido e o que será alterado antes de confirmar. Você não precisa renascer para concluir os primeiros passos ou ler este guia.",
    "Rebirth is a later progression stage. Read the requirements and what will be kept or changed before confirming. Rebirth is not required to finish First Steps or read this guide.",
    "El renacimiento es una etapa posterior de progresión. Lee los requisitos y lo que se conservará o cambiará antes de confirmar. No necesitas renacer para completar Primeros pasos ni leer esta guía.",
    "O Renascimento é uma etapa posterior de progressão. Leia os requisitos, o que será mantido e o que será alterado antes de confirmar. Você não precisa renascer para concluir os primeiros passos ou ler este guia."
  ],
  [
    "Conheça os benefícios opcionais",
    "Explore optional benefits",
    "Conoce los beneficios opcionales",
    "Conheça os benefícios opcionais"
  ],
  [
    "A página VIP reúne planos e benefícios, incluindo automações e vantagens de tempo. Confira as condições atuais na própria página. VIP é opcional e não é necessário para concluir o tutorial ou o guia.",
    "The VIP page lists plans and benefits, including automation and time advantages. Check its current conditions. VIP is optional and not needed to finish the tutorial or guide.",
    "La página VIP reúne planes y beneficios, incluidas automatizaciones y ventajas de tiempo. Consulta las condiciones actuales allí. VIP es opcional y no es necesario para completar el tutorial ni la guía.",
    "A página VIP reúne planos e benefícios, incluindo automações e vantagens de tempo. Confira as condições atuais na própria página. VIP é opcional e não é necessário para concluir o tutorial ou o guia."
  ],
  [
    "Escolha sua Digitama",
    "Choose your Digitama",
    "Elige tu Digitama",
    "Escolha sua Digitama"
  ],
  [
    "Escolha a Digitama do seu primeiro parceiro na tela inicial.",
    "Choose your first partner's Digitama on the initial screen.",
    "Elige el Digitama de tu primer compañero en la pantalla inicial.",
    "Escolha a Digitama do seu primeiro parceiro na tela inicial."
  ],
  [
    "Choque seu Digimon",
    "Hatch your Digimon",
    "Eclosiona tu Digimon",
    "Choque seu Digimon"
  ],
  [
    "Conclua o nascimento na tela inicial e conheça os atributos do seu primeiro parceiro.",
    "Complete the hatching on the initial screen and explore your first partner's stats.",
    "Completa el nacimiento en la pantalla inicial y conoce los atributos de tu primer compañero.",
    "Conclua o nascimento na tela inicial e conheça os atributos do seu primeiro parceiro."
  ],
  [
    "Complete uma Missão",
    "Complete a Mission",
    "Completa una misión",
    "Complete uma Missão"
  ],
  [
    "Na tela Missões, escolha um desafio liberado, aguarde o término e resgate Bits, experiência e os itens obtidos.",
    "On Missions, choose an unlocked challenge, wait for completion and claim Bits, XP and items.",
    "En Misiones, elige un desafío desbloqueado, espera a que termine y recoge Bits, experiencia y objetos.",
    "Na tela Missões, escolha um desafio liberado, aguarde o término e resgate Bits, experiência e os itens obtidos."
  ],
  [
    "Compre na Loja",
    "Buy from the Shop",
    "Compra en la tienda",
    "Compre na Loja"
  ],
  [
    "Conheça os preços da Loja e faça sua primeira compra com Bits. Confira os limites e guarde recursos para evoluir.",
    "Check Shop prices and make your first purchase with Bits. Check limits and save resources for evolution.",
    "Consulta los precios de la tienda y haz tu primera compra con Bits. Revisa los límites y guarda recursos para evolucionar.",
    "Conheça os preços da Loja e faça sua primeira compra com Bits. Confira os limites e guarde recursos para evoluir."
  ],
  [
    "Equipe um Item",
    "Equip an Item",
    "Equipa un objeto",
    "Equipe um Item"
  ],
  [
    "No Inventário, equipe uma arma, armadura ou acessório pertencente ao seu Digimon e confira os bônus.",
    "In Inventory, equip a weapon, armor or accessory belonging to your Digimon and check the bonuses.",
    "En Inventario, equipa un arma, armadura o accesorio de tu Digimon y revisa las bonificaciones.",
    "No Inventário, equipe uma arma, armadura ou acessório pertencente ao seu Digimon e confira os bônus."
  ],
  [
    "Evolua seu Digimon",
    "Evolve your Digimon",
    "Evoluciona tu Digimon",
    "Evolua seu Digimon"
  ],
  [
    "Na tela Evolução, confira o nível e os fragmentos exigidos. Faça missões para reunir os requisitos e evolua para o próximo estágio.",
    "On Evolution, check required levels and fragments. Run missions to meet requirements and evolve to the next stage.",
    "En Evolución, revisa el nivel y los fragmentos requeridos. Haz misiones para reunir los requisitos y evolucionar a la siguiente etapa.",
    "Na tela Evolução, confira o nível e os fragmentos exigidos. Faça missões para reunir os requisitos e evolua para o próximo estágio."
  ]
];
const GAME_CONTENT_CODES = new Set([
  "FIRST_HATCH",
  "FIRST_MISSION",
  "FIRST_EQUIP",
  "HATCH_10",
  "STAGE_BABY_II",
  "STAGE_ROOKIE",
  "REBIRTH_1",
  "SPECIES_10",
  "MISSION_10",
  "ARENA_1",
  "WORLD_1",
  "RAID_10",
  "HATCH_5",
  "MISSION_25",
  "MISSION_50",
  "SPECIES_5",
  "ARENA_10",
  "WORLD_10",
  "RAID_1",
  "BIRTH_RARE",
  "BIRTH_TRAIT_1",
  "COLLECTION_BABY_10",
  "EXPLORE_NATIVE_FOREST",
  "TEAM_1",
  "FULL_EQUIPPED",
  "REFINE_SUCCESS_1",
  "RAID_25",
  "BOSS_WIN_1",
  "HATCH_50",
  "STAGE_CHAMPION",
  "STAGE_ULTIMATE",
  "REBIRTH_10",
  "SPECIES_25",
  "SPECIES_50",
  "MISSION_100",
  "ARENA_25",
  "ARENA_100",
  "WORLD_50",
  "RAID_50",
  "REFINE_5",
  "ASCEND_1",
  "HATCH_25",
  "MISSION_250",
  "REBIRTH_5",
  "SPECIES_75",
  "ARENA_50",
  "WORLD_100",
  "BIRTH_EPIC",
  "BIRTH_PERFECT_IV",
  "BIRTH_TRAIT_10",
  "MASTERY_1",
  "LINES_1",
  "COLLECTION_ROOKIE_10",
  "COLLECTION_CHAMPION_10",
  "EXPLORE_GEAR_SAVANNA",
  "EXPLORE_FACTORIAL_TOWN",
  "TEAM_100",
  "SET_1",
  "ASCENSION_DONE_1",
  "BOSS_WIN_10",
  "BOSS_DISTINCT_5",
  "WORLD_PARTICIPATION",
  "RAID_PARTICIPATION",
  "HATCH_100",
  "STAGE_MEGA",
  "REBIRTH_25",
  "SPECIES_100",
  "MISSION_500",
  "MISSION_1000",
  "WORLD_200",
  "REFINE_10",
  "HATCH_250",
  "HATCH_500",
  "MISSION_2500",
  "MISSION_5000",
  "REBIRTH_50",
  "REBIRTH_100",
  "SPECIES_150",
  "ARENA_250",
  "ARENA_500",
  "WORLD_500",
  "RAID_100",
  "RAID_250",
  "BIRTH_LEGENDARY",
  "BIRTH_ELITE_10",
  "BIRTH_ALL_PERFECT_IV",
  "MASTERY_5",
  "MASTERY_10",
  "LINES_5",
  "LINES_10",
  "COLLECTION_ULTIMATE_10",
  "COLLECTION_MEGA_10",
  "EXPLORE_FREEZELAND",
  "EXPLORE_SERVER_DESERT",
  "EXPLORE_INFINITY_MOUNTAIN",
  "TEAM_500",
  "SET_3",
  "REFINE_SUCCESS_50",
  "ASCENSION_DONE_10",
  "BOSS_WIN_100",
  "TRAINER_GUIDE_COMPLETE",
  "EQ_ALBUM_MODELS_1",
  "EQ_ALBUM_MODELS_5",
  "EQ_ALBUM_MODELS_10",
  "EQ_ALBUM_MODELS_20",
  "EQ_ALBUM_ALL_MODELS",
  "EQ_ALBUM_SETS_1",
  "EQ_ALBUM_SETS_3",
  "EQ_ALBUM_SETS_5",
  "EQ_ALBUM_ALL_SETS",
  "EQ_ALBUM_ALL_WEAPONS",
  "EQ_ALBUM_ALL_ARMORS",
  "EQ_ALBUM_ALL_ACCESSORIES",
  "EQ_ALBUM_MASTERED_1",
  "EQ_ALBUM_MASTERED_3",
  "EQ_ALBUM_MASTERED_5",
  "EQ_ALBUM_LEGENDARY_1",
  "EQ_ALBUM_LEGENDARY_5",
  "EQ_ALBUM_LEGENDARY_10",
  "EQ_ALBUM_TIER_3",
  "EQ_ALBUM_TIER_5",
  "EQ_ALBUM_TIER_7",
  "EQ_ALBUM_TIER_10",
  "EQ_ALBUM_REFINE_10",
  "EQ_ALBUM_ASCEND_3",
  "ARENA_POTION_SMALL",
  "ARENA_POTION_SMALL_5",
  "ARENA_TRAINING_STONE",
  "ARENA_REFINEMENT_STONE",
  "ARENA_DATA_CORE",
  "ARENA_REFINEMENT_SUCCESS_BOOST",
  "ARENA_REFINEMENT_PROTECTION",
  "ARENA_INCUBATION_SLOT_UNLOCK",
  "ARENA_COLLECTION_DIGIVICE",
  "ARENA_RARITY_PRESERVATION",
  "ARENA_DATA_BREAKER_GARRA",
  "ARENA_DATA_BREAKER_FRAGMENTO",
  "ARENA_DATA_BREAKER_COURACA",
  "ARENA_CHEST_INCUBATOR_PREMIUM",
  "MVP_INITIAL",
  "EVOLUTION_EXPANSION_1",
  "EVOLUTION_EXPANSION_2",
  "WORLD_BOSS_APOCALYMON",
  "CLAN_RAID_OMEGAMON",
  "KUWAGAMON",
  "MERAMON",
  "SHELLMON",
  "BAKEMON",
  "TYRANNOMON",
  "PARROTMON",
  "DEVIMON",
  "LEOMON",
  "OGREMON",
  "MONOCHROMON",
  "MYOTISMON",
  "ETEMON",
  "ETEMON_BOSS",
  "ANDROMON",
  "SKULLGREYMON",
  "VADEMON",
  "VENOMMYOTISMON",
  "MACHINEDRAMON",
  "PIEDMON",
  "PUPPETMON",
  "METALSEADRAMON",
  "MUGENDRAMON",
  "BLACKWARGREYMON",
  "APOCALYMON",
  "CHEST_MISSION_NATIVE_FOREST",
  "CHEST_MISSION_GEAR_SAVANNA",
  "CHEST_MISSION_FACTORIAL_TOWN",
  "CHEST_MISSION_FREEZELAND",
  "CHEST_MISSION_SERVER_DESERT",
  "CHEST_MISSION_INFINITY_MOUNTAIN",
  "CHEST_MISSION_MISSION_ADMIN",
  "CHEST_MISSION_MISSION_1",
  "CHEST_MISSION_MISSION_2",
  "CHEST_MISSION_MISSION_3",
  "CHEST_MISSION_MISSION_4",
  "CHEST_MISSION_MISSION_5",
  "CHEST_MISSION_MISSION_6",
  "CHEST_MISSION_MISSION_NF_2",
  "CHEST_MISSION_MISSION_NF_3",
  "CHEST_MISSION_MISSION_GS_2",
  "CHEST_MISSION_MISSION_GS_3",
  "CHEST_MISSION_MISSION_FT_2",
  "CHEST_MISSION_MISSION_FT_3",
  "CHEST_MISSION_MISSION_FL_2",
  "CHEST_MISSION_MISSION_FL_3",
  "CHEST_MISSION_MISSION_SD_2",
  "CHEST_MISSION_MISSION_SD_3",
  "CHEST_MISSION_MISSION_IM_2",
  "CHEST_MISSION_MISSION_IM_3",
  "CHEST_BOSS_KUWAGAMON",
  "CHEST_BOSS_DAILY_MERAMON",
  "CHEST_BOSS_DAILY_SHELLMON",
  "CHEST_BOSS_DAILY_BAKEMON",
  "CHEST_BOSS_WEEKLY_TYRANNOMON",
  "CHEST_BOSS_MONTHLY_PARROTMON",
  "CHEST_BOSS_DEVIMON",
  "CHEST_BOSS_DAILY_LEOMON",
  "CHEST_BOSS_DAILY_OGREMON",
  "CHEST_BOSS_DAILY_MONOCHROMON",
  "CHEST_BOSS_WEEKLY_MYOTISMON",
  "CHEST_BOSS_MONTHLY_ETEMON",
  "CHEST_BOSS_ETEMON_BOSS",
  "CHEST_BOSS_DAILY_ANDROMON",
  "CHEST_BOSS_DAILY_SKULLGREYMON",
  "CHEST_BOSS_DAILY_VADEMON",
  "CHEST_BOSS_WEEKLY_VENOMMYOTISMON",
  "CHEST_BOSS_MONTHLY_MACHINEDRAMON",
  "CHEST_BOSS_PIEDMON",
  "CHEST_BOSS_DAILY_PUPPETMON",
  "CHEST_BOSS_DAILY_METALSEADRAMON",
  "CHEST_BOSS_DAILY_MUGENDRAMON",
  "CHEST_BOSS_WEEKLY_BLACKWARGREYMON",
  "CHEST_BOSS_MONTHLY_APOCALYMON",
  "CHEST_BOSS_WORLD_APOCALYMON_ATTEMPT",
  "CHEST_BOSS_WORLD_APOCALYMON_TOP_DAMAGE",
  "CHEST_BOSS_WORLD_APOCALYMON_FINAL_BLOW",
  "CHEST_FRAGMENT_ROOKIE",
  "CHEST_FRAGMENT_CHAMPION",
  "CHEST_FRAGMENT_ULTIMATE",
  "CHEST_FRAGMENT_MEGA",
  "CHEST_DIGITAMA_RANDOM",
  "CHEST_ACTIVITY_CALENDAR",
  "CHEST_ACTIVITY_CALENDAR_MONTHLY",
  "CHEST_FRAGMENT_BABY_II",
  "CHEST_ARENA_BRONZE",
  "CHEST_ARENA_PRATA",
  "CHEST_ARENA_OURO",
  "CHEST_ARENA_PLATINA",
  "CHEST_ARENA_DIAMANTE",
  "CHEST_CLAN_RAID_OMEGAMON_ATTEMPT",
  "CHEST_CLAN_RAID_OMEGAMON_TOP_DAMAGE",
  "CHEST_CLAN_RAID_OMEGAMON_FINAL_BLOW",
  "CHEST_EQUIPMENT_SET_BALANCED",
  "CHEST_EQUIPMENT_SET_BERSERKER",
  "CHEST_EQUIPMENT_SET_DATA_BREAKER",
  "CHEST_EQUIPMENT_SET_FIREWALL",
  "CHEST_EQUIPMENT_SET_GUARDIAN",
  "CHEST_EQUIPMENT_SET_KERNEL",
  "CHEST_EQUIPMENT_SET_OVERCLOCK",
  "CHEST_EQUIPMENT_SET_OVERLORD",
  "CHEST_EQUIPMENT_SET_VITALITY",
  "CHEST_EQUIPMENT_TIER_T1",
  "CHEST_EQUIPMENT_TIER_T2",
  "CHEST_EQUIPMENT_TIER_T3",
  "CHEST_EQUIPMENT_TIER_T4",
  "CHEST_EQUIPMENT_TIER_T5",
  "CHEST_EQUIPMENT_TIER_T6",
  "CHEST_EQUIPMENT_TIER_T7",
  "CHEST_EQUIPMENT_TIER_T8",
  "CHEST_EQUIPMENT_TIER_T9",
  "CHEST_EQUIPMENT_TIER_T10",
  "CHEST_INCUBATOR",
  "CHEST_INCUBATOR_PREMIUM",
  "CHEST_CLAN_CONTRIBUTION",
  "CHEST_COOPERATIVE_EXPEDITION",
  "CLAN_DAILY_MISSIONS",
  "CLAN_DAILY_ARENA",
  "CLAN_WEEKLY_REBIRTH",
  "CLAN_DAILY_BOSSES",
  "CLAN_DAILY_ARENA_DUELS",
  "ATTACK_BONUS",
  "DEFENSE_BONUS",
  "HP_BONUS",
  "HONOR_MARKS_BONUS",
  "MAX_ENERGY_BONUS",
  "MISSION_BITS_BONUS",
  "MISSION_XP_BONUS",
  "ENERGY_COST_REDUCTION",
  "BOSS_DROP_BONUS",
  "MEMBER_CAPACITY",
  "CLAN_STORAGE_CAPACITY",
  "DIGITAMA_STARTER",
  "DIGITAMA_FIRE",
  "DIGITAMA_WATER",
  "DIGITAMA_NATURE",
  "DIGITAMA_EARTH",
  "DIGITAMA_WIND",
  "DIGITAMA_LIGHT",
  "DIGITAMA_DARK",
  "DIGITAMA_THUNDER",
  "DIGITAMA_NEUTRAL",
  "DIGITAMA_ICE",
  "DIGITAMA_STEEL",
  "AGUMON_LINE_1",
  "GABUMON_LINE_1",
  "GOMAMON_LINE_1",
  "PATAMON_LINE_1",
  "TENTOMON_LINE_1",
  "BIYOMON_LINE_1",
  "GUILMON_LINE_1",
  "DORUMON_LINE_1",
  "DIABLOMON_LINE_1",
  "GRAN_KUWAGAMON_LINE_1",
  "SAINT_GALGOMON_LINE_1",
  "CHERUBIMON_VIRTUE_LINE_1",
  "KAZUCHIMON_LINE_1",
  "IMPERIALDRAMON_LINE_1",
  "HEXEBLAUMON_LINE_1",
  "OURYUMON_LINE_1",
  "ALGOMON_LINE_1",
  "BOMBMON_LINE_1",
  "BOMMON_LINE_1",
  "BUBBMON_LINE_1",
  "CHIBICKMON_LINE_1",
  "CHOROMON_LINE_1",
  "COTSUCOMON_LINE_1",
  "CURIMON_LINE_1",
  "DOKIMON_LINE_1",
  "FUFUMON_LINE_1",
  "FUKAMON_LINE_1",
  "FUSAMON_LINE_1",
  "KEEMON_LINE_1",
  "KEKOMON_LINE_1",
  "KETOMON_LINE_1",
  "MOKUMON_LINE_1",
  "NYOKIMON_LINE_1",
  "PAFUMON_LINE_1",
  "PAOMON_LINE_1",
  "PETI_MERAMON_LINE_1",
  "PETITMON_LINE_1",
  "PIPIMON_LINE_1",
  "PITCHMON_LINE_1",
  "POPOMON_LINE_1",
  "PUPUMON_LINE_1",
  "PURURUMON_LINE_1",
  "PUTTIMON_LINE_1",
  "PUWAMON_LINE_1",
  "PUYOMON_LINE_1",
  "PYONMON_LINE_1",
  "RELEMON_LINE_1",
  "SUNAMON_LINE_1",
  "TOMORIMON_LINE_1",
  "TORIKARA_BALLMON_LINE_1",
  "TSUBUMON_LINE_1",
  "YOLKMON_LINE_1",
  "ZURUMON_LINE_1",
  "METALKOROMON_LINE_1",
  "FRAGMENT_ROOKIE",
  "FRAGMENT_CHAMPION",
  "FRAGMENT_ULTIMATE",
  "FRAGMENT_MEGA",
  "INCUBATOR_COMMON",
  "INCUBATOR_RARE",
  "INCUBATOR_EPIC",
  "POTION_SMALL",
  "TRAINING_STONE",
  "DATA_CORE",
  "FRAGMENT_KOROMON",
  "FRAGMENT_TSUNOMON",
  "FRAGMENT_TOKOMON",
  "FRAGMENT_YOKOMON",
  "FRAGMENT_MOTIMON",
  "FRAGMENT_BUKAMON",
  "FRAGMENT_AGUMON",
  "FRAGMENT_GABUMON",
  "FRAGMENT_PATAMON",
  "FRAGMENT_BIYOMON",
  "FRAGMENT_TENTOMON",
  "FRAGMENT_GOMAMON",
  "FRAGMENT_GREYMON",
  "FRAGMENT_GARURUMON",
  "FRAGMENT_ANGEMON",
  "FRAGMENT_BIRDRAMON",
  "FRAGMENT_KABUTERIMON",
  "FRAGMENT_IKKAKUMON",
  "FRAGMENT_METALGREYMON",
  "FRAGMENT_WEREGARURUMON",
  "FRAGMENT_MAGNAANGEMON",
  "FRAGMENT_GARUDAMON",
  "FRAGMENT_MEGAKABUTERIMON",
  "FRAGMENT_ZUDOMON",
  "FRAGMENT_WARGREYMON",
  "FRAGMENT_METALGARURUMON",
  "FRAGMENT_SERAPHIMON",
  "FRAGMENT_PHOENIXMON",
  "FRAGMENT_HERCULESKABUTERIMON",
  "FRAGMENT_VIKEMON",
  "REFINEMENT_STONE",
  "INCUBATION_SLOT_UNLOCK",
  "XP_DISC_1",
  "XP_DISC_3",
  "XP_DISC_5",
  "XP_DISC_10",
  "XP_DISC_15",
  "XP_DISC_20",
  "CODE_INFINITE",
  "STORAGE_SLOT_1",
  "STORAGE_SLOT_5",
  "STORAGE_SLOT_10",
  "FRAGMENT_GIGIMON",
  "FRAGMENT_DORIMON",
  "FRAGMENT_TSUMEMON",
  "FRAGMENT_MINOMON",
  "FRAGMENT_GUMMYMON",
  "FRAGMENT_CHOCOMON",
  "FRAGMENT_KOEMON",
  "FRAGMENT_MONMON",
  "FRAGMENT_ETEMON",
  "FRAGMENT_BIBIMON",
  "FRAGMENT_KOKUWAMON",
  "FRAGMENT_PUSURIMON",
  "FRAGMENT_CHIBIMON",
  "FRAGMENT_HIYARIMON",
  "FRAGMENT_SAKUTTOMON",
  "FRAGMENT_GUILMON",
  "FRAGMENT_DORUMON",
  "FRAGMENT_KERAMON",
  "FRAGMENT_WORMMON",
  "FRAGMENT_TERRIERMON",
  "FRAGMENT_LOPMON",
  "FRAGMENT_PULSEMON",
  "FRAGMENT_VMON",
  "FRAGMENT_BLUCOMON",
  "FRAGMENT_RYUDAMON",
  "FRAGMENT_GROWMON",
  "FRAGMENT_DORUGAMON",
  "FRAGMENT_CHRYSALIMON",
  "FRAGMENT_STINGMON",
  "FRAGMENT_GARGOMON",
  "FRAGMENT_TURUIEMON",
  "FRAGMENT_BULKMON",
  "FRAGMENT_XVMON",
  "FRAGMENT_PALEDRAMON",
  "FRAGMENT_GINRYUMON",
  "FRAGMENT_MEGALOGROWMON",
  "FRAGMENT_DORUGUREMON",
  "FRAGMENT_INFERMON",
  "FRAGMENT_JEWELBEEMON",
  "FRAGMENT_RAPIDMONPERFECT",
  "FRAGMENT_ANDIRAMON",
  "FRAGMENT_BOUTMON",
  "FRAGMENT_PAILDRAMON",
  "FRAGMENT_CRYSPALEDRAMON",
  "FRAGMENT_HISYARYUMON",
  "FRAGMENT_GUARDROMON",
  "FRAGMENT_ALGOMONBABYII",
  "FRAGMENT_ALGOMONCHILD",
  "FRAGMENT_ALGOMONADULT",
  "FRAGMENT_ALGOMONPERFECT",
  "FRAGMENT_MISSIMON",
  "FRAGMENT_COMMANDRAMON",
  "FRAGMENT_SEALSDRAMON",
  "FRAGMENT_TANKDRAMON",
  "FRAGMENT_KAPURIMON",
  "FRAGMENT_IMPMON",
  "FRAGMENT_BAKEMON",
  "FRAGMENT_MYOTISMON",
  "FRAGMENT_OTAMAMON",
  "FRAGMENT_GEKOMON",
  "FRAGMENT_SHOGUNGEKOMON",
  "FRAGMENT_PICKMON",
  "FRAGMENT_STARMONS",
  "FRAGMENT_SHOUTMON",
  "FRAGMENT_OMEGASHOUTMON",
  "FRAGMENT_PAGUMON",
  "FRAGMENT_GAZIMON",
  "FRAGMENT_DEVIDRAMON",
  "FRAGMENT_CYBERDRAMON",
  "FRAGMENT_KAKKINMON",
  "FRAGMENT_LUDOMON",
  "FRAGMENT_TIALUDOMON",
  "FRAGMENT_DURANDAMON",
  "FRAGMENT_GURIMON",
  "FRAGMENT_ANDROMON",
  "FRAGMENT_KYOKYOMON",
  "FRAGMENT_DRACOMON",
  "FRAGMENT_COREDRAMONBLUE",
  "FRAGMENT_WINGDRAMON",
  "FRAGMENT_BETAMON",
  "FRAGMENT_SEADRAMON",
  "FRAGMENT_MEGASEADRAMON",
  "FRAGMENT_BOWMON",
  "FRAGMENT_SALAMON",
  "FRAGMENT_BLACKGATOMON",
  "FRAGMENT_LADYDEVIMON",
  "FRAGMENT_YARMON",
  "FRAGMENT_LOOGAMON",
  "FRAGMENT_FANGMON",
  "FRAGMENT_ASTAMON",
  "FRAGMENT_CHAPMON",
  "FRAGMENT_KAMEMON",
  "FRAGMENT_GAWAPPAMON",
  "FRAGMENT_GRAPLEOMON",
  "FRAGMENT_HOPMON",
  "FRAGMENT_BEARMON",
  "FRAGMENT_GRYZMON",
  "FRAGMENT_SUNMON",
  "FRAGMENT_CORONAMON",
  "FRAGMENT_FIRAMON",
  "FRAGMENT_FLAREMON",
  "FRAGMENT_BUDMON",
  "FRAGMENT_LALAMON",
  "FRAGMENT_SUNFLOWMON",
  "FRAGMENT_LILAMON",
  "FRAGMENT_KYAROMON",
  "FRAGMENT_GAOMON",
  "FRAGMENT_GAOGAMON",
  "FRAGMENT_MACHGAOGAMON",
  "FRAGMENT_XIAOMON",
  "FRAGMENT_LABRAMON",
  "FRAGMENT_DOBERMON",
  "FRAGMENT_CERBERUMON",
  "FRAGMENT_CANDMON",
  "FRAGMENT_CANDLEMON",
  "FRAGMENT_MERAMON",
  "FRAGMENT_SKULLMERAMON",
  "FRAGMENT_BABYDMON",
  "FRAGMENT_HACKMON",
  "FRAGMENT_BAOHACKMON",
  "FRAGMENT_SAVIORHACKMON",
  "FRAGMENT_FRIMON",
  "FRAGMENT_LUNAMON",
  "FRAGMENT_LEKISMON",
  "FRAGMENT_CRESCEMON",
  "FRAGMENT_GANIMON",
  "FRAGMENT_HOOKMON",
  "FRAGMENT_MARINEDEVIMON",
  "FRAGMENT_WANYAMON",
  "FRAGMENT_LIOLLMON",
  "FRAGMENT_LIAMON",
  "FRAGMENT_LOADERLIOMON",
  "FRAGMENT_PUROROMON",
  "FRAGMENT_FUNBEEMON",
  "FRAGMENT_WASPMON",
  "FRAGMENT_CANNONBEEMON",
  "FRAGMENT_POROMON",
  "FRAGMENT_HAWKMON",
  "FRAGMENT_AQUILAMON",
  "FRAGMENT_SILPHYMON",
  "FRAGMENT_CUPIMON",
  "FRAGMENT_PLOTMON",
  "FRAGMENT_TAILMON",
  "FRAGMENT_ANGEWOMON",
  "FRAGMENT_PINAMON",
  "FRAGMENT_POMUMON",
  "FRAGMENT_PARASAURMON",
  "FRAGMENT_PARROTMON",
  "FRAGMENT_PUYOYOMON",
  "FRAGMENT_JELLYMON",
  "FRAGMENT_TESLAJELLYMON",
  "FRAGMENT_AMPHIMON",
  "FRAGMENT_BOSAMON",
  "FRAGMENT_ANGORAMON",
  "FRAGMENT_SYMBAREANGORAMON",
  "FRAGMENT_LAMORTMON",
  "FRAGMENT_POKOMON",
  "FRAGMENT_RENAMON",
  "FRAGMENT_KYUBIMON",
  "FRAGMENT_TAOMON",
  "FRAGMENT_GOROMON",
  "FRAGMENT_SUNARIZAMON",
  "FRAGMENT_VERMILIMON",
  "FRAGMENT_SKULLGREYMON",
  "FRAGMENT_MORPHOMON",
  "FRAGMENT_DOKUGUMON",
  "FRAGMENT_OKUWAMON",
  "FRAGMENT_KOTEMON",
  "FRAGMENT_GLADIMON",
  "FRAGMENT_KNIGHTMON",
  "FRAGMENT_UPAMON",
  "FRAGMENT_ARMADIMON",
  "FRAGMENT_ANKYLOMON",
  "FRAGMENT_TRICERAMON",
  "FRAGMENT_FLUFFYMON",
  "FRAGMENT_PTEROMON",
  "FRAGMENT_GALEMON",
  "FRAGMENT_GRANDGALEMON",
  "FRAGMENT_GHOSTMON",
  "FRAGMENT_PHANTOMON",
  "FRAGMENT_HAGURUMON",
  "RARITY_REROLL",
  "FRAGMENT_METALETEMON",
  "FRAGMENT_DUKEMON",
  "FRAGMENT_DORUGORAMON",
  "FRAGMENT_DIABLOMON",
  "FRAGMENT_GRANKUWAGAMON",
  "FRAGMENT_SAINTGALGOMON",
  "FRAGMENT_CHERUBIMONVIRTUE",
  "FRAGMENT_KAZUCHIMON",
  "FRAGMENT_IMPERIALDRAMONDRAGONMODE",
  "FRAGMENT_EBONWUMON",
  "FRAGMENT_QUEENBEEMON",
  "FRAGMENT_CRANIUMMON",
  "FRAGMENT_ZEPHAGAMON",
  "FRAGMENT_HEXEBLAUMON",
  "FRAGMENT_OURYUMON",
  "FRAGMENT_ALGOMONULTIMATE",
  "FRAGMENT_DARKDRAMON",
  "FRAGMENT_BEELZEBUMON",
  "FRAGMENT_MARINEANGEMON",
  "FRAGMENT_SHOUTMONX7SUPERIORMODE",
  "FRAGMENT_JUSTIMON",
  "FRAGMENT_RAGNALORDMON",
  "FRAGMENT_HIANDROMON",
  "FRAGMENT_SLAYERDRAMON",
  "FRAGMENT_METALSEADRAMON",
  "FRAGMENT_LILITHMON",
  "FRAGMENT_BELPHEMONSLEEPMODE",
  "FRAGMENT_SABERLEOMON",
  "FRAGMENT_BANCHOLEOMON",
  "FRAGMENT_APOLLOMON",
  "FRAGMENT_ROSEMON",
  "FRAGMENT_MIRAGEGAOGAMON",
  "FRAGMENT_PLUTOMON",
  "FRAGMENT_BOLTMON",
  "FRAGMENT_JESMON",
  "FRAGMENT_DIANAMON",
  "FRAGMENT_PUKUMON",
  "FRAGMENT_HEAVYLEOMON",
  "FRAGMENT_TIGERVESPAMON",
  "FRAGMENT_VALKYRIMON",
  "FRAGMENT_OPHANIMON",
  "FRAGMENT_GRYPHONMON",
  "FRAGMENT_CTHYLLAMON",
  "FRAGMENT_DIARBBITMON",
  "FRAGMENT_SAKUYAMON",
  "FRAGMENT_RUSTTYRANNOMON",
  "FRAGMENT_PIEMON",
  "RARITY_PRESERVATION",
  "COLLECTION_DIGIVICE",
  "REFINEMENT_PROTECTION",
  "ASCENSION_CORE",
  "INCUBATOR_LEGENDARY",
  "MISSION_SLOT_UNLOCK",
  "REFINEMENT_SUCCESS_BOOST",
  "BASIC_ENHANCEMENT_CORE",
  "ADVANCED_ENHANCEMENT_CORE",
  "SUPREME_ENHANCEMENT_CORE",
  "TEAM_SLOT_UNLOCK",
  "FRAGMENT_THUNDERBALLMON",
  "FRAGMENT_MEGADRAMON",
  "FRAGMENT_MACHINEDRAMON",
  "ENERGY_CELL",
  "VIP_ENERGY_CHARGE",
  "VIP_DAY_PASS",
  "MISSION_2",
  "MISSION_ADMIN",
  "MISSION_1",
  "MISSION_3",
  "MISSION_4",
  "MISSION_5",
  "MISSION_6",
  "MISSION_NF_2",
  "MISSION_NF_3",
  "MISSION_GS_2",
  "MISSION_GS_3",
  "MISSION_FT_2",
  "MISSION_FT_3",
  "MISSION_FL_2",
  "MISSION_FL_3",
  "MISSION_SD_2",
  "MISSION_SD_3",
  "MISSION_IM_2",
  "MISSION_IM_3",
  "BERSERKER_WEAPON_T1",
  "BERSERKER_ARMOR_T1",
  "BERSERKER_ACCESSORY_T1",
  "GUARDIAN_WEAPON_T1",
  "GUARDIAN_ARMOR_T1",
  "GUARDIAN_ACCESSORY_T1",
  "VITALITY_WEAPON_T1",
  "VITALITY_ARMOR_T1",
  "VITALITY_ACCESSORY_T1",
  "BALANCED_WEAPON_T1",
  "BALANCED_ARMOR_T1",
  "BALANCED_ACCESSORY_T1",
  "REFINEMENT_STONE_SHOP",
  "BOTAMON_BUBBLES",
  "KOROMON_RECOVERY",
  "AGUMON_PEPPER_BREATH",
  "GREYMON_GUARD",
  "METALGREYMON_BREAK",
  "WARGREYMON_TERRA_FORCE",
  "SPECIES_BOMBMON",
  "SPECIES_RENAMON",
  "SPECIES_ALGOMON_BABY_I",
  "SPECIES_BOMMON",
  "SPECIES_BUBBMON",
  "SPECIES_CHIBICKMON",
  "SPECIES_CHICOMON",
  "SPECIES_CHOROMON",
  "SPECIES_COCOMON",
  "SPECIES_COTSUCOMON",
  "SPECIES_CURIMON",
  "SPECIES_DODOMON",
  "SPECIES_DOKIMON",
  "SPECIES_FUFUMON",
  "SPECIES_FUKAMON",
  "SPECIES_FUSAMON",
  "SPECIES_JYARIMON",
  "SPECIES_KEEMON",
  "SPECIES_KEKOMON",
  "SPECIES_KETOMON",
  "SPECIES_KURAMON",
  "SPECIES_LEAFMON",
  "SPECIES_METALKOROMON",
  "SPECIES_MOKUMON",
  "SPECIES_NYOKIMON",
  "SPECIES_PAFUMON",
  "SPECIES_PAOMON",
  "SPECIES_PETI_MERAMON",
  "SPECIES_PETITMON",
  "SPECIES_PIPIMON",
  "SPECIES_PITCHMON",
  "SPECIES_POPOMON",
  "SPECIES_POYOMON",
  "SPECIES_PUNIMON",
  "SPECIES_PUPUMON",
  "SPECIES_PURURUMON",
  "SPECIES_PUSUMON",
  "SPECIES_PUTTIMON",
  "SPECIES_PUWAMON",
  "SPECIES_PUYOMON",
  "SPECIES_PYONMON",
  "SPECIES_RELEMON",
  "SPECIES_SAKUMON",
  "SPECIES_SUNAMON",
  "SPECIES_TOMORIMON",
  "SPECIES_TORIKARA_BALLMON",
  "SPECIES_TSUBUMON",
  "SPECIES_YOLKMON",
  "SPECIES_YUKIMI_BOTAMON",
  "SPECIES_YURAMON",
  "SPECIES_ZERIMON",
  "SPECIES_ZURUMON",
  "SPECIES_ALGOMON_BABY_II",
  "SPECIES_BABYDMON",
  "SPECIES_BIBIMON",
  "SPECIES_BOSAMON",
  "SPECIES_BOWMON",
  "SPECIES_BUDMON",
  "SPECIES_BUKAMON",
  "SPECIES_CANDMON",
  "SPECIES_CHAPMON",
  "SPECIES_CHIBIMON",
  "SPECIES_CHOCOMON",
  "SPECIES_CUPIMON",
  "SPECIES_DORIMON",
  "SPECIES_FLUFFYMON",
  "SPECIES_FRIMON",
  "SPECIES_GIGIMON",
  "SPECIES_GOROMON",
  "SPECIES_GUMMYMON",
  "SPECIES_GURIMON",
  "SPECIES_HIYARIMON",
  "SPECIES_HOPMON",
  "SPECIES_KAKKINMON",
  "SPECIES_KAPURIMON",
  "SPECIES_KYAROMON",
  "SPECIES_KYOKYOMON",
  "SPECIES_MINOMON",
  "SPECIES_MISSIMON",
  "SPECIES_MOTIMON",
  "SPECIES_PAGUMON",
  "SPECIES_PICKMON",
  "SPECIES_PINAMON",
  "SPECIES_POKOMON",
  "SPECIES_POROMON",
  "SPECIES_PUROROMON",
  "SPECIES_PUSURIMON",
  "SPECIES_PUYOYOMON",
  "SPECIES_SAKUTTOMON",
  "SPECIES_SUNMON",
  "SPECIES_TOKOMON",
  "SPECIES_TSUMEMON",
  "SPECIES_TSUNOMON",
  "SPECIES_UPAMON",
  "SPECIES_WANYAMON",
  "SPECIES_XIAOMON",
  "SPECIES_YARMON",
  "SPECIES_YOKOMON",
  "SPECIES_ALGOMON_CHILD",
  "SPECIES_ANGORAMON",
  "SPECIES_ARMADIMON",
  "SPECIES_BEARMON",
  "SPECIES_BETAMON",
  "SPECIES_BIYOMON",
  "SPECIES_BLUCOMON",
  "SPECIES_CANDLEMON",
  "SPECIES_COMMANDRAMON",
  "SPECIES_CORONAMON",
  "SPECIES_DORUMON",
  "SPECIES_DRACOMON",
  "SPECIES_FUNBEEMON",
  "SPECIES_GABUMON",
  "SPECIES_GANIMON",
  "SPECIES_GAOMON",
  "SPECIES_GAZIMON",
  "SPECIES_GHOSTMON",
  "SPECIES_GOMAMON",
  "SPECIES_GUILMON",
  "SPECIES_HACKMON",
  "SPECIES_HAGURUMON",
  "SPECIES_HAWKMON",
  "SPECIES_IMPMON",
  "SPECIES_JELLYMON",
  "SPECIES_KAMEMON",
  "SPECIES_KERAMON",
  "SPECIES_KOEMON",
  "SPECIES_KOKUWAMON",
  "SPECIES_KOTEMON",
  "SPECIES_LABRAMON",
  "SPECIES_LALAMON",
  "SPECIES_LIOLLMON",
  "SPECIES_LOOGAMON",
  "SPECIES_LOPMON",
  "SPECIES_LUDOMON",
  "SPECIES_LUNAMON",
  "SPECIES_MORPHOMON",
  "SPECIES_OTAMAMON",
  "SPECIES_PATAMON",
  "SPECIES_PLOTMON",
  "SPECIES_POMUMON",
  "SPECIES_PTEROMON",
  "SPECIES_PULSEMON",
  "SPECIES_RYUDAMON",
  "SPECIES_SALAMON",
  "SPECIES_STARMONS",
  "SPECIES_SUNARIZAMON",
  "SPECIES_TENTOMON",
  "SPECIES_TERRIERMON",
  "SPECIES_V_MON",
  "SPECIES_WORMMON",
  "SPECIES_ALGOMON_ADULT",
  "SPECIES_ANGEMON",
  "SPECIES_ANKYLOMON",
  "SPECIES_AQUILAMON",
  "SPECIES_BAKEMON",
  "SPECIES_BAO_HACKMON",
  "SPECIES_BIRDRAMON",
  "SPECIES_BLACKGATOMON",
  "SPECIES_BULKMON",
  "SPECIES_CHRYSALIMON",
  "SPECIES_COREDRAMON_BLUE",
  "SPECIES_DORUGAMON",
  "SPECIES_DEVIDRAMON",
  "SPECIES_DOBERMON",
  "SPECIES_DOKUGUMON",
  "SPECIES_FANGMON",
  "SPECIES_FIRAMON",
  "SPECIES_GALEMON",
  "SPECIES_GAOGAMON",
  "SPECIES_GARGOMON",
  "SPECIES_GARURUMON",
  "SPECIES_GAWAPPAMON",
  "SPECIES_GEKOMON",
  "SPECIES_GINRYUMON",
  "SPECIES_GLADIMON",
  "SPECIES_GROWMON",
  "SPECIES_GRYZMON",
  "SPECIES_GUARDROMON",
  "SPECIES_HOOKMON",
  "SPECIES_IKKAKUMON",
  "SPECIES_KABUTERIMON",
  "SPECIES_KYUBIMON",
  "SPECIES_LEKISMON",
  "SPECIES_LIAMON",
  "SPECIES_MERAMON",
  "SPECIES_MONMON",
  "SPECIES_PALEDRAMON",
  "SPECIES_PARASAURMON",
  "SPECIES_SEADRAMON",
  "SPECIES_SEALSDRAMON",
  "SPECIES_SHOUTMON",
  "SPECIES_STINGMON",
  "SPECIES_SUNFLOWMON",
  "SPECIES_SYMBAREANGORAMON",
  "SPECIES_TAILMON",
  "SPECIES_TESLAJELLYMON",
  "SPECIES_TIALUDOMON",
  "SPECIES_TURUIEMON",
  "SPECIES_VERMILIMON",
  "SPECIES_WASPMON",
  "SPECIES_XV_MON",
  "SPECIES_ALGOMON_PERFECT",
  "SPECIES_AMPHIMON",
  "SPECIES_ANDIRAMON",
  "SPECIES_ANDROMON",
  "SPECIES_ANGEWOMON",
  "SPECIES_ASTAMON",
  "SPECIES_BOUTMON",
  "SPECIES_CANNONBEEMON",
  "SPECIES_CERBERUMON",
  "SPECIES_CRESCEMON",
  "SPECIES_CRYS_PALEDRAMON",
  "SPECIES_CYBERDRAMON",
  "SPECIES_DORUGUREMON",
  "SPECIES_DURANDAMON",
  "SPECIES_ETEMON",
  "SPECIES_FLAREMON",
  "SPECIES_GARUDAMON",
  "SPECIES_GRANDGALEMON",
  "SPECIES_GRAPLEOMON",
  "SPECIES_HISYARYUMON",
  "SPECIES_INFERMON",
  "SPECIES_JEWELBEEMON",
  "SPECIES_KNIGHTMON",
  "SPECIES_LADYDEVIMON",
  "SPECIES_LAMORTMON",
  "SPECIES_LILAMON",
  "SPECIES_LOADERLIOMON",
  "SPECIES_MACHGAOGAMON",
  "SPECIES_MAGNAANGEMON",
  "SPECIES_MARINEDEVIMON",
  "SPECIES_MEGAKABUTERIMON",
  "SPECIES_MEGASEADRAMON",
  "SPECIES_MEGALO_GROWMON",
  "SPECIES_MYOTISMON",
  "SPECIES_OKUWAMON",
  "SPECIES_OMEGASHOUTMON",
  "SPECIES_PAILDRAMON",
  "SPECIES_PARROTMON",
  "SPECIES_PHANTOMON",
  "SPECIES_RAPIDMON_PERFECT",
  "SPECIES_SAVIORHACKMON",
  "SPECIES_SHOGUNGEKOMON",
  "SPECIES_SILPHYMON",
  "SPECIES_SKULLGREYMON",
  "SPECIES_SKULLMERAMON",
  "SPECIES_TANKDRAMON",
  "SPECIES_TAOMON",
  "SPECIES_TRICERAMON",
  "SPECIES_WEREGARURUMON",
  "SPECIES_WINGDRAMON",
  "SPECIES_ZUDOMON",
  "SPECIES_ALGOMON_ULTIMATE",
  "SPECIES_APOLLOMON",
  "SPECIES_BANCHOLEOMON",
  "SPECIES_BEELZEBUMON",
  "SPECIES_BELPHEMON_SLEEP_MODE",
  "SPECIES_BOLTMON",
  "SPECIES_CHERUBIMON_VIRTUE",
  "SPECIES_CRANIUMMON",
  "SPECIES_CTHYLLAMON",
  "SPECIES_DORUGORAMON",
  "SPECIES_DARKDRAMON",
  "SPECIES_DIABLOMON",
  "SPECIES_DIANAMON",
  "SPECIES_DIARBBITMON",
  "SPECIES_DUKEMON",
  "SPECIES_EBONWUMON",
  "SPECIES_GRAN_KUWAGAMON",
  "SPECIES_GRYPHONMON",
  "SPECIES_HEAVYLEOMON",
  "SPECIES_HERCULESKABUTERIMON",
  "SPECIES_HEXEBLAUMON",
  "SPECIES_HIANDROMON",
  "SPECIES_IMPERIALDRAMON_DRAGON_MODE",
  "SPECIES_JESMON",
  "SPECIES_JUSTIMON",
  "SPECIES_KAZUCHIMON",
  "SPECIES_LILITHMON",
  "SPECIES_MARINEANGEMON",
  "SPECIES_METALETEMON",
  "SPECIES_METALGARURUMON",
  "SPECIES_METALSEADRAMON",
  "SPECIES_MIRAGEGAOGAMON",
  "SPECIES_OPHANIMON",
  "SPECIES_OURYUMON",
  "SPECIES_PHOENIXMON",
  "SPECIES_PIEMON",
  "SPECIES_PLUTOMON",
  "SPECIES_PUKUMON",
  "SPECIES_QUEENBEEMON",
  "SPECIES_RAGNA_LORDMON",
  "SPECIES_ROSEMON",
  "SPECIES_RUSTTYRANNOMON",
  "SPECIES_SABERLEOMON",
  "SPECIES_SAINT_GALGOMON",
  "SPECIES_SAKUYAMON",
  "SPECIES_SERAPHIMON",
  "SPECIES_SHOUTMON_X7_SUPERIOR_MODE",
  "SPECIES_SLAYERDRAMON",
  "SPECIES_TIGERVESPAMON",
  "SPECIES_VALKYRIMON",
  "SPECIES_VIKEMON",
  "SPECIES_ZEPHAGAMON"
]);

GAME_CONTENT_ROWS.push(...[
  [
    "Compra no Comerciante Itinerante",
    "Traveling Merchant Purchase",
    "Compra en el comerciante itinerante",
    "Compra no Comerciante Itinerante"
  ],
  [
    "Digimon nasceu",
    "Digimon hatched",
    "Digimon nació",
    "Digimon nasceu"
  ],
  [
    "Digievolução concluída",
    "Digivolution completed",
    "Digievolución completada",
    "Digievolução concluída"
  ],
  [
    "Renascimento concluído",
    "Rebirth completed",
    "Renacimiento completado",
    "Renascimento concluído"
  ],
  [
    "Missão resgatada",
    "Mission claimed",
    "Misión recogida",
    "Missão resgatada"
  ],
  [
    "Recompensas da missão recebidas.",
    "Mission rewards received.",
    "Recompensas de misión recibidas.",
    "Recompensas da missão recebidas."
  ],
  [
    "Ataque ao Chefe Mundial",
    "World Boss Attack",
    "Ataque al jefe mundial",
    "Ataque ao Chefe Mundial"
  ],
  [
    "Desafio de chefe",
    "Boss Challenge",
    "Desafío de jefe",
    "Desafio de chefe"
  ],
  [
    "Ataque realizado",
    "Attack made",
    "Ataque realizado",
    "Ataque realizado"
  ],
  [
    "Vitória! Recompensa recebida.",
    "Victory! Reward received.",
    "¡Victoria! Recompensa recibida.",
    "Vitória! Recompensa recebida."
  ],
  [
    "Derrota nesta tentativa.",
    "Defeat this attempt.",
    "Derrota en este intento.",
    "Derrota nesta tentativa."
  ],
  [
    "Conquista resgatada",
    "Achievement claimed",
    "Logro recogido",
    "Conquista resgatada"
  ],
  [
    "Expedição Cooperativa",
    "Cooperative Expedition",
    "Expedición cooperativa",
    "Expedição Cooperativa"
  ],
  [
    "Missão de clã resgatada",
    "Clan mission claimed",
    "Misión de clan recogida",
    "Missão de clã resgatada"
  ],
  [
    "Contribuição concluída",
    "Contribution completed",
    "Contribución completada",
    "Contribuição concluída"
  ],
  [
    "Refinamento de equipamento",
    "Equipment refinement",
    "Refinamiento de equipo",
    "Refinamento de equipamento"
  ],
  [
    "Ascensão de equipamento",
    "Equipment ascension",
    "Ascensión de equipo",
    "Ascensão de equipamento"
  ],
  [
    "Forja de equipamento",
    "Equipment forging",
    "Forja de equipo",
    "Forja de equipamento"
  ],
  [
    "Falhou; peça destruída",
    "Failed; piece destroyed",
    "Falló; pieza destruida",
    "Falhou; peça destruída"
  ],
  [
    "Falhou; peça preservada",
    "Failed; piece preserved",
    "Falló; pieza conservada",
    "Falhou; peça preservada"
  ],
  [
    "Raridade preservada com cristal",
    "Rarity preserved with crystal",
    "Rareza conservada con cristal",
    "Raridade preservada com cristal"
  ],
  [
    "Há mais itens neste resultado; consulte o inventário e a auditoria com o suporte.",
    "More items in this result; check inventory and contact support for the audit.",
    "Hay más objetos en este resultado; consulta el inventario y solicita la auditoría al soporte.",
    "Há mais itens neste resultado; consulte o inventário e a auditoria com o suporte."
  ],
  [
    "Houve excedentes descartados por limite de estoque, conforme a opção de abertura escolhida.",
    "Excess items were discarded due to stack limits, as chosen when opening.",
    "Se descartaron excedentes por el límite de acumulación según la opción de apertura elegida.",
    "Houve excedentes descartados por limite de estoque, conforme a opção de abertura escolhida."
  ],
  [
    "Proteção",
    "Protection",
    "Protección",
    "Proteção"
  ],
  [
    "Redução de defesa",
    "Defense reduction",
    "Reducción de defensa",
    "Redução de defesa"
  ],
  [
    "Dano",
    "Damage",
    "Daño",
    "Dano"
  ],
  [
    "Cura",
    "Healing",
    "Curación",
    "Cura"
  ],
  [
    "Ataque básico",
    "Basic attack",
    "Ataque básico",
    "Ataque básico"
  ],
  [
    "efeito encerrado",
    "effect ended",
    "efecto finalizado",
    "efeito encerrado"
  ],
  [
    "resta 1 ataque recebido",
    "1 incoming attack remaining",
    "queda 1 ataque recibido",
    "resta 1 ataque recebido"
  ]
]);
const GAME_CONTENT_PATTERNS = [
 ["^Proteção de (\\d+)% por (\\d+) ataques recebidos$","Protection of {0}% for {1} incoming attacks","Protección del {0}% durante {1} ataques recibidos"],
 ["^Dano e defesa reduzida em (\\d+)% por (\\d+) ataques$","Damage and defense reduced by {0}% for {1} attacks","Daño y defensa reducida un {0}% durante {1} ataques"],
 ["^(Proteção|Redução de defesa) do (atacante|defensor) \\((\\d+)%\\): (.+)$","{0} on {1} ({2}%): {3}","{0} del {1} ({2}%): {3}"],
 ["^restam (\\d+) ataques recebidos$","{0} incoming attacks remaining","quedan {0} ataques recibidos"],
 ["^Torre Infinita · Andar (\\d+)$","Infinite Tower · Floor {0}","Torre Infinita · Piso {0}"],
 ["^Custo: (\\d+) Bits e (\\d+) Dados Digitais$","Cost: {0} Bits and {1} Digital Data","Coste: {0} Bits y {1} datos digitales"],
 ["^Custo: (\\d+) Bits$","Cost: {0} Bits","Coste: {0} Bits"],
 ["^Raridade: (.+)$","Rarity: {0}","Rareza: {0}"],
 ["^Grade: (.+)$","Grade: {0}","Grado: {0}"],
 ["^Digitama: (.+)$","Digitama: {0}","Digitama: {0}"],
 ["^Parceiro: (.+)$","Partner: {0}","Compañero: {0}","opaque"],
 ["^Nível: (\\d+)$","Level: {0}","Nivel: {0}"],
 ["^Renascimentos: (\\d+)$","Rebirths: {0}","Renacimientos: {0}"],
 ["^Dano causado: (\\d+)$","Damage dealt: {0}","Daño causado: {0}"],
 ["^Rodadas: (\\d+)$","Rounds: {0}","Rondas: {0}"],
 ["^Para o clã: \\+(\\d+) XP e \\+(\\d+) HM$","For the clan: +{0} XP and +{1} HM","Para el clan: +{0} XP y +{1} HM"],
 ["^Cópias consumidas: (\\d+)$","Copies consumed: {0}","Copias consumidas: {0}"],
 ["^Núcleo consumido: (.+)$","Core consumed: {0}","Núcleo consumido: {0}"],
 ["^Consumido: (.+)$","Consumed: {0}","Consumido: {0}"],
 ["^(\\d+) × (.+)$","{0} × {1}","{0} × {1}"],
 ["^(.+) · (Vitória|Derrota|Ataque realizado|Vitória! Recompensa recebida\\.|Derrota nesta tentativa\\.)$","{0} · {1}","{0} · {1}"],
 ["^(.+) · Sucesso \\+(\\d+)$","{0} · Success +{1}","{0} · Éxito +{1}"],
 ["^(.+) · (Falhou; peça destruída|Falhou; peça preservada)$","{0} · {1}","{0} · {1}"],
 ["^(.+) · Ascensão (\\d+)$","{0} · Ascension {1}","{0} · Ascensión {1}"],
 ["^Disponível após: (.+)$","Available after {0}","Disponible después de {0}"],
 ["^(.+) · (Comum|Raro|Épico|Lendário)$","{0} · {1}","{0} · {1}"]
]
;
const GAME_ERROR_MESSAGES = {
  "Invalid JWT subject": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Invalid JWT token": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Invalid JWT signature": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Invalid JWT algorithm": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Missing JWT token": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Invalid JWT issuer": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Invalid JWT expiration": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Expired JWT token": {
    "pt": "Sessão inválida ou expirada. Entre novamente.",
    "en": "Invalid or expired session. Sign in again.",
    "es": "Sesión no válida o caducada. Inicia sesión de nuevo."
  },
  "Player not found": {
    "pt": "Jogador não encontrado.",
    "en": "Player not found.",
    "es": "Jugador no encontrado."
  },
  "Jogador não encontrado.": {
    "pt": "Jogador não encontrado.",
    "en": "Player not found.",
    "es": "Jugador no encontrado."
  },
  "Jogador não encontrado": {
    "pt": "Jogador não encontrado.",
    "en": "Player not found.",
    "es": "Jugador no encontrado."
  },
  "Jogador destinatário não encontrado.": {
    "pt": "Jogador não encontrado.",
    "en": "Player not found.",
    "es": "Jugador no encontrado."
  },
  "Clan not found": {
    "pt": "Clã não encontrado.",
    "en": "Clan not found.",
    "es": "Clan no encontrado."
  },
  "Clã não encontrado.": {
    "pt": "Clã não encontrado.",
    "en": "Clan not found.",
    "es": "Clan no encontrado."
  },
  "Clã destinatário não encontrado.": {
    "pt": "Clã não encontrado.",
    "en": "Clan not found.",
    "es": "Clan no encontrado."
  },
  "You are not a member of this clan": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "You are not in a clan": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "You must be in a clan to accept a clan mission": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "You must be in a clan to claim a clan mission": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "You must be in a clan to access the raid": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "You must be in a clan to attack the raid": {
    "pt": "Você precisa pertencer ao clã para realizar esta ação.",
    "en": "You must belong to the clan to perform this action.",
    "es": "Debes pertenecer al clan para realizar esta acción."
  },
  "Only the clan leader can do this": {
    "pt": "Apenas o líder do clã pode realizar esta ação.",
    "en": "Only the clan leader can perform this action.",
    "es": "Solo el líder del clan puede realizar esta acción."
  },
  "Only the leader can transfer leadership": {
    "pt": "Apenas o líder do clã pode realizar esta ação.",
    "en": "Only the clan leader can perform this action.",
    "es": "Solo el líder del clan puede realizar esta acción."
  },
  "Only the leader can dissolve the clan": {
    "pt": "Apenas o líder do clã pode realizar esta ação.",
    "en": "Only the clan leader can perform this action.",
    "es": "Solo el líder del clan puede realizar esta acción."
  },
  "Only the leader can buy upgrades": {
    "pt": "Apenas o líder do clã pode realizar esta ação.",
    "en": "Only the clan leader can perform this action.",
    "es": "Solo el líder del clan puede realizar esta acción."
  },
  "Only the clan leader can buy upgrades": {
    "pt": "Apenas o líder do clã pode realizar esta ação.",
    "en": "Only the clan leader can perform this action.",
    "es": "Solo el líder del clan puede realizar esta acción."
  },
  "You are already in a clan": {
    "pt": "O jogador já pertence a um clã.",
    "en": "The player already belongs to a clan.",
    "es": "El jugador ya pertenece a un clan."
  },
  "Este jogador já pertence a um clã.": {
    "pt": "O jogador já pertence a um clã.",
    "en": "The player already belongs to a clan.",
    "es": "El jugador ya pertenece a un clan."
  },
  "Clan is full": {
    "pt": "O clã está cheio. Libere uma vaga para continuar.",
    "en": "The clan is full. Free a slot to continue.",
    "es": "El clan está lleno. Libera un espacio para continuar."
  },
  "O clã está cheio.": {
    "pt": "O clã está cheio. Libere uma vaga para continuar.",
    "en": "The clan is full. Free a slot to continue.",
    "es": "El clan está lleno. Libera un espacio para continuar."
  },
  "O clã está cheio. O convite continua pendente.": {
    "pt": "O clã está cheio. Libere uma vaga para continuar.",
    "en": "The clan is full. Free a slot to continue.",
    "es": "El clan está lleno. Libera un espacio para continuar."
  },
  "Já existe um convite pendente para este jogador.": {
    "pt": "Já existe um convite pendente para este jogador.",
    "en": "An invitation is already pending for this player.",
    "es": "Ya hay una invitación pendiente para este jugador."
  },
  "Você não pode convidar a si mesmo.": {
    "pt": "Você não pode convidar a si mesmo.",
    "en": "You cannot invite yourself.",
    "es": "No puedes invitarte a ti mismo."
  },
  "You need an active Digimon to create a clan": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Active Digimon not found": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "No active Digimon selected": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Active digimon not found": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Nenhum Digimon ativo selecionado": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Digimon ativo não encontrado": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "You have no active Digimon to fight in the arena": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "No active digimon selected": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Selecione um Digimon ativo antes de resgatar a premiação.": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Digimon ativo não encontrado.": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "É necessário ter um Digimon ativo para consultar o custo.": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "É necessário ter um Digimon ativo para pagar o custo.": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Nenhum Digimon ativo selecionado.": {
    "pt": "Selecione um Digimon ativo antes de continuar.",
    "en": "Select an active Digimon before continuing.",
    "es": "Selecciona un Digimon activo antes de continuar."
  },
  "Not enough bits on your active Digimon to create a clan": {
    "pt": "Bits insuficientes para criar o clã.",
    "en": "Not enough Bits to create the clan.",
    "es": "Bits insuficientes para crear el clan."
  },
  "Clan name already taken": {
    "pt": "Este nome de clã já está em uso.",
    "en": "This clan name is already taken.",
    "es": "Este nombre de clan ya está en uso."
  },
  "Clan tag already taken": {
    "pt": "Esta tag de clã já está em uso.",
    "en": "This clan tag is already taken.",
    "es": "Esta etiqueta de clan ya está en uso."
  },
  "Leader must transfer leadership before leaving": {
    "pt": "Transfira a liderança antes de sair do clã.",
    "en": "Transfer leadership before leaving the clan.",
    "es": "Transfiere el liderazgo antes de salir del clan."
  },
  "You already have an active clan mission": {
    "pt": "Você já possui uma missão de clã ativa.",
    "en": "You already have an active clan mission.",
    "es": "Ya tienes una misión de clan activa."
  },
  "You already accepted this clan mission today": {
    "pt": "Você já aceitou esta missão de clã hoje.",
    "en": "You already accepted this clan mission today.",
    "es": "Ya aceptaste esta misión de clan hoy."
  },
  "Clan mission not found": {
    "pt": "Missão não encontrada.",
    "en": "Mission not found.",
    "es": "Misión no encontrada."
  },
  "Missão não encontrada": {
    "pt": "Missão não encontrada.",
    "en": "Mission not found.",
    "es": "Misión no encontrada."
  },
  "Mission not found": {
    "pt": "Missão não encontrada.",
    "en": "Mission not found.",
    "es": "Misión no encontrada."
  },
  "Clan level too low for this mission": {
    "pt": "O nível do clã é insuficiente para esta missão.",
    "en": "Clan level is too low for this mission.",
    "es": "El nivel del clan es insuficiente para esta misión."
  },
  "Upgrade not found": {
    "pt": "Melhoria não encontrada.",
    "en": "Upgrade not found.",
    "es": "Mejora no encontrada."
  },
  "Upgrade response not found": {
    "pt": "Melhoria não encontrada.",
    "en": "Upgrade not found.",
    "es": "Mejora no encontrada."
  },
  "This mission belongs to another clan": {
    "pt": "Esta missão pertence a outro clã.",
    "en": "This mission belongs to another clan.",
    "es": "Esta misión pertenece a otro clan."
  },
  "This clan mission cannot be claimed": {
    "pt": "Esta missão de clã não pode ser resgatada.",
    "en": "This clan mission cannot be claimed.",
    "es": "Esta misión de clan no se puede recoger."
  },
  "Mission not completed yet": {
    "pt": "Missão ainda não foi concluída.",
    "en": "Mission is not completed yet.",
    "es": "La misión aún no se ha completado."
  },
  "Missão ainda não foi concluída": {
    "pt": "Missão ainda não foi concluída.",
    "en": "Mission is not completed yet.",
    "es": "La misión aún no se ha completado."
  },
  "Contribution chest is not configured": {
    "pt": "Baú de contribuição indisponível.",
    "en": "Contribution chest unavailable.",
    "es": "Cofre de contribución no disponible."
  },
  "Description is too long": {
    "pt": "A descrição é muito longa.",
    "en": "The description is too long.",
    "es": "La descripción es demasiado larga."
  },
  "Emblem code is too long": {
    "pt": "O código do emblema é muito longo.",
    "en": "The emblem code is too long.",
    "es": "El código del emblema es demasiado largo."
  },
  "Player is not a member of this clan": {
    "pt": "O jogador não é membro deste clã.",
    "en": "The player is not a member of this clan.",
    "es": "El jugador no pertenece a este clan."
  },
  "You are not allowed to manage this clan": {
    "pt": "Você não tem permissão para gerenciar este membro ou clã.",
    "en": "You do not have permission to manage this member or clan.",
    "es": "No tienes permiso para gestionar este miembro o clan."
  },
  "You are not allowed to invite players to this clan": {
    "pt": "Você não tem permissão para gerenciar este membro ou clã.",
    "en": "You do not have permission to manage this member or clan.",
    "es": "No tienes permiso para gestionar este miembro o clan."
  },
  "You are not allowed to kick this member": {
    "pt": "Você não tem permissão para gerenciar este membro ou clã.",
    "en": "You do not have permission to manage this member or clan.",
    "es": "No tienes permiso para gestionar este miembro o clan."
  },
  "You are not allowed to change this member's role": {
    "pt": "Você não tem permissão para gerenciar este membro ou clã.",
    "en": "You do not have permission to manage this member or clan.",
    "es": "No tienes permiso para gestionar este miembro o clan."
  },
  "Cannot change the leader's role directly": {
    "pt": "Você não tem permissão para gerenciar este membro ou clã.",
    "en": "You do not have permission to manage this member or clan.",
    "es": "No tienes permiso para gestionar este miembro o clan."
  },
  "Use the transfer endpoint to change the leader": {
    "pt": "Use a transferência de liderança para alterar o líder.",
    "en": "Use leadership transfer to change the leader.",
    "es": "Usa la transferencia de liderazgo para cambiar al líder."
  },
  "Only clan officers and leaders can withdraw items": {
    "pt": "Apenas oficiais e líderes podem retirar itens.",
    "en": "Only officers and leaders can withdraw items.",
    "es": "Solo oficiales y líderes pueden retirar objetos."
  },
  "Clan level too low to unlock this upgrade": {
    "pt": "O nível do clã é insuficiente para esta melhoria.",
    "en": "Clan level is too low for this upgrade.",
    "es": "El nivel del clan es insuficiente para esta mejora."
  },
  "Upgrade already at max level": {
    "pt": "A melhoria já está no nível máximo.",
    "en": "This upgrade is at maximum level.",
    "es": "La mejora ya tiene el nivel máximo."
  },
  "Not enough Honor Marks": {
    "pt": "Marcas de Honra insuficientes.",
    "en": "Not enough Honor Marks.",
    "es": "Marcas de honor insuficientes."
  },
  "Clan cannot be dissolved while its storage is not empty": {
    "pt": "Esvazie o armazém antes de dissolver o clã.",
    "en": "Empty storage before dissolving the clan.",
    "es": "Vacía el almacén antes de disolver el clan."
  },
  "Não existe uma incursão para este clã.": {
    "pt": "Nenhuma incursão de clã disponível.",
    "en": "No clan raid is available.",
    "es": "No hay incursiones de clan disponibles."
  },
  "No clan raid boss is available": {
    "pt": "Nenhuma incursão de clã disponível.",
    "en": "No clan raid is available.",
    "es": "No hay incursiones de clan disponibles."
  },
  "O novo ciclo só pode ser aberto depois que a incursão atual for derrotada.": {
    "pt": "O ciclo atual precisa ser derrotado antes de abrir outro.",
    "en": "The current boss must be defeated before opening another cycle.",
    "es": "Debes derrotar al jefe actual antes de abrir otro ciclo."
  },
  "O novo ciclo só pode ser aberto depois que o Boss Mundial atual for derrotado.": {
    "pt": "O ciclo atual precisa ser derrotado antes de abrir outro.",
    "en": "The current boss must be defeated before opening another cycle.",
    "es": "Debes derrotar al jefe actual antes de abrir otro ciclo."
  },
  "Digimon does not belong to player": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "This Digimon does not belong to the player": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Active digimon does not belong to this player": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Active Digimon does not belong to player": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "O Digimon ativo não pertence ao jogador atual.": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "O Digimon ativo não pertence a este jogador": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Um ou mais Digimons não pertencem ao jogador": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Digimon indisponível para esta conta": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Este Digimon não pertence ao jogador": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "O Digimon ativo não pertence a este jogador.": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "Digimon does not belong to this player": {
    "pt": "Este Digimon não pertence a este jogador.",
    "en": "This Digimon does not belong to this player.",
    "es": "Este Digimon no pertenece a este jugador."
  },
  "The clan raid has already been defeated today": {
    "pt": "O chefe foi derrotado. O próximo ciclo ficará disponível após o intervalo.",
    "en": "The boss was defeated. The next cycle opens after the cooldown.",
    "es": "El jefe fue derrotado. El próximo ciclo estará disponible tras el intervalo."
  },
  "O Chefe Mundial foi derrotado. O próximo renascimento ocorrerá uma hora após a derrota.": {
    "pt": "O chefe foi derrotado. O próximo ciclo ficará disponível após o intervalo.",
    "en": "The boss was defeated. The next cycle opens after the cooldown.",
    "es": "El jefe fue derrotado. El próximo ciclo estará disponible tras el intervalo."
  },
  "Boss not found": {
    "pt": "Chefe não encontrado.",
    "en": "Boss not found.",
    "es": "Jefe no encontrado."
  },
  "Item not found in personal inventory": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item definition not found": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item not found in active Digimon inventory": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Definição do item da premiação não encontrada.": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item não encontrado no inventário": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item não encontrado no catálogo": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item not found": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item not found in inventory": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Item não encontrado.": {
    "pt": "Item não encontrado no catálogo ou inventário.",
    "en": "Item not found in the catalog or inventory.",
    "es": "Objeto no encontrado en el catálogo o inventario."
  },
  "Not enough items in personal inventory": {
    "pt": "Você não possui quantidade suficiente deste item.",
    "en": "You do not have enough of this item.",
    "es": "No tienes suficiente cantidad de este objeto."
  },
  "Not enough items in clan storage": {
    "pt": "Você não possui quantidade suficiente deste item.",
    "en": "You do not have enough of this item.",
    "es": "No tienes suficiente cantidad de este objeto."
  },
  "Você não possui este item.": {
    "pt": "Você não possui quantidade suficiente deste item.",
    "en": "You do not have enough of this item.",
    "es": "No tienes suficiente cantidad de este objeto."
  },
  "O armazém do clã não possui slots disponíveis.": {
    "pt": "O armazém do clã está cheio.",
    "en": "Clan storage is full.",
    "es": "El almacén del clan está lleno."
  },
  "Personal inventory has no room for this quantity": {
    "pt": "O inventário não comporta esta quantidade.",
    "en": "Your inventory has no room for this quantity.",
    "es": "Tu inventario no admite esta cantidad."
  },
  "Quantity must be between 1 and 999": {
    "pt": "A quantidade deve estar entre 1 e 999.",
    "en": "Quantity must be between 1 and 999.",
    "es": "La cantidad debe estar entre 1 y 999."
  },
  "A quantidade máxima por compra é 999 unidades": {
    "pt": "A quantidade deve estar entre 1 e 999.",
    "en": "Quantity must be between 1 and 999.",
    "es": "La cantidad debe estar entre 1 y 999."
  },
  "Only tradable items can be stored in the clan storage": {
    "pt": "Apenas itens negociáveis podem ser depositados no clã.",
    "en": "Only tradable items can be deposited in clan storage.",
    "es": "Solo se pueden depositar objetos negociables en el almacén del clan."
  },
  "Boss is not active": {
    "pt": "Este chefe está inativo.",
    "en": "This boss is inactive.",
    "es": "Este jefe está inactivo."
  },
  "This boss can only be challenged through its dedicated raid": {
    "pt": "Use a incursão específica para desafiar este chefe.",
    "en": "Use the dedicated raid to challenge this boss.",
    "es": "Usa la incursión específica para desafiar a este jefe."
  },
  "Digimon not found": {
    "pt": "Digimon não encontrado.",
    "en": "Digimon not found.",
    "es": "Digimon no encontrado."
  },
  "Digimon não encontrado.": {
    "pt": "Digimon não encontrado.",
    "en": "Digimon not found.",
    "es": "Digimon no encontrado."
  },
  "Digimon não encontrado": {
    "pt": "Digimon não encontrado.",
    "en": "Digimon not found.",
    "es": "Digimon no encontrado."
  },
  "One or more Digimons not found": {
    "pt": "Digimon não encontrado.",
    "en": "Digimon not found.",
    "es": "Digimon no encontrado."
  },
  "No world boss is available": {
    "pt": "Nenhum Chefe Mundial disponível.",
    "en": "No World Boss is available.",
    "es": "No hay jefes mundiales disponibles."
  },
  "Digimon has no linked DigimonInfo. Cannot determine evolution options.": {
    "pt": "O Digimon não possui dados de espécie vinculados para evoluir.",
    "en": "The Digimon has no linked species data for evolution.",
    "es": "El Digimon no tiene datos de especie vinculados para evolucionar."
  },
  "Digimon has no linked DigimonInfo. Cannot evolve.": {
    "pt": "O Digimon não possui dados de espécie vinculados para evoluir.",
    "en": "The Digimon has no linked species data for evolution.",
    "es": "El Digimon no tiene datos de especie vinculados para evolucionar."
  },
  "Selecione quantidades positivas de fragmentos.": {
    "pt": "Selecione quantidades positivas de fragmentos.",
    "en": "Select positive fragment quantities.",
    "es": "Selecciona cantidades positivas de fragmentos."
  },
  "Entregue fragmentos de outras formas do mesmo estágio.": {
    "pt": "Entregue fragmentos de outras formas do mesmo estágio.",
    "en": "Give fragments from other forms of the same stage.",
    "es": "Entrega fragmentos de otras formas de la misma etapa."
  },
  "Selecione o Digimon ativo para trocar fragmentos.": {
    "pt": "Selecione o Digimon ativo para trocar fragmentos.",
    "en": "Select the active Digimon to exchange fragments.",
    "es": "Selecciona al Digimon activo para intercambiar fragmentos."
  },
  "A troca exige uma próxima evolução disponível.": {
    "pt": "Esta linha não oferece uma próxima evolução com fragmento para troca.",
    "en": "This line has no next evolution with an exchangeable fragment.",
    "es": "Esta línea no ofrece una siguiente evolución con fragmento para intercambiar."
  },
  "Essa evolução não tem fragmento específico para troca.": {
    "pt": "Esta linha não oferece uma próxima evolução com fragmento para troca.",
    "en": "This line has no next evolution with an exchangeable fragment.",
    "es": "Esta línea no ofrece una siguiente evolución con fragmento para intercambiar."
  },
  "Essa linha não oferece uma próxima evolução para o Digimon ativo.": {
    "pt": "Esta linha não oferece uma próxima evolução com fragmento para troca.",
    "en": "This line has no next evolution with an exchangeable fragment.",
    "es": "Esta línea no ofrece una siguiente evolución con fragmento para intercambiar."
  },
  "Linha evolutiva indisponível.": {
    "pt": "Linha evolutiva indisponível.",
    "en": "Evolution line unavailable.",
    "es": "Línea evolutiva no disponible."
  },
  "Evolution line not found or inactive": {
    "pt": "Linha evolutiva indisponível.",
    "en": "Evolution line unavailable.",
    "es": "Línea evolutiva no disponible."
  },
  "No evolution line found for this Digimon": {
    "pt": "Linha evolutiva indisponível.",
    "en": "Evolution line unavailable.",
    "es": "Línea evolutiva no disponible."
  },
  "Estágio indisponível para troca.": {
    "pt": "Estágio indisponível para troca.",
    "en": "Stage unavailable for exchange.",
    "es": "Etapa no disponible para intercambio."
  },
  "Conteúdo do guia desconhecido.": {
    "pt": "Conteúdo do guia desconhecido.",
    "en": "Unknown guide topic.",
    "es": "Contenido de guía desconocido."
  },
  "A etapa do tutorial ainda não foi concluída": {
    "pt": "A etapa do tutorial ainda não foi concluída.",
    "en": "This tutorial step is not completed yet.",
    "es": "Esta etapa del tutorial aún no está completada."
  },
  "Conclua todas as etapas do tutorial antes de finalizá-lo": {
    "pt": "Conclua todas as etapas antes de finalizar o tutorial.",
    "en": "Complete every step before finishing the tutorial.",
    "es": "Completa todas las etapas antes de finalizar el tutorial."
  },
  "Resgate todas as recompensas do tutorial antes de finalizá-lo": {
    "pt": "Resgate todas as recompensas antes de finalizar o tutorial.",
    "en": "Claim all rewards before finishing the tutorial.",
    "es": "Recoge todas las recompensas antes de finalizar el tutorial."
  },
  "Conquista não encontrada.": {
    "pt": "Conquista não encontrada.",
    "en": "Achievement not found.",
    "es": "Logro no encontrado."
  },
  "Conquistas aguardando processamento. Aguarde a próxima atualização.": {
    "pt": "Conquistas aguardando processamento. Aguarde a próxima atualização.",
    "en": "Achievements await processing. Wait for the next update.",
    "es": "Los logros esperan procesamiento. Espera la próxima actualización."
  },
  "Recompensa já resgatada.": {
    "pt": "Recompensa já resgatada.",
    "en": "Reward already claimed.",
    "es": "Recompensa ya recogida."
  },
  "Missão já foi resgatada": {
    "pt": "Recompensa já resgatada.",
    "en": "Reward already claimed.",
    "es": "Recompensa ya recogida."
  },
  "A missão já foi resgatada": {
    "pt": "Recompensa já resgatada.",
    "en": "Reward already claimed.",
    "es": "Recompensa ya recogida."
  },
  "A meta desta conquista ainda não foi atingida.": {
    "pt": "A meta desta conquista ainda não foi atingida.",
    "en": "This achievement goal has not been reached yet.",
    "es": "Aún no se ha alcanzado la meta de este logro."
  },
  "Item de recompensa indisponível.": {
    "pt": "Recompensa indisponível no catálogo.",
    "en": "Reward unavailable in the catalog.",
    "es": "Recompensa no disponible en el catálogo."
  },
  "Baú da expedição indisponível": {
    "pt": "Recompensa indisponível no catálogo.",
    "en": "Reward unavailable in the catalog.",
    "es": "Recompensa no disponible en el catálogo."
  },
  "Carga de Energia Total não encontrada no catálogo.": {
    "pt": "Recompensa indisponível no catálogo.",
    "en": "Reward unavailable in the catalog.",
    "es": "Recompensa no disponible en el catálogo."
  },
  "Recompensa da torre indisponível.": {
    "pt": "Recompensa indisponível no catálogo.",
    "en": "Reward unavailable in the catalog.",
    "es": "Recompensa no disponible en el catálogo."
  },
  "Seu saldo de Bits não comporta esta recompensa.": {
    "pt": "O saldo de Bits atingiu o limite. Libere saldo antes de resgatar.",
    "en": "Bits balance reached its limit. Free some balance before claiming.",
    "es": "El saldo de Bits alcanzó el límite. Libera saldo antes de recoger."
  },
  "O saldo de Bits do Digimon não comporta esta premiação.": {
    "pt": "O saldo de Bits atingiu o limite. Libere saldo antes de resgatar.",
    "en": "Bits balance reached its limit. Free some balance before claiming.",
    "es": "El saldo de Bits alcanzó el límite. Libera saldo antes de recoger."
  },
  "Um participante atingiu o limite de Bits": {
    "pt": "O saldo de Bits atingiu o limite. Libere saldo antes de resgatar.",
    "en": "Bits balance reached its limit. Free some balance before claiming.",
    "es": "El saldo de Bits alcanzó el límite. Libera saldo antes de recoger."
  },
  "Bits overflow": {
    "pt": "O saldo de Bits atingiu o limite. Libere saldo antes de resgatar.",
    "en": "Bits balance reached its limit. Free some balance before claiming.",
    "es": "El saldo de Bits alcanzó el límite. Libera saldo antes de recoger."
  },
  "Saldo de Bits no limite. Libere saldo antes de receber a recompensa.": {
    "pt": "O saldo de Bits atingiu o limite. Libere saldo antes de resgatar.",
    "en": "Bits balance reached its limit. Free some balance before claiming.",
    "es": "El saldo de Bits alcanzó el límite. Libera saldo antes de recoger."
  },
  "Equipamentos devem ser comprados um por vez": {
    "pt": "Equipamentos devem ser negociados individualmente.",
    "en": "Equipment must be traded one piece at a time.",
    "es": "Los equipos deben negociarse de uno en uno."
  },
  "Equipamentos devem ser comprados individualmente": {
    "pt": "Equipamentos devem ser negociados individualmente.",
    "en": "Equipment must be traded one piece at a time.",
    "es": "Los equipos deben negociarse de uno en uno."
  },
  "Equipamentos devem ser publicados individualmente": {
    "pt": "Equipamentos devem ser negociados individualmente.",
    "en": "Equipment must be traded one piece at a time.",
    "es": "Los equipos deben negociarse de uno en uno."
  },
  "Opponent not found": {
    "pt": "Oponente não encontrado.",
    "en": "Opponent not found.",
    "es": "Oponente no encontrado."
  },
  "You cannot challenge your own Digimon": {
    "pt": "Você não pode desafiar seu próprio Digimon.",
    "en": "You cannot challenge your own Digimon.",
    "es": "No puedes desafiar a tu propio Digimon."
  },
  "Opponent is not available": {
    "pt": "Oponente indisponível.",
    "en": "Opponent unavailable.",
    "es": "Oponente no disponible."
  },
  "Opponent stage too far from yours": {
    "pt": "O estágio do oponente está fora do intervalo permitido.",
    "en": "Opponent stage is outside the allowed range.",
    "es": "La etapa del oponente está fuera del intervalo permitido."
  },
  "O oponente foi atualizado por outra partida ao mesmo tempo. Tente novamente.": {
    "pt": "O oponente foi atualizado por outra partida. Tente novamente.",
    "en": "The opponent was updated by another match. Try again.",
    "es": "El oponente fue actualizado por otra partida. Inténtalo de nuevo."
  },
  "Quantity must be greater than zero": {
    "pt": "A quantidade deve ser maior que zero.",
    "en": "Quantity must be greater than zero.",
    "es": "La cantidad debe ser mayor que cero."
  },
  "A quantidade deve ser maior que zero": {
    "pt": "A quantidade deve ser maior que zero.",
    "en": "Quantity must be greater than zero.",
    "es": "La cantidad debe ser mayor que cero."
  },
  "A quantidade do item precisa ser maior que zero.": {
    "pt": "A quantidade deve ser maior que zero.",
    "en": "Quantity must be greater than zero.",
    "es": "La cantidad debe ser mayor que cero."
  },
  "Unit price must be greater than zero": {
    "pt": "O preço por unidade deve ser maior que zero.",
    "en": "Unit price must be greater than zero.",
    "es": "El precio unitario debe ser mayor que cero."
  },
  "Duration must be 24, 48 or 72 hours": {
    "pt": "A duração deve ser 24, 48 ou 72 horas.",
    "en": "Duration must be 24, 48 or 72 hours.",
    "es": "La duración debe ser de 24, 48 o 72 horas."
  },
  "Total amount is too high": {
    "pt": "O valor total é muito alto.",
    "en": "The total amount is too high.",
    "es": "El importe total es demasiado alto."
  },
  "Você já possui o limite de 10 anúncios ativos.": {
    "pt": "Você atingiu o limite de 10 anúncios ativos.",
    "en": "You reached the limit of 10 active listings.",
    "es": "Alcanzaste el límite de 10 anuncios activos."
  },
  "Auction listing not found": {
    "pt": "Anúncio não encontrado.",
    "en": "Listing not found.",
    "es": "Anuncio no encontrado."
  },
  "Only the seller can cancel this listing": {
    "pt": "Apenas o vendedor pode cancelar o anúncio.",
    "en": "Only the seller can cancel the listing.",
    "es": "Solo el vendedor puede cancelar el anuncio."
  },
  "Auction listing is no longer active": {
    "pt": "O anúncio expirou ou não está mais disponível.",
    "en": "The listing expired or is no longer available.",
    "es": "El anuncio caducó o ya no está disponible."
  },
  "Auction listing is no longer available": {
    "pt": "O anúncio expirou ou não está mais disponível.",
    "en": "The listing expired or is no longer available.",
    "es": "El anuncio caducó o ya no está disponible."
  },
  "Auction listing is expired or no longer available": {
    "pt": "O anúncio expirou ou não está mais disponível.",
    "en": "The listing expired or is no longer available.",
    "es": "El anuncio caducó o ya no está disponible."
  },
  "Source Digimon not found": {
    "pt": "A disponibilidade do Digimon mudou. Atualize antes de continuar.",
    "en": "Digimon availability changed. Refresh before continuing.",
    "es": "La disponibilidad del Digimon cambió. Actualiza antes de continuar."
  },
  "Source Digimon does not belong to seller": {
    "pt": "A disponibilidade do Digimon mudou. Atualize antes de continuar.",
    "en": "Digimon availability changed. Refresh before continuing.",
    "es": "La disponibilidad del Digimon cambió. Actualiza antes de continuar."
  },
  "A player in this transaction has no active Digimon": {
    "pt": "A disponibilidade do Digimon mudou. Atualize antes de continuar.",
    "en": "Digimon availability changed. Refresh before continuing.",
    "es": "La disponibilidad del Digimon cambió. Actualiza antes de continuar."
  },
  "Digimon ownership changed during the purchase": {
    "pt": "A disponibilidade do Digimon mudou. Atualize antes de continuar.",
    "en": "Digimon availability changed. Refresh before continuing.",
    "es": "La disponibilidad del Digimon cambió. Actualiza antes de continuar."
  },
  "Active digimon ownership changed": {
    "pt": "A disponibilidade do Digimon mudou. Atualize antes de continuar.",
    "en": "Digimon availability changed. Refresh before continuing.",
    "es": "La disponibilidad del Digimon cambió. Actualiza antes de continuar."
  },
  "Equipamento indisponível": {
    "pt": "Equipamento não encontrado ou indisponível.",
    "en": "Equipment not found or unavailable.",
    "es": "Equipo no encontrado o no disponible."
  },
  "Equipamento reservado não encontrado": {
    "pt": "Equipamento não encontrado ou indisponível.",
    "en": "Equipment not found or unavailable.",
    "es": "Equipo no encontrado o no disponible."
  },
  "Equipamento não encontrado": {
    "pt": "Equipamento não encontrado ou indisponível.",
    "en": "Equipment not found or unavailable.",
    "es": "Equipo no encontrado o no disponible."
  },
  "Equipment not found": {
    "pt": "Equipamento não encontrado ou indisponível.",
    "en": "Equipment not found or unavailable.",
    "es": "Equipo no encontrado o no disponible."
  },
  "You cannot buy your own auction listing": {
    "pt": "Você não pode comprar seu próprio anúncio.",
    "en": "You cannot buy your own listing.",
    "es": "No puedes comprar tu propio anuncio."
  },
  "Informe exatamente um item ou equipamento": {
    "pt": "Informe exatamente um item ou equipamento compatível com o anúncio.",
    "en": "Specify exactly one item or equipment piece compatible with the listing.",
    "es": "Indica exactamente un objeto o equipo compatible con el anuncio."
  },
  "Tipo de anúncio incompatível com o identificador": {
    "pt": "Informe exatamente um item ou equipamento compatível com o anúncio.",
    "en": "Specify exactly one item or equipment piece compatible with the listing.",
    "es": "Indica exactamente un objeto o equipo compatible con el anuncio."
  },
  "Chest not found or inactive": {
    "pt": "Baú não encontrado, inativo ou ausente no inventário.",
    "en": "Chest not found, inactive or missing from inventory.",
    "es": "Cofre no encontrado, inactivo o ausente del inventario."
  },
  "Chest not found in inventory": {
    "pt": "Baú não encontrado, inativo ou ausente no inventário.",
    "en": "Chest not found, inactive or missing from inventory.",
    "es": "Cofre no encontrado, inactivo o ausente del inventario."
  },
  "Chest code and request id are required": {
    "pt": "Identificador da operação inválido ou já usado em outra operação.",
    "en": "Operation identifier is invalid or already used for another operation.",
    "es": "El identificador de operación no es válido o ya se usó en otra operación."
  },
  "Request id is already associated with another chest opening": {
    "pt": "Identificador da operação inválido ou já usado em outra operação.",
    "en": "Operation identifier is invalid or already used for another operation.",
    "es": "El identificador de operación no es válido o ya se usó en otra operación."
  },
  "Identificador já utilizado em outro treinamento": {
    "pt": "Identificador da operação inválido ou já usado em outra operação.",
    "en": "Operation identifier is invalid or already used for another operation.",
    "es": "El identificador de operación no es válido o ya se usó en otra operación."
  },
  "Identificador já utilizado em outra compra": {
    "pt": "Identificador da operação inválido ou já usado em outra operação.",
    "en": "Operation identifier is invalid or already used for another operation.",
    "es": "El identificador de operación no es válido o ya se usó en otra operación."
  },
  "Authorization é obrigatório.": {
    "pt": "Autenticação obrigatória. Entre novamente.",
    "en": "Authentication required. Sign in again.",
    "es": "Se requiere autenticación. Inicia sesión de nuevo."
  },
  "Mail message not found": {
    "pt": "Mensagem não encontrada.",
    "en": "Message not found.",
    "es": "Mensaje no encontrado."
  },
  "Mensagem não encontrada.": {
    "pt": "Mensagem não encontrada.",
    "en": "Message not found.",
    "es": "Mensaje no encontrado."
  },
  "Não foi possível identificar o jogador remetente. Faça login novamente.": {
    "pt": "Não foi possível identificar o remetente. Entre novamente.",
    "en": "Could not identify the sender. Sign in again.",
    "es": "No se pudo identificar al remitente. Inicia sesión de nuevo."
  },
  "Jogador destinatário não encontrado. Confira o nome informado e tente novamente.": {
    "pt": "Destinatário não encontrado. Confira o nome e tente novamente.",
    "en": "Recipient not found. Check the name and try again.",
    "es": "Destinatario no encontrado. Revisa el nombre e inténtalo de nuevo."
  },
  "Você não pode enviar uma mensagem para si mesmo.": {
    "pt": "Você não pode enviar uma mensagem para si mesmo.",
    "en": "You cannot message yourself.",
    "es": "No puedes enviarte un mensaje a ti mismo."
  },
  "O assunto e o texto da mensagem não podem ficar vazios.": {
    "pt": "O assunto e o texto não podem ficar vazios.",
    "en": "Subject and message cannot be empty.",
    "es": "El asunto y el mensaje no pueden quedar vacíos."
  },
  "Somente o destinatário pode executar esta ação.": {
    "pt": "Apenas o destinatário pode realizar esta ação.",
    "en": "Only the recipient can perform this action.",
    "es": "Solo el destinatario puede realizar esta acción."
  },
  "Only the recipient can mark a message as read": {
    "pt": "Apenas o destinatário pode realizar esta ação.",
    "en": "Only the recipient can perform this action.",
    "es": "Solo el destinatario puede realizar esta acción."
  },
  "Esta mensagem não possui uma ação disponível.": {
    "pt": "Esta mensagem não possui uma ação válida disponível.",
    "en": "This message has no valid action available.",
    "es": "Este mensaje no tiene una acción válida disponible."
  },
  "Ação de convite inválida.": {
    "pt": "Esta mensagem não possui uma ação válida disponível.",
    "en": "This message has no valid action available.",
    "es": "Este mensaje no tiene una acción válida disponible."
  },
  "Ação de premiação inválida.": {
    "pt": "Esta mensagem não possui uma ação válida disponível.",
    "en": "This message has no valid action available.",
    "es": "Este mensaje no tiene una acción válida disponible."
  },
  "Convite não encontrado.": {
    "pt": "Convite não encontrado ou pertencente a outro jogador.",
    "en": "Invitation not found or belongs to another player.",
    "es": "Invitación no encontrada o perteneciente a otro jugador."
  },
  "Este convite não pertence ao jogador atual.": {
    "pt": "Convite não encontrado ou pertencente a outro jogador.",
    "en": "Invitation not found or belongs to another player.",
    "es": "Invitación no encontrada o perteneciente a otro jugador."
  },
  "Premiação não encontrada.": {
    "pt": "Premiação não encontrada.",
    "en": "Prize not found.",
    "es": "Premio no encontrado."
  },
  "Resgate a recompensa antes de excluir esta mensagem": {
    "pt": "Resgate a recompensa antes de excluir esta mensagem.",
    "en": "Claim the reward before deleting this message.",
    "es": "Recoge la recompensa antes de eliminar este mensaje."
  },
  "Informe o produto, o equipamento ou o item que deseja vender": {
    "pt": "Informe o produto, equipamento ou item que deseja vender.",
    "en": "Specify the product, equipment or item to sell.",
    "es": "Indica el producto, equipo u objeto que deseas vender."
  },
  "O produto não é um item de inventário": {
    "pt": "O produto não é um item de inventário.",
    "en": "The product is not an inventory item.",
    "es": "El producto no es un objeto de inventario."
  },
  "O equipamento não pertence a este jogador": {
    "pt": "Este equipamento não pertence ao jogador ou Digimon correto.",
    "en": "This equipment does not belong to the required player or Digimon.",
    "es": "Este equipo no pertenece al jugador o Digimon correspondiente."
  },
  "Equipment does not belong to this player": {
    "pt": "Este equipamento não pertence ao jogador ou Digimon correto.",
    "en": "This equipment does not belong to the required player or Digimon.",
    "es": "Este equipo no pertenece al jugador o Digimon correspondiente."
  },
  "Equipment does not belong to this Digimon": {
    "pt": "Este equipamento não pertence ao jogador ou Digimon correto.",
    "en": "This equipment does not belong to the required player or Digimon.",
    "es": "Este equipo no pertenece al jugador o Digimon correspondiente."
  },
  "All equipment must belong to the same player": {
    "pt": "Este equipamento não pertence ao jogador ou Digimon correto.",
    "en": "This equipment does not belong to the required player or Digimon.",
    "es": "Este equipo no pertenece al jugador o Digimon correspondiente."
  },
  "Equipment does not belong to this player and active Digimon": {
    "pt": "Este equipamento não pertence ao jogador ou Digimon correto.",
    "en": "This equipment does not belong to the required player or Digimon.",
    "es": "Este equipo no pertenece al jugador o Digimon correspondiente."
  },
  "Equipamentos bloqueados não podem ser vendidos": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser vendidos.",
    "en": "Equipped or locked equipment cannot be sold.",
    "es": "Los equipos equipados o bloqueados no se pueden vender."
  },
  "Equipamentos equipados não podem ser vendidos": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser vendidos.",
    "en": "Equipped or locked equipment cannot be sold.",
    "es": "Los equipos equipados o bloqueados no se pueden vender."
  },
  "Células de Energia devem ser compradas uma por vez.": {
    "pt": "Células de Energia devem ser compradas uma por vez.",
    "en": "Energy Cells must be purchased one at a time.",
    "es": "Las células de energía deben comprarse de una en una."
  },
  "Mission slot must be between 1 and 3": {
    "pt": "O slot de missão deve estar entre 1 e 3.",
    "en": "Mission slot must be between 1 and 3.",
    "es": "El espacio de misión debe estar entre 1 y 3."
  },
  "A mission instance must have between one and three Digimons": {
    "pt": "Um time precisa ter entre 1 e 3 Digimons.",
    "en": "A team must have between 1 and 3 Digimons.",
    "es": "Un equipo debe tener entre 1 y 3 Digimons."
  },
  "Um time precisa ter entre 1 e 3 Digimons": {
    "pt": "Um time precisa ter entre 1 e 3 Digimons.",
    "en": "A team must have between 1 and 3 Digimons.",
    "es": "Un equipo debe tener entre 1 y 3 Digimons."
  },
  "Resgate automático desativado.": {
    "pt": "Resgate automático desativado.",
    "en": "Automatic collection is disabled.",
    "es": "La recogida automática está desactivada."
  },
  "Um ou mais Digimons da missão não foram encontrados": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Um ou mais Digimons não estão disponíveis para formar um time": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Um ou mais Digimons do time não estão disponíveis": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Digimon do time não encontrado": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Um ou mais Digimons do time não estão disponíveis.": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Um ou mais membros do time estão indisponíveis.": {
    "pt": "Um ou mais Digimons não estão disponíveis.",
    "en": "One or more Digimons are unavailable.",
    "es": "Uno o más Digimons no están disponibles."
  },
  "Time não encontrado": {
    "pt": "Time não encontrado.",
    "en": "Team not found.",
    "es": "Equipo no encontrado."
  },
  "O time está vinculado a uma missão em andamento": {
    "pt": "Um membro do time está em missão. Finalize e resgate antes de continuar.",
    "en": "A team member is on a mission. Finish and claim it before continuing.",
    "es": "Un miembro está en misión. Finalízala y recógela antes de continuar."
  },
  "Um ou mais Digimons do time já estão em missão": {
    "pt": "Um membro do time está em missão. Finalize e resgate antes de continuar.",
    "en": "A team member is on a mission. Finish and claim it before continuing.",
    "es": "Un miembro está en misión. Finalízala y recógela antes de continuar."
  },
  "Um membro do time está em missão. Finalize e resgate a missão antes de entrar na torre.": {
    "pt": "Um membro do time está em missão. Finalize e resgate antes de continuar.",
    "en": "A team member is on a mission. Finish and claim it before continuing.",
    "es": "Un miembro está en misión. Finalízala y recógela antes de continuar."
  },
  "Um time não pode repetir Digimons": {
    "pt": "Um time não pode repetir Digimons.",
    "en": "A team cannot contain duplicate Digimons.",
    "es": "Un equipo no puede repetir Digimons."
  },
  "O capitão precisa pertencer ao time": {
    "pt": "O capitão precisa pertencer ao time.",
    "en": "The captain must belong to the team.",
    "es": "El capitán debe pertenecer al equipo."
  },
  "O nome do time é obrigatório": {
    "pt": "O nome do time é obrigatório.",
    "en": "Team name is required.",
    "es": "El nombre del equipo es obligatorio."
  },
  "Seleção de time indisponível": {
    "pt": "Seleção de time indisponível.",
    "en": "Team selection unavailable.",
    "es": "Selección de equipo no disponible."
  },
  "Mission locked: stage too low": {
    "pt": "Missão bloqueada: estágio insuficiente.",
    "en": "Mission locked: stage too low.",
    "es": "Misión bloqueada: etapa insuficiente."
  },
  "Mission locked: level too low": {
    "pt": "Missão bloqueada: nível insuficiente.",
    "en": "Mission locked: level too low.",
    "es": "Misión bloqueada: nivel insuficiente."
  },
  "O modo automático exige um time de missão": {
    "pt": "O modo automático exige um time de missão.",
    "en": "Automation requires a mission team.",
    "es": "La automatización requiere un equipo de misión."
  },
  "A auto-repetição exige um time de missão": {
    "pt": "O modo automático exige um time de missão.",
    "en": "Automation requires a mission team.",
    "es": "La automatización requiere un equipo de misión."
  },
  "Nível inválido": {
    "pt": "Nível inválido.",
    "en": "Invalid level.",
    "es": "Nivel no válido."
  },
  "Busca deve ter no máximo 100 caracteres": {
    "pt": "A busca deve ter no máximo 100 caracteres.",
    "en": "Search must be at most 100 characters.",
    "es": "La búsqueda debe tener como máximo 100 caracteres."
  },
  "Tipo de técnica inválido": {
    "pt": "Técnica inválida, não encontrada ou não aprendida.",
    "en": "Technique is invalid, missing or not learned.",
    "es": "La técnica no es válida, no se encontró o no está aprendida."
  },
  "Técnica não encontrada": {
    "pt": "Técnica inválida, não encontrada ou não aprendida.",
    "en": "Technique is invalid, missing or not learned.",
    "es": "La técnica no es válida, no se encontró o no está aprendida."
  },
  "Técnica não aprendida": {
    "pt": "Técnica inválida, não encontrada ou não aprendida.",
    "en": "Technique is invalid, missing or not learned.",
    "es": "La técnica no es válida, no se encontró o no está aprendida."
  },
  "Esta técnica foi alterada. Recarregue antes de salvar": {
    "pt": "A técnica foi atualizada. Recarregue antes de salvar.",
    "en": "The technique was updated. Reload before saving.",
    "es": "La técnica fue actualizada. Recarga antes de guardar."
  },
  "O nível foi atualizado. Recarregue as técnicas": {
    "pt": "A técnica foi atualizada. Recarregue antes de salvar.",
    "en": "The technique was updated. Reload before saving.",
    "es": "La técnica fue actualizada. Recarga antes de guardar."
  },
  "Informe o nome da técnica": {
    "pt": "Informe o nome da técnica.",
    "en": "Enter the technique name.",
    "es": "Introduce el nombre de la técnica."
  },
  "Selecione até quatro técnicas distintas por lado": {
    "pt": "Selecione até quatro técnicas distintas.",
    "en": "Select up to four different techniques.",
    "es": "Selecciona hasta cuatro técnicas distintas."
  },
  "Selecione até quatro técnicas distintas": {
    "pt": "Selecione até quatro técnicas distintas.",
    "en": "Select up to four different techniques.",
    "es": "Selecciona hasta cuatro técnicas distintas."
  },
  "Equipe apenas técnicas aprendidas por este Digimon": {
    "pt": "Equipe apenas técnicas aprendidas por este Digimon.",
    "en": "Equip only techniques learned by this Digimon.",
    "es": "Equipa solo técnicas aprendidas por este Digimon."
  },
  "Limite atual da técnica atingido": {
    "pt": "Limite atual da técnica atingido.",
    "en": "Current technique cap reached.",
    "es": "Límite actual de la técnica alcanzado."
  },
  "Só é possível resgatar recompensas do mês atual.": {
    "pt": "Só é possível resgatar recompensas do mês atual.",
    "en": "Only current-month rewards can be claimed.",
    "es": "Solo se pueden recoger recompensas del mes actual."
  },
  "Só é possível resgatar a conclusão do mês atual.": {
    "pt": "Só é possível resgatar recompensas do mês atual.",
    "en": "Only current-month rewards can be claimed.",
    "es": "Solo se pueden recoger recompensas del mes actual."
  },
  "A meta diária ainda não foi atingida.": {
    "pt": "A meta diária ainda não foi atingida.",
    "en": "The daily goal has not been reached.",
    "es": "Aún no se ha alcanzado la meta diaria."
  },
  "A recompensa deste dia já foi resgatada.": {
    "pt": "Esta recompensa já foi resgatada.",
    "en": "This reward was already claimed.",
    "es": "Esta recompensa ya se recogió."
  },
  "O baú de conclusão mensal já foi resgatado.": {
    "pt": "Esta recompensa já foi resgatada.",
    "en": "This reward was already claimed.",
    "es": "Esta recompensa ya se recogió."
  },
  "O calendário mensal ainda não foi concluído.": {
    "pt": "Conclua o calendário e resgate os dias antes de liberar o baú mensal.",
    "en": "Complete the calendar and claim every day to unlock the monthly chest.",
    "es": "Completa el calendario y recoge todos los días para desbloquear el cofre mensual."
  },
  "Resgate todas as recompensas diárias para liberar o baú mensal.": {
    "pt": "Conclua o calendário e resgate os dias antes de liberar o baú mensal.",
    "en": "Complete the calendar and claim every day to unlock the monthly chest.",
    "es": "Completa el calendario y recoge todos los días para desbloquear el cofre mensual."
  },
  "Invalid incubation state": {
    "pt": "A incubação ainda não está pronta para coleta.",
    "en": "The incubation is not ready for collection.",
    "es": "La incubación aún no está lista para recoger."
  },
  "Incubation not finished yet": {
    "pt": "A incubação ainda não está pronta para coleta.",
    "en": "The incubation is not ready for collection.",
    "es": "La incubación aún no está lista para recoger."
  },
  "Incubation not ready": {
    "pt": "A incubação ainda não está pronta para coleta.",
    "en": "The incubation is not ready for collection.",
    "es": "La incubación aún no está lista para recoger."
  },
  "Invalid incubator type": {
    "pt": "Digitama ou incubadora inválidos.",
    "en": "Invalid Digitama or incubator.",
    "es": "Digitama o incubadora no válidos."
  },
  "Invalid digitama": {
    "pt": "Digitama ou incubadora inválidos.",
    "en": "Invalid Digitama or incubator.",
    "es": "Digitama o incubadora no válidos."
  },
  "Incubation not found": {
    "pt": "Incubação não encontrada ou indisponível.",
    "en": "Incubation not found or unavailable.",
    "es": "Incubación no encontrada o no disponible."
  },
  "Incubation is not available": {
    "pt": "Incubação não encontrada ou indisponível.",
    "en": "Incubation not found or unavailable.",
    "es": "Incubación no encontrada o no disponible."
  },
  "Incubation already claimed": {
    "pt": "Esta incubação já foi coletada.",
    "en": "This incubation was already collected.",
    "es": "Esta incubación ya se recogió."
  },
  "Invalid incubation slot": {
    "pt": "Slot de incubação inválido, bloqueado ou ocupado.",
    "en": "Incubation slot is invalid, locked or occupied.",
    "es": "El espacio de incubación no es válido, está bloqueado u ocupado."
  },
  "Incubation slot is locked": {
    "pt": "Slot de incubação inválido, bloqueado ou ocupado.",
    "en": "Incubation slot is invalid, locked or occupied.",
    "es": "El espacio de incubación no es válido, está bloqueado u ocupado."
  },
  "Incubation slot is already occupied": {
    "pt": "Slot de incubação inválido, bloqueado ou ocupado.",
    "en": "Incubation slot is invalid, locked or occupied.",
    "es": "El espacio de incubación no es válido, está bloqueado u ocupado."
  },
  "Digitama not found": {
    "pt": "Digitama ou incubadora não encontrados no inventário.",
    "en": "Digitama or incubator not found in inventory.",
    "es": "Digitama o incubadora no encontrados en el inventario."
  },
  "Incubator not found": {
    "pt": "Digitama ou incubadora não encontrados no inventário.",
    "en": "Digitama or incubator not found in inventory.",
    "es": "Digitama o incubadora no encontrados en el inventario."
  },
  "Compra inválida": {
    "pt": "Compra inválida.",
    "en": "Invalid purchase.",
    "es": "Compra no válida."
  },
  "O estoque foi renovado. Atualize as ofertas.": {
    "pt": "O estoque foi renovado. Atualize as ofertas.",
    "en": "Stock refreshed. Reload the offers.",
    "es": "Se renovó el stock. Actualiza las ofertas."
  },
  "Oferta não encontrada nesta rotação": {
    "pt": "O estoque foi renovado. Atualize as ofertas.",
    "en": "Stock refreshed. Reload the offers.",
    "es": "Se renovó el stock. Actualiza las ofertas."
  },
  "Estoque individual insuficiente nesta rotação": {
    "pt": "Estoque individual insuficiente nesta rotação.",
    "en": "Insufficient individual stock this rotation.",
    "es": "Stock individual insuficiente en esta rotación."
  },
  "Item da oferta indisponível": {
    "pt": "Item da oferta indisponível.",
    "en": "Offer item unavailable.",
    "es": "Objeto de la oferta no disponible."
  },
  "No active digimon available in this digitama pool": {
    "pt": "Nenhum Digimon elegível disponível neste Digitama.",
    "en": "No eligible Digimon is available in this Digitama.",
    "es": "No hay Digimons aptos disponibles en este Digitama."
  },
  "Failed to roll digimon from digitama pool": {
    "pt": "Nenhum Digimon elegível disponível neste Digitama.",
    "en": "No eligible Digimon is available in this Digitama.",
    "es": "No hay Digimons aptos disponibles en este Digitama."
  },
  "Selected digitama is not available": {
    "pt": "Nenhum Digimon elegível disponível neste Digitama.",
    "en": "No eligible Digimon is available in this Digitama.",
    "es": "No hay Digimons aptos disponibles en este Digitama."
  },
  "Starter already selected": {
    "pt": "Seu primeiro parceiro já foi selecionado ou nasceu.",
    "en": "Your first partner was already selected or hatched.",
    "es": "Tu primer compañero ya fue seleccionado o nació."
  },
  "Digitama already selected": {
    "pt": "Seu primeiro parceiro já foi selecionado ou nasceu.",
    "en": "Your first partner was already selected or hatched.",
    "es": "Tu primer compañero ya fue seleccionado o nació."
  },
  "A starter Digimon has already been hatched": {
    "pt": "Seu primeiro parceiro já foi selecionado ou nasceu.",
    "en": "Your first partner was already selected or hatched.",
    "es": "Tu primer compañero ya fue seleccionado o nació."
  },
  "No digitama selected": {
    "pt": "Selecione um Digitama antes de continuar.",
    "en": "Select a Digitama before continuing.",
    "es": "Selecciona un Digitama antes de continuar."
  },
  "Failed create digimon from digitama": {
    "pt": "Não foi possível criar o Digimon deste Digitama.",
    "en": "Could not create the Digimon from this Digitama.",
    "es": "No se pudo crear al Digimon de este Digitama."
  },
  "Atributos inválidos": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Participantes inválidos": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Dificuldade inválida": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Encontro sem inimigos": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Código de sala inválido": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Formação/iniciativa inválida": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Andar inválido": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "Time inválido": {
    "pt": "Configuração de desafio inválida.",
    "en": "Invalid challenge configuration.",
    "es": "Configuración de desafío no válida."
  },
  "São necessários 2 ou 3 jogadores": {
    "pt": "São necessários 2 ou 3 jogadores e todos devem estar prontos.",
    "en": "2 or 3 players are required and everyone must be ready.",
    "es": "Se necesitan 2 o 3 jugadores y todos deben estar listos."
  },
  "São necessários 2–3 participantes e todos devem estar prontos": {
    "pt": "São necessários 2 ou 3 jogadores e todos devem estar prontos.",
    "en": "2 or 3 players are required and everyone must be ready.",
    "es": "Se necesitan 2 o 3 jugadores y todos deben estar listos."
  },
  "Sala não encontrada": {
    "pt": "Sala não encontrada.",
    "en": "Room not found.",
    "es": "Sala no encontrada."
  },
  "Esta sala foi encerrada ou expirou": {
    "pt": "A sala foi encerrada ou expirou. Crie uma nova expedição.",
    "en": "The room closed or expired. Create a new expedition.",
    "es": "La sala se cerró o caducó. Crea una nueva expedición."
  },
  "A sala expirou. Monte uma nova expedição": {
    "pt": "A sala foi encerrada ou expirou. Crie uma nova expedição.",
    "en": "The room closed or expired. Create a new expedition.",
    "es": "La sala se cerró o caducó. Crea una nueva expedición."
  },
  "Você não participa desta sala": {
    "pt": "Esta sala ou resultado é restrito aos participantes.",
    "en": "This room or result is restricted to participants.",
    "es": "Esta sala o resultado está restringido a participantes."
  },
  "Sala privada ou resultado restrito aos participantes": {
    "pt": "Esta sala ou resultado é restrito aos participantes.",
    "en": "This room or result is restricted to participants.",
    "es": "Esta sala o resultado está restringido a participantes."
  },
  "Você já participa de uma sala aberta": {
    "pt": "Você já participa de uma sala aberta.",
    "en": "You already participate in an open room.",
    "es": "Ya participas en una sala abierta."
  },
  "Parceiro indisponível ou de outro jogador": {
    "pt": "Parceiro indisponível, em missão ou pertencente a outro jogador.",
    "en": "Partner is unavailable, on a mission or belongs to another player.",
    "es": "El compañero no está disponible, está en misión o pertenece a otro jugador."
  },
  "O parceiro está em missão. Resgate o resultado antes de participar": {
    "pt": "Parceiro indisponível, em missão ou pertencente a outro jogador.",
    "en": "Partner is unavailable, on a mission or belongs to another player.",
    "es": "El compañero no está disponible, está en misión o pertenece a otro jugador."
  },
  "Limite diário de 3 tentativas atingido": {
    "pt": "Limite diário de 3 tentativas atingido por um participante.",
    "en": "A participant reached the daily limit of 3 attempts.",
    "es": "Un participante alcanzó el límite diario de 3 intentos."
  },
  "Um participante atingiu o limite diário de 3 tentativas": {
    "pt": "Limite diário de 3 tentativas atingido por um participante.",
    "en": "A participant reached the daily limit of 3 attempts.",
    "es": "Un participante alcanzó el límite diario de 3 intentos."
  },
  "Sala lotada": {
    "pt": "Sala lotada.",
    "en": "Room full.",
    "es": "Sala llena."
  },
  "Apenas o líder pode iniciar": {
    "pt": "Apenas o líder pode iniciar.",
    "en": "Only the leader can start.",
    "es": "Solo el líder puede iniciar."
  },
  "A formação mudou. Atualize a sala antes de iniciar": {
    "pt": "A formação mudou. Atualize antes de continuar.",
    "en": "Formation changed. Refresh before continuing.",
    "es": "La formación cambió. Actualiza antes de continuar."
  },
  "A formação mudou. Abra a recarga do time novamente.": {
    "pt": "A formação mudou. Atualize antes de continuar.",
    "en": "Formation changed. Refresh before continuing.",
    "es": "La formación cambió. Actualiza antes de continuar."
  },
  "Acompanhar linhas evolutivas exige VIP ativo.": {
    "pt": "Acompanhar linhas evolutivas exige VIP ativo.",
    "en": "Tracking evolution lines requires active VIP.",
    "es": "Seguir líneas evolutivas requiere VIP activo."
  },
  "Collection entry not found": {
    "pt": "Registro de coleção não encontrado.",
    "en": "Collection entry not found.",
    "es": "Registro de colección no encontrado."
  },
  "Tamanho da página deve estar entre 1 e 50": {
    "pt": "Use página maior ou igual a zero e tamanho entre 1 e 50.",
    "en": "Use page 0 or above and a size between 1 and 50.",
    "es": "Usa página 0 o superior y un tamaño entre 1 y 50."
  },
  "Página inválida. Use página >= 0 e tamanho entre 1 e 50.": {
    "pt": "Use página maior ou igual a zero e tamanho entre 1 e 50.",
    "en": "Use page 0 or above and a size between 1 and 50.",
    "es": "Usa página 0 o superior y un tamaño entre 1 y 50."
  },
  "Tipo, período ou cursor inválido": {
    "pt": "Período, tipo ou cursor inválido. Confira as datas informadas.",
    "en": "Invalid period, type or cursor. Check the supplied dates.",
    "es": "Período, tipo o cursor no válido. Revisa las fechas indicadas."
  },
  "Período fora do intervalo permitido": {
    "pt": "Período, tipo ou cursor inválido. Confira as datas informadas.",
    "en": "Invalid period, type or cursor. Check the supplied dates.",
    "es": "Período, tipo o cursor no válido. Revisa las fechas indicadas."
  },
  "A data inicial deve ser anterior ou igual à final": {
    "pt": "Período, tipo ou cursor inválido. Confira as datas informadas.",
    "en": "Invalid period, type or cursor. Check the supplied dates.",
    "es": "Período, tipo o cursor no válido. Revisa las fechas indicadas."
  },
  "Modalidade inválida. Use overall ou weekly.": {
    "pt": "Modalidade inválida. Use geral ou semanal.",
    "en": "Invalid mode. Use overall or weekly.",
    "es": "Modalidad no válida. Usa general o semanal."
  },
  "A busca deve ter no máximo 50 caracteres.": {
    "pt": "A busca deve ter no máximo 50 caracteres.",
    "en": "Search must be at most 50 characters.",
    "es": "La búsqueda debe tener como máximo 50 caracteres."
  },
  "Perfil público indisponível ou aguardando atualização da classificação.": {
    "pt": "Perfil público indisponível ou aguardando atualização.",
    "en": "Public profile unavailable or awaiting an update.",
    "es": "Perfil público no disponible o esperando actualización."
  },
  "Item type is required": {
    "pt": "O tipo de item é obrigatório.",
    "en": "Item type is required.",
    "es": "El tipo de objeto es obligatorio."
  },
  "Digitamas e incubadoras devem ser usados pela tela de incubação": {
    "pt": "Use Digitamas e incubadoras pela tela de Incubação.",
    "en": "Use Digitamas and incubators from the Incubation screen.",
    "es": "Usa Digitamas e incubadoras desde Incubación."
  },
  "O Cristal de Preservação deve ser usado na tela de Renascimento": {
    "pt": "Use o Cristal de Preservação na tela de Renascimento.",
    "en": "Use the Preservation Crystal on the Rebirth screen.",
    "es": "Usa el cristal de preservación en Renacimiento."
  },
  "Este Digimon já está no nível máximo para a quantidade solicitada": {
    "pt": "O Digimon atingiu o nível máximo para esta quantidade.",
    "en": "The Digimon reached maximum level for this quantity.",
    "es": "El Digimon alcanzó el nivel máximo para esta cantidad."
  },
  "Utilize um Passe VIP por vez.": {
    "pt": "Use um Passe VIP por vez.",
    "en": "Use one VIP Pass at a time.",
    "es": "Usa un pase VIP a la vez."
  },
  "Selecione um item de recuperação de energia.": {
    "pt": "Selecione um item de recuperação de energia.",
    "en": "Select an energy recovery item.",
    "es": "Selecciona un objeto de recuperación de energía."
  },
  "Todos os slots de incubação já estão desbloqueados": {
    "pt": "Todos os slots deste tipo já estão desbloqueados.",
    "en": "All slots of this type are already unlocked.",
    "es": "Todos los espacios de este tipo ya están desbloqueados."
  },
  "Todos os slots de missão já estão desbloqueados": {
    "pt": "Todos os slots deste tipo já estão desbloqueados.",
    "en": "All slots of this type are already unlocked.",
    "es": "Todos los espacios de este tipo ya están desbloqueados."
  },
  "Todos os slots de times já estão desbloqueados": {
    "pt": "Todos os slots deste tipo já estão desbloqueados.",
    "en": "All slots of this type are already unlocked.",
    "es": "Todos los espacios de este tipo ya están desbloqueados."
  },
  "Material not found in inventory": {
    "pt": "Material necessário não encontrado no inventário.",
    "en": "Required material not found in inventory.",
    "es": "Material requerido no encontrado en el inventario."
  },
  "No Refinement Stones in inventory": {
    "pt": "Material necessário não encontrado no inventário.",
    "en": "Required material not found in inventory.",
    "es": "Material requerido no encontrado en el inventario."
  },
  "Data Core not found in inventory": {
    "pt": "Material necessário não encontrado no inventário.",
    "en": "Required material not found in inventory.",
    "es": "Material requerido no encontrado en el inventario."
  },
  "Bits cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Bits amount cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Digital Data cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Digital Data amount cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Rebirth count cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Code Infinite amount cannot be negative": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "O investimento de Códigos Infinitos não pode ser negativo": {
    "pt": "O valor informado não pode ser negativo.",
    "en": "The supplied amount cannot be negative.",
    "es": "El valor indicado no puede ser negativo."
  },
  "Idioma inválido": {
    "pt": "Idioma inválido.",
    "en": "Invalid language.",
    "es": "Idioma no válido."
  },
  "New email must be different from current email": {
    "pt": "O novo e-mail deve ser diferente do atual.",
    "en": "New email must differ from the current one.",
    "es": "El nuevo correo debe ser distinto del actual."
  },
  "A senha deve ter entre 8 e 60 caracteres.": {
    "pt": "A senha deve ter entre 8 e 60 caracteres.",
    "en": "Password must be 8 to 60 characters long.",
    "es": "La contraseña debe tener entre 8 y 60 caracteres."
  },
  "A automação é exclusiva para jogadores com VIP ativo.": {
    "pt": "Esta ação exige VIP ativo.",
    "en": "This action requires active VIP.",
    "es": "Esta acción requiere VIP activo."
  },
  "O resgate da Carga de Energia Total exige VIP ativo.": {
    "pt": "Esta ação exige VIP ativo.",
    "en": "This action requires active VIP.",
    "es": "Esta acción requiere VIP activo."
  },
  "New password must be different from current password": {
    "pt": "A nova senha deve ser diferente da atual.",
    "en": "New password must differ from the current one.",
    "es": "La nueva contraseña debe ser distinta de la actual."
  },
  "O novo username deve ser diferente do atual.": {
    "pt": "O novo nome de usuário deve ser diferente do atual.",
    "en": "New username must differ from the current one.",
    "es": "El nuevo nombre de usuario debe ser distinto del actual."
  },
  "Este username já está em uso.": {
    "pt": "Este nome de usuário já está em uso.",
    "en": "This username is already taken.",
    "es": "Este nombre de usuario ya está en uso."
  },
  "Alpha invite already used": {
    "pt": "Convite Alpha obrigatório, inválido, expirado ou já usado.",
    "en": "An Alpha invite is required, invalid, expired or already used.",
    "es": "La invitación alfa es obligatoria, no válida, caducada o ya usada."
  },
  "Código de convite da Alpha é obrigatório.": {
    "pt": "Convite Alpha obrigatório, inválido, expirado ou já usado.",
    "en": "An Alpha invite is required, invalid, expired or already used.",
    "es": "La invitación alfa es obligatoria, no válida, caducada o ya usada."
  },
  "Código de convite inválido, expirado ou já utilizado.": {
    "pt": "Convite Alpha obrigatório, inválido, expirado ou já usado.",
    "en": "An Alpha invite is required, invalid, expired or already used.",
    "es": "La invitación alfa es obligatoria, no válida, caducada o ya usada."
  },
  "Convite Alpha não encontrado.": {
    "pt": "Convite Alpha obrigatório, inválido, expirado ou já usado.",
    "en": "An Alpha invite is required, invalid, expired or already used.",
    "es": "La invitación alfa es obligatoria, no válida, caducada o ya usada."
  },
  "O e-mail informado não corresponde ao tester associado a este convite.": {
    "pt": "O e-mail não corresponde ao tester deste convite.",
    "en": "Email does not match the tester linked to this invite.",
    "es": "El correo no coincide con el tester vinculado a esta invitación."
  },
  "A torre foi atualizada. Atualize a página antes de desafiar novamente.": {
    "pt": "A torre foi atualizada. Atualize a página.",
    "en": "The tower was updated. Refresh the page.",
    "es": "La torre se actualizó. Actualiza la página."
  },
  "Aguarde os 30 segundos entre combates.": {
    "pt": "Aguarde 30 segundos entre combates.",
    "en": "Wait 30 seconds between battles.",
    "es": "Espera 30 segundos entre combates."
  },
  "Limite técnico de representação da torre atingido.": {
    "pt": "Limite técnico da torre atingido.",
    "en": "Technical tower limit reached.",
    "es": "Se alcanzó el límite técnico de la torre."
  },
  "Equipment is already at the maximum tier or has an invalid tier": {
    "pt": "O tier deste equipamento é inválido ou atingiu o limite para esta ação.",
    "en": "Equipment tier is invalid or reached this action’s limit.",
    "es": "El nivel del equipo no es válido o alcanzó el límite de esta acción."
  },
  "Invalid enhancement target tier": {
    "pt": "O tier deste equipamento é inválido ou atingiu o limite para esta ação.",
    "en": "Equipment tier is invalid or reached this action’s limit.",
    "es": "El nivel del equipo no es válido o alcanzó el límite de esta acción."
  },
  "This equipment tier cannot be dismantled": {
    "pt": "O tier deste equipamento é inválido ou atingiu o limite para esta ação.",
    "en": "Equipment tier is invalid or reached this action’s limit.",
    "es": "El nivel del equipo no es válido o alcanzó el límite de esta acción."
  },
  "Equipment is already equipped on a Digimon": {
    "pt": "Este equipamento já está equipado em um Digimon.",
    "en": "This equipment is already equipped on a Digimon.",
    "es": "Este equipo ya está equipado en un Digimon."
  },
  "Equipment is already equipped by another Digimon": {
    "pt": "Este equipamento já está equipado em um Digimon.",
    "en": "This equipment is already equipped on a Digimon.",
    "es": "Este equipo ya está equipado en un Digimon."
  },
  "Enhancement requires distinct equipment copies": {
    "pt": "O aprimoramento exige cópias exatas e distintas do mesmo equipamento.",
    "en": "Enhancement requires distinct exact copies of the same equipment.",
    "es": "La mejora requiere copias exactas y distintas del mismo equipo."
  },
  "Enhancement requires exact copies of the same equipment": {
    "pt": "O aprimoramento exige cópias exatas e distintas do mesmo equipamento.",
    "en": "Enhancement requires distinct exact copies of the same equipment.",
    "es": "La mejora requiere copias exactas y distintas del mismo equipo."
  },
  "Next-tier equipment template not found": {
    "pt": "Modelo do próximo tier não encontrado.",
    "en": "Next-tier equipment template not found.",
    "es": "No se encontró el modelo del siguiente nivel."
  },
  "Equipped equipment cannot be used as enhancement material": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser consumidos nesta ação.",
    "en": "Equipped or locked equipment cannot be consumed by this action.",
    "es": "Los equipos equipados o bloqueados no se pueden consumir en esta acción."
  },
  "Locked equipment cannot be used as enhancement material": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser consumidos nesta ação.",
    "en": "Equipped or locked equipment cannot be consumed by this action.",
    "es": "Los equipos equipados o bloqueados no se pueden consumir en esta acción."
  },
  "Equipped equipment cannot be dismantled": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser consumidos nesta ação.",
    "en": "Equipped or locked equipment cannot be consumed by this action.",
    "es": "Los equipos equipados o bloqueados no se pueden consumir en esta acción."
  },
  "Locked equipment cannot be dismantled": {
    "pt": "Equipamentos equipados ou bloqueados não podem ser consumidos nesta ação.",
    "en": "Equipped or locked equipment cannot be consumed by this action.",
    "es": "Los equipos equipados o bloqueados no se pueden consumir en esta acción."
  },
  "Desequipe o equipamento antes de ascendê-lo": {
    "pt": "Desequipe o equipamento antes de ascender.",
    "en": "Unequip the equipment before ascending it.",
    "es": "Desequipa el equipo antes de ascenderlo."
  },
  "Select at least one equipment": {
    "pt": "Selecione pelo menos um equipamento sem repetir identificadores.",
    "en": "Select at least one equipment piece without duplicate identifiers.",
    "es": "Selecciona al menos un equipo sin repetir identificadores."
  },
  "Equipment IDs must be distinct": {
    "pt": "Selecione pelo menos um equipamento sem repetir identificadores.",
    "en": "Select at least one equipment piece without duplicate identifiers.",
    "es": "Selecciona al menos un equipo sin repetir identificadores."
  },
  "Equipment is not equipped": {
    "pt": "O equipamento não está equipado.",
    "en": "The equipment is not equipped.",
    "es": "El equipo no está equipado."
  },
  "Only stored Digimons can be locked": {
    "pt": "Apenas Digimons armazenados ou recém-chocados podem realizar esta ação.",
    "en": "Only stored or newly hatched Digimons can perform this action.",
    "es": "Solo los Digimons almacenados o recién nacidos pueden realizar esta acción."
  },
  "Only stored Digimons can be sacrificed": {
    "pt": "Apenas Digimons armazenados ou recém-chocados podem realizar esta ação.",
    "en": "Only stored or newly hatched Digimons can perform this action.",
    "es": "Solo los Digimons almacenados o recién nacidos pueden realizar esta acción."
  },
  "Only stored or newly hatched Digimons can be sacrificed": {
    "pt": "Apenas Digimons armazenados ou recém-chocados podem realizar esta ação.",
    "en": "Only stored or newly hatched Digimons can perform this action.",
    "es": "Solo los Digimons almacenados o recién nacidos pueden realizar esta acción."
  },
  "Remova os Digimons dos times antes de sacrificá-los.": {
    "pt": "Remova os Digimons dos times antes de sacrificá-los.",
    "en": "Remove Digimons from teams before sacrificing them.",
    "es": "Retira a los Digimons de sus equipos antes de sacrificarlos."
  },
  "Remova o Digimon do time antes de sacrificá-lo.": {
    "pt": "Remova os Digimons dos times antes de sacrificá-los.",
    "en": "Remove Digimons from teams before sacrificing them.",
    "es": "Retira a los Digimons de sus equipos antes de sacrificarlos."
  },
  "Selecione pelo menos um Digimon": {
    "pt": "Selecione ao menos um Digimon sem repetir o mesmo parceiro.",
    "en": "Select at least one Digimon without duplicate partners.",
    "es": "Selecciona al menos un Digimon sin repetir compañeros."
  },
  "Não é possível selecionar o mesmo Digimon mais de uma vez": {
    "pt": "Selecione ao menos um Digimon sem repetir o mesmo parceiro.",
    "en": "Select at least one Digimon without duplicate partners.",
    "es": "Selecciona al menos un Digimon sin repetir compañeros."
  },
  "É possível sacrificar no máximo 500 Digimons por operação": {
    "pt": "O máximo é 500 Digimons por sacrifício em lote.",
    "en": "Maximum 500 Digimons per batch sacrifice.",
    "es": "El máximo es de 500 Digimons por sacrificio masivo."
  },
  "Locked Digimons cannot be sacrificed": {
    "pt": "Digimons bloqueados não podem ser sacrificados.",
    "en": "Locked Digimons cannot be sacrificed.",
    "es": "Los Digimons bloqueados no se pueden sacrificar."
  },
  "The active Digimon cannot be sacrificed": {
    "pt": "O Digimon ativo não pode ser sacrificado.",
    "en": "The active Digimon cannot be sacrificed.",
    "es": "El Digimon activo no se puede sacrificar."
  },
  "Digimon cannot be sacrificed while in a running mission": {
    "pt": "Finalize e resgate a missão antes de sacrificar este Digimon.",
    "en": "Finish and claim the mission before sacrificing this Digimon.",
    "es": "Finaliza y recoge la misión antes de sacrificar a este Digimon."
  },
  "Only active or newly hatched Digimons can be stored": {
    "pt": "Troque o parceiro ativo antes de guardar este Digimon.",
    "en": "Change your active partner before storing this Digimon.",
    "es": "Cambia de compañero activo antes de guardar a este Digimon."
  },
  "Nao e possivel guardar o Digimon ativo. Troque de Digimon primeiro.": {
    "pt": "Troque o parceiro ativo antes de guardar este Digimon.",
    "en": "Change your active partner before storing this Digimon.",
    "es": "Cambia de compañero activo antes de guardar a este Digimon."
  },
  "Proposta do Dado de Raridade não encontrada.": {
    "pt": "Proposta do Dado de Raridade não encontrada.",
    "en": "Rarity Die proposal not found.",
    "es": "No se encontró la propuesta del dado de rareza."
  },
  "Você não possui Bits suficientes para manter a raridade anterior.": {
    "pt": "Bits insuficientes para manter a raridade anterior.",
    "en": "Not enough Bits to keep the previous rarity.",
    "es": "Bits insuficientes para mantener la rareza anterior."
  },
  "Only active Digimons can perform Rebirth": {
    "pt": "Apenas o Digimon ativo pode renascer.",
    "en": "Only the active Digimon can be reborn.",
    "es": "Solo el Digimon activo puede renacer."
  },
  "Remova todos os equipamentos equipados antes de realizar o Rebirth": {
    "pt": "Remova os equipamentos antes de renascer.",
    "en": "Remove equipment before rebirth.",
    "es": "Retira los equipos antes de renacer."
  },
  "Digimon must be level 100 to perform Rebirth": {
    "pt": "O Digimon precisa estar no nível 100 para renascer.",
    "en": "The Digimon must be level 100 for rebirth.",
    "es": "El Digimon debe tener nivel 100 para renacer."
  },
  "Digimon must be Champion or higher to perform Rebirth": {
    "pt": "O Digimon precisa estar em Champion ou superior para renascer.",
    "en": "The Digimon must be Champion or above for rebirth.",
    "es": "El Digimon debe ser Champion o superior para renacer."
  },
  "Digimon cannot perform Rebirth while in a running mission": {
    "pt": "Finalize as missões e resgate as recompensas antes de renascer.",
    "en": "Finish missions and claim rewards before rebirth.",
    "es": "Finaliza las misiones y recoge las recompensas antes de renacer."
  },
  "Resgate as recompensas das missões concluídas antes de realizar o Rebirth": {
    "pt": "Finalize as missões e resgate as recompensas antes de renascer.",
    "en": "Finish missions and claim rewards before rebirth.",
    "es": "Finaliza las misiones y recoge las recompensas antes de renacer."
  },
  "O investimento máximo é de 100 Códigos Infinitos por atributo": {
    "pt": "O máximo é 100 Códigos Infinitos por atributo.",
    "en": "Maximum 100 Infinite Codes per stat.",
    "es": "El máximo es de 100 códigos infinitos por atributo."
  },
  "Attempts must be greater than zero": {
    "pt": "O número de tentativas deve ser maior que zero.",
    "en": "Attempts must be greater than zero.",
    "es": "Los intentos deben ser mayores que cero."
  },
  "Digimon is not in storage": {
    "pt": "Use um Digimon armazenado ou recém-chocado para ativar.",
    "en": "Activate a stored or newly hatched Digimon.",
    "es": "Activa un Digimon almacenado o recién nacido."
  },
  "Only stored or newly hatched Digimons can become active": {
    "pt": "Use um Digimon armazenado ou recém-chocado para ativar.",
    "en": "Activate a stored or newly hatched Digimon.",
    "es": "Activa un Digimon almacenado o recién nacido."
  },
  "Digimon does not belong to the specified evolution line": {
    "pt": "O Digimon não pertence à linha evolutiva selecionada.",
    "en": "The Digimon does not belong to the selected evolution line.",
    "es": "El Digimon no pertenece a la línea evolutiva seleccionada."
  },
  "Digimon cannot evolve further in this line": {
    "pt": "O Digimon não pode evoluir mais nesta linha.",
    "en": "The Digimon cannot evolve further in this line.",
    "es": "El Digimon no puede evolucionar más en esta línea."
  }
};

GAME_CONTENT_ROWS.push(...[
  [
    "Compra realizada na Casa de Leilões",
    "Auction House Purchase",
    "Compra en la casa de subastas",
    "Compra realizada na Casa de Leilões"
  ],
  [
    "Venda concluída na Casa de Leilões",
    "Auction House Sale",
    "Venta en la casa de subastas",
    "Venda concluída na Casa de Leilões"
  ],
  [
    "Devolução pendente na Casa de Leilões",
    "Auction House Return Pending",
    "Devolución pendiente en la casa de subastas",
    "Devolução pendente na Casa de Leilões"
  ],
  [
    "Anúncio expirado na Casa de Leilões",
    "Auction House Listing Expired",
    "Anuncio caducado en la casa de subastas",
    "Anúncio expirado na Casa de Leilões"
  ],
  [
    "Anúncio cancelado na Casa de Leilões",
    "Auction House Listing Canceled",
    "Anuncio cancelado en la casa de subastas",
    "Anúncio cancelado na Casa de Leilões"
  ],
  [
    "A compra foi concluída com sucesso!",
    "Purchase completed successfully!",
    "¡Compra completada correctamente!",
    "A compra foi concluída com sucesso!"
  ],
  [
    "A venda foi concluída com sucesso!",
    "Sale completed successfully!",
    "¡Venta completada correctamente!",
    "A venda foi concluída com sucesso!"
  ],
  [
    "O item já foi entregue ao seu inventário.",
    "The item has already been delivered to your inventory.",
    "El objeto ya se entregó a tu inventario.",
    "O item já foi entregue ao seu inventário."
  ],
  [
    "O inventário não possui espaço suficiente para receber a devolução.",
    "Your inventory has insufficient space for the return.",
    "Tu inventario no tiene espacio para recibir la devolución.",
    "O inventário não possui espaço suficiente para receber a devolução."
  ],
  [
    "O Digimon de origem não está disponível no momento.",
    "The source Digimon is currently unavailable.",
    "El Digimon de origen no está disponible por ahora.",
    "O Digimon de origem não está disponível no momento."
  ]
]);

GAME_CONTENT_ROWS.push(
["Ruínas da Savana — Normal", "Savanna Ruins — Normal", "Ruinas de la Sabana — Normal", "Ruínas da Savana — Normal"],
["Ruínas da Savana — Avançada", "Savanna Ruins — Advanced", "Ruinas de la Sabana — Avanzada", "Ruínas da Savana — Avançada"],
["Patrulha da entrada", "Entrance patrol", "Patrulla de entrada", "Patrulha da entrada"],
["Máquinas nas ruínas", "Machines in the ruins", "Máquinas en las ruinas", "Máquinas nas ruínas"],
["Guardião da expedição", "Expedition guardian", "Guardián de la expedición", "Guardião da expedição"],
["Patrulha blindada", "Armored patrol", "Patrulla blindada", "Patrulha blindada"],
["Defensores das ruínas", "Defenders of the ruins", "Defensores de las ruinas", "Defensores das ruínas"]);

GAME_CONTENT_ROWS.push(...[["Pack da Loja VIP recebido", "VIP Store pack received", "Pack de la Tienda VIP recibido", "Pack da Loja VIP recebido"], ["Cancelado pelo jogador", "Cancelled by the player", "Cancelado por el jugador", "Cancelado pelo jogador"], ["Este pack ainda não aceita pedidos", "This pack is not accepting orders yet", "Este pack aún no acepta pedidos", "Este pack ainda não aceita pedidos"], ["Pack indisponível", "Pack unavailable", "Pack no disponible", "Pack indisponível"], ["Identificador já utilizado em outro pedido", "Request ID already used for another order", "Identificador ya utilizado en otro pedido", "Identificador já utilizado em outro pedido"], ["O preço mudou. Atualize a loja antes de criar o pedido", "The price changed. Refresh the store before creating the order", "El precio ha cambiado. Actualiza la tienda antes de crear el pedido", "O preço mudou. Atualize a loja antes de criar o pedido"], ["Você já possui um pedido aberto para este pack. Consulte Meus pedidos", "You already have an open order for this pack. Check My orders", "Ya tienes un pedido abierto para este pack. Consulta Mis pedidos", "Você já possui um pedido aberto para este pack. Consulte Meus pedidos"], ["Você já possui cinco pedidos abertos", "You already have five open orders", "Ya tienes cinco pedidos abiertos", "Você já possui cinco pedidos abertos"], ["Limite de compra deste pack atingido", "Purchase limit reached for this pack", "Se alcanzó el límite de compra de este pack", "Limite de compra deste pack atingido"], ["Pedido não encontrado", "Order not found", "Pedido no encontrado", "Pedido não encontrado"], ["Pedido cancelado", "Order cancelled", "Pedido cancelado", "Pedido cancelado"], ["Pedidos em análise só podem ser cancelados pelo suporte", "Only support can cancel orders under review", "Solo soporte puede cancelar pedidos en revisión", "Pedidos em análise só podem ser cancelados pelo suporte"], ["Página inválida", "Invalid page", "Página no válida", "Página inválida"]]);

GAME_CONTENT_ROWS.push(...[["Disco de Técnica", "Technique Disc", "Disco de Técnica", "Disco de Técnica"], ["Aumenta em 1 o nível treinado de uma técnica aprendida, sem gastar Bits. Respeita o limite atual. Use na tela de Técnicas.", "Raises the trained level of a learned technique by 1, without spending Bits. Respects the current cap. Use on the Techniques screen.", "Aumenta en 1 el nivel entrenado de una técnica aprendida, sin gastar Bits. Respeta el límite actual. Úsalo en la pantalla de Técnicas.", "Aumenta em 1 o nível treinado de uma técnica aprendida, sem gastar Bits. Respeita o limite atual. Use na tela de Técnicas."], ["Você não possui um Disco de Técnica disponível", "You do not have a Technique Disc available", "No tienes un Disco de Técnica disponible", "Você não possui um Disco de Técnica disponível"], ["Use o Disco de Técnica na tela de Técnicas e escolha o Digimon e a técnica.", "Use the Technique Disc on the Techniques screen and choose the Digimon and technique.", "Usa el Disco de Técnica en la pantalla de Técnicas y elige el Digimon y la técnica.", "Use o Disco de Técnica na tela de Técnicas e escolha o Digimon e a técnica."]]);
GAME_CONTENT_CODES.add("SKILL_TRAINING_DISC");
