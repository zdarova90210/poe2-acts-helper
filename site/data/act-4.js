export const actFour = {
  number: 4,
  roman: 'IV',
  region: 'Каруи',
  name: 'Острова Каруи',
  sources: [
    ['Карты и ориентиры — Odealo', 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-4-walkthrough'],
    ['Порядок зон и награды — PoE2 Forge, 0.5.5h', 'https://www.poe2forge.com/guides/path-of-exile-2-act-4-walkthrough/'],
    ['Чек-лист 0.5 — акт IV', 'https://vtomes.com/poe2/guides/leveling-guide/#:~:text=Act%204%20checklist'],
    ['Зоны и квесты — PoE2DB', 'https://poe2db.tw/us/Act_4'],
  ],
  notes: 'Порядок островов гибкий. Цели The Search и остров с [[Matiki]] проверяй по карте и журналу. В ранних островных зонах уровень может масштабироваться. Ориентир к концу акта — 48–52 уровень персонажа.',
  steps: [
    {
      id: 'kingsmarch', name: 'Kingsmarch', kind: 'town', tip: 'damage', navigation: 'kingsmarch',
      task: 'Поговори с [[Doryani]] и [[Alva]]. Перед отплытием загляни к [[Tujen]] за Dark Mists.',
      objectives: [{ kind: 'item', name: 'Boat Charter', note: 'Возьми у [[Rog]] и отдай [[Makoru]].' }],
      detail: 'Удобно начать с Kedge Bay ради ранних [[reward:пассивных очков]]. На карте проверяй, где лежат части оружия и на каком острове [[Matiki]].',
    },
    {
      id: 'kedge-bay', name: 'Kedge Bay', group: 'Острова', kind: 'reward', areaLevelRange: [46, 51], navigation: 'kedge-bay',
      task: 'По берегу дойди до Journey’s End.',
      objectives: [{ kind: 'item', name: 'Torn Map Piece', optional: true, note: 'Забери из Dead Man’s Chest для Plunder’s Point.' }],
    },
    {
      id: 'journeys-end', name: 'Journey’s End', group: 'Острова', kind: 'reward', areaLevelRange: [47, 52], navigation: 'journeys-end',
      objectives: [
        { kind: 'boss', name: 'Captain Hartlin', item: 'Verisium Ingots', note: 'Обменяй слитки у [[Dannig]] на Verisium Spikes.' },
        { kind: 'boss', name: 'Omniphobia, Fear Manifest', reward: 'tujen-passives', note: 'Вернись к тотемам [[Freya]] с шипами. После боя забери у [[Tujen]] Mist-shrouded Tome и используй его.' },
      ],
    },
    {
      id: 'isle-of-kin', name: 'Isle of Kin', group: 'Острова', kind: 'conditional', areaLevelRange: [46, 51], navigation: 'isle-of-kin',
      task: 'Если журнал ведёт за частью оружия или [[Matiki]], через карьер найди вход в Volcanic Warrens.',
      objectives: [{ kind: 'item', name: 'Torn Map Piece', optional: true, note: 'Осмотри Flayed Sailor на берегу.' }],
    },
    {
      id: 'volcanic-warrens', name: 'Volcanic Warrens', group: 'Острова', kind: 'conditional', areaLevelRange: [47, 52], navigation: 'volcanic-warrens',
      objectives: [{ kind: 'boss', name: 'Krutog, Lord of Kin', note: 'Вступай в бой, если журнал ведёт сюда за частью оружия или [[Matiki]].' }],
      detail: 'После боя проверь цель в журнале. Если здесь [[Matiki]], освободи его и поговори с ним.',
    },
    {
      id: 'whakapanu', name: 'Whakapanu Island', group: 'Острова', kind: 'conditional', areaLevelRange: [46, 51], navigation: 'whakapanu',
      objectives: [{ kind: 'boss', name: 'Great White One', item: 'Shark Fin', note: 'Бой в Shark Pit. Плавник нужен для постоянного бонуса у [[Kaimana]].' }],
      detail: 'Найди Singing Caverns, если цель острова ведёт туда.',
    },
    {
      id: 'singing-caverns', name: 'Singing Caverns', group: 'Острова', kind: 'conditional', areaLevelRange: [47, 52], navigation: 'singing-caverns',
      objectives: [{ kind: 'boss', name: 'Diamora, Song of Death', note: 'Вступай в бой, если здесь отмечены часть оружия или [[Matiki]].' }],
      detail: 'Выполни цель острова после победы и возвращайся на корабль.',
    },
    {
      id: 'abandoned-prison', name: 'Abandoned Prison', group: 'Острова', kind: 'conditional', areaLevelRange: [46, 51], navigation: 'abandoned-prison',
      objectives: [
        { kind: 'item', name: 'Chapel Key', note: 'Открывает часовню.' },
        { kind: 'boss', name: 'Forael, the Soulkeeper' },
        { kind: 'interaction', reward: 'goddess-flasks', note: 'Выбери благословение после боя.' },
      ],
      detail: 'Если журнал ведёт к The Prisoner, продолжай в Solitary Confinement.',
    },
    {
      id: 'solitary-confinement', name: 'Solitary Confinement', group: 'Острова', kind: 'conditional', areaLevelRange: [47, 52], navigation: 'solitary-confinement',
      task: 'Вступай в бой, если журнал ведёт к этой цели.',
      objectives: [{ kind: 'boss', name: 'The Prisoner', note: 'Используй баллисту у края арены, когда он начнёт восстанавливать здоровье.' }],
    },
    {
      id: 'shrike-island', name: 'Shrike Island', group: 'Острова', kind: 'conditional', areaLevelRange: [46, 51], navigation: 'shrike-island',
      objectives: [
        { kind: 'boss', name: 'Scourge of the Skies', note: 'Вступай в бой, если журнал ведёт сюда за частью оружия или [[Matiki]].' },
        { kind: 'item', name: 'Torn Map Piece', optional: true, note: 'Забери у Impaled Karui рядом с Corpse Nest.' },
      ],
    },
    {
      id: 'eye-hinekora', name: 'Eye of Hinekora', kind: 'reward', areaLevelRange: [46, 51], navigation: 'eye-hinekora',
      task: 'После освобождения [[Matiki]] пройди три испытания.',
      objectives: [{ kind: 'interaction', reward: 'navali-mana', note: 'На развилке посети The Silent Hall, затем иди в Halls of the Dead.' }],
    },
    {
      id: 'halls-dead', name: 'Halls of the Dead', kind: 'reward', areaLevelRange: [47, 52], navigation: 'halls-dead',
      task: 'Пройди три боя у тотемов, выбери и используй татуировки.',
      objectives: [
        { kind: 'interaction', reward: 'tawhoa-tattoo' },
        { kind: 'interaction', reward: 'tasalio-tattoo' },
        { kind: 'interaction', reward: 'ngamahu-tattoo' },
        { kind: 'boss', name: 'Yama the White', item: 'Silver Coin' },
      ],
    },
    {
      id: 'trial-ancestors', name: 'Trial of the Ancestors', kind: 'reward', navigation: 'trial-ancestors',
      objectives: [{ kind: 'item', name: 'Silver Coin', reward: 'hinekora-passives', note: 'Отдай [[Navali]], дослушай [[Hinekora]] и используй Tattoo of Hinekora.' }],
    },
    {
      id: 'plunders-point', name: 'Plunder’s Point', kind: 'optional', areaLevel: 53, navigation: 'plunders-point',
      objectives: [
        { kind: 'item', name: 'Torn Map Piece', note: 'Отдай [[Makoru]] четыре обрывка, чтобы открыть остров.' },
        { kind: 'interaction', name: 'The Runeseeker', result: 'Открытие Verisium Anvil' },
      ],
    },
    {
      id: 'arastas', name: 'Arastas', areaLevel: 52, navigation: 'arastas',
      task: 'С тремя частями оружия поговори с [[The Hooded One]] в Kingsmarch, затем плыви с [[Makoru]] в Arastas.',
      objectives: [{ kind: 'boss', name: 'Torvian, Hand of the Saviour', note: 'Следуй за [[Missionary Lorandis]] к арене. После боя войди в The Excavation.' }],
      detail: 'По пути можно взять валюту у двух колоколов.',
    },
    {
      id: 'excavation', name: 'The Excavation', areaLevel: 52, navigation: 'excavation',
      objectives: [{ kind: 'boss', name: 'Benedictus, First Herald of Utopia', note: 'Закончи сцену у Precursor Forge. В Kingsmarch поговори с [[The Hooded One]] и [[Rhodri]].' }],
    },
    {
      id: 'ngakanu', name: 'Ngakanu', areaLevel: 53, navigation: 'ngakanu',
      task: 'Через пролом за первым большим домом продолжай в Heart of the Tribe.',
      objectives: [{ kind: 'item', name: 'Shark Fin', reward: 'tribal-medicine', note: 'Если принёс плавник, сдай его [[Kaimana]] и используй выбранный урок.' }],
      detail: 'После Tavakai [[Kaimana]] можно найти у причала Kingsmarch.',
    },
    {
      id: 'heart-tribe', name: 'Heart of the Tribe', areaLevel: 53, tip: 'defense', navigation: 'heart-tribe',
      objectives: [{ kind: 'boss', name: 'Tavakai, the Chieftain', note: 'Следуй за боссом на следующую арену. После боя досмотри сцену, поговори с [[Tavakai]] и вернись к [[The Hooded One]] в Kingsmarch.' }],
    },
  ],
  rewards: [
    { id: 'tujen-passives', step: 'journeys-end', name: 'Mist-shrouded Tome', kind: 'passives', value: 2 },
    { id: 'goddess-flasks', step: 'abandoned-prison', name: 'Goddess of Justice', benefit: '30% увеличения восстановления здоровья или маны фласками' },
    { id: 'navali-mana', step: 'eye-hinekora', name: 'Navali’s Rest', benefit: '+5% к максимуму маны' },
    { id: 'tawhoa-tattoo', step: 'halls-dead', name: 'Tawhoa’s Test', benefit: '+5 Dexterity или +5% сопротивления молнии' },
    { id: 'tasalio-tattoo', step: 'halls-dead', name: 'Tasalio’s Test', benefit: '+5 Intelligence или +5% сопротивления холоду' },
    { id: 'ngamahu-tattoo', step: 'halls-dead', name: 'Ngamahu’s Test', benefit: '+5 Strength или +5% сопротивления огню' },
    { id: 'hinekora-passives', step: 'trial-ancestors', name: 'Tattoo of Hinekora', kind: 'passives', value: 2 },
    { id: 'tribal-medicine', step: 'ngakanu', name: 'Tribal Medicine', benefit: 'Kaom’s Lesson или Rakiata’s Lesson' },
  ],
};
