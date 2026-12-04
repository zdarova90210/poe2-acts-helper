export const actOne = {
  number: 1,
  roman: 'I',
  region: 'Огам',
  name: 'Леса Огам',
  sources: [
    ['Прохождение 0.5.5 — акт I', 'https://pathofexile.gg/campaign/#act-1-clearfell-to-ogham'],
    ['Зоны и квесты — PoE2DB', 'https://poe2db.tw/Act_1'],
  ],
  steps: [
    {
      id: 'riverbank', name: 'The Riverbank', areaLevel: 1, navigation: 'riverbank',
      task: 'Двигайся вдоль реки к арене. По пути возьми стартовое оружие и открой сундук с камнем умения.',
      objectives: [{ kind: 'boss', name: 'The Bloated Miller', note: 'Победи, чтобы пройти в лагерь.' }],
    },
    { id: 'clearfell-encampment', name: 'Clearfell Encampment', task: 'Поговори с [[Renly]] и [[Una]], затем выйди в Clearfell.', kind: 'town', tip: 'damage', navigation: 'clearfell-encampment' },
    {
      id: 'clearfell', name: 'Clearfell', areaLevel: 2, navigation: 'clearfell',
      task: 'Сюжетный выход ведёт в The Grelwood.',
      objectives: [{
        kind: 'boss', name: 'Beira of the Rotten Pack', reward: 'beira-cold',
        note: 'Используй Head of the Winter Wolf, чтобы получить постоянный бонус.',
      }],
    },
    {
      id: 'mud-burrow', name: 'Mud Burrow', kind: 'optional', areaLevel: 3, navigation: 'mud-burrow',
      task: 'После боя вернись в Clearfell, чтобы продолжить маршрут.',
      objectives: [{
        kind: 'boss', name: 'The Devourer', optional: true,
        result: 'Камень умения 2-го уровня · камень поддержки у [[Renly]]',
      }],
    },
    { id: 'grelwood', name: 'The Grelwood', task: 'Найди Tree of Souls, призови [[Una]] и поговори с ней. Отыщи вход в The Red Vale.', areaLevel: 4, navigation: 'grelwood' },
    {
      id: 'red-vale', name: 'The Red Vale', areaLevel: 5, navigation: 'red-vale',
      task: 'Активируй Obelisks of Rust.',
      objectives: [
        { kind: 'boss', name: 'The Rust King', note: 'Появляется у последнего обелиска.' },
        { kind: 'item', name: 'Runed Girdles', note: 'Собери у обелисков и отнеси [[Renly]] в Clearfell Encampment.' },
      ],
    },
    {
      id: 'grelwood-seals', name: 'The Grelwood', routeLabel: 'Clearfell Encampment → The Grelwood', areaLevel: 4, navigation: 'grelwood-seals',
      objectives: [{ kind: 'item', name: 'Runed Spikes', note: 'Возьми у [[Renly]] в Clearfell Encampment. Затем активируй Runic Seals у Tree of Souls.' }],
      detail: 'После печатей поговори с [[Una]] в лагере и отправляйся в The Grim Tangle.',
    },
    {
      id: 'grim-tangle', name: 'The Grim Tangle', areaLevel: 6, navigation: 'grim-tangle',
      task: 'Призови [[Una]] у корней и пройди через открывшийся проход.',
      objectives: [{ kind: 'boss', name: 'The Rotten Druid', result: 'Камень поддержки', optional: true }],
    },
    { id: 'cemetery', name: 'Cemetery of the Eternals', task: 'Поговори с [[Lachlann]] и найди входы в две гробницы.', group: 'Ветви кладбища', areaLevel: 7, navigation: 'cemetery' },
    {
      id: 'tomb-consort', name: 'Tomb of the Consort', group: 'Ветви кладбища', areaLevel: 8, navigation: 'tomb-consort',
      objectives: [{
        kind: 'boss', name: 'Asinia, the Praetor’s Consort', item: 'Asinia’s Memorial Key Piece', note: 'Вернись на кладбище.',
      }],
    },
    {
      id: 'mausoleum', name: 'Mausoleum of the Praetor', group: 'Ветви кладбища', areaLevel: 8, navigation: 'mausoleum',
      objectives: [{
        kind: 'boss', name: 'Draven, the Eternal Praetor', item: 'Draven’s Memorial Key Piece', note: 'Обе части нужны для ворот.',
      }],
    },
    {
      id: 'memorial-gate', name: 'Cemetery of the Eternals', areaLevel: 7, navigation: 'memorial-gate',
      task: 'Открой Memorial Gate.',
      objectives: [{ kind: 'boss', name: 'Lachlann of Endless Lament', note: 'После победы продолжай к Hunting Grounds.' }],
    },
    {
      id: 'hunting-grounds', name: 'Hunting Grounds', areaLevel: 10, tip: 'packs', navigation: 'hunting-grounds',
      task: 'Сюжетный выход ведёт в Ogham Farmlands. По пути найди ответвление в Freythorn за Spirit.',
      objectives: [{ kind: 'boss', name: 'The Crowbell', reward: 'crowbell-passives', note: 'Используй выпавшую книгу.' }],
    },
    {
      id: 'freythorn', name: 'Freythorn', kind: 'reward', areaLevel: 11, navigation: 'freythorn',
      task: 'Проведи малые ритуалы, чтобы открыть бой с боссом.',
      objectives: [{ kind: 'boss', name: 'The King in the Mists', reward: 'freythorn-spirit', note: 'Используй Gembloom Skull.' }],
      detail: 'После ответвления вернись в Hunting Grounds и иди к Ogham Farmlands.',
    },
    {
      id: 'ogham-farmlands', name: 'Ogham Farmlands', areaLevel: 12, navigation: 'ogham-farmlands',
      task: 'По пути найди хижину [[Una]].',
      objectives: [{ kind: 'item', reward: 'una-passives', note: 'Забери из хижины и отнеси [[Una]] в лагере.' }],
    },
    {
      id: 'ogham-village', name: 'Ogham Village', areaLevel: 13, tip: 'damage', navigation: 'ogham-village',
      objectives: [
        { kind: 'item', reward: 'salvage-bench', note: 'Найди по пути и отнеси [[Renly]].' },
        { kind: 'boss', name: 'The Executioner', note: 'Освободи [[Leitis]] после боя.' },
      ],
    },
    { id: 'manor-ramparts', name: 'The Manor Ramparts', task: 'Найди вход в Ogham Manor.', areaLevel: 14, navigation: 'manor-ramparts' },
    {
      id: 'ogham-manor', name: 'Ogham Manor', areaLevel: 15, tip: 'defense', navigation: 'ogham-manor',
      objectives: [
        { kind: 'boss', name: 'Candlemass, the Living Rite', reward: 'candlemass-life', note: 'Используй выпавшую награду.' },
        { kind: 'boss', name: 'Count Geonor', note: 'После победы поговори с [[The Hooded One]] в городе, чтобы продолжить сюжет.' },
      ],
    },
  ],
  rewards: [
    { id: 'beira-cold', step: 'clearfell', name: 'Head of the Winter Wolf', benefit: '+10% сопротивления холоду' },
    { id: 'crowbell-passives', step: 'hunting-grounds', name: 'The Crowbell', kind: 'passives', value: 2 },
    { id: 'freythorn-spirit', step: 'freythorn', name: 'Gembloom Skull', kind: 'spirit', value: 30 },
    { id: 'una-passives', step: 'ogham-farmlands', name: 'Una’s Lute', kind: 'passives', value: 2 },
    { id: 'salvage-bench', step: 'ogham-village', name: 'Smithing Tools', benefit: 'Salvage Bench' },
    { id: 'candlemass-life', step: 'ogham-manor', name: 'Candlemass', benefit: '+20 к максимуму здоровья' },
  ],
};
