export const actTwo = {
  number: 2,
  roman: 'II',
  region: 'Вастири',
  name: 'Пустыня Вастири',
  sources: [
    ['Карты и ориентиры — Odealo', 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-2-walkthrough'],
    ['Маршрут от 1 декабря — GuyThatDies', 'https://mobalytics.gg/poe-2/profile/guythatdies/guides/how-to-complete-act-2'],
    ['Прохождение 0.5.5 — акт II', 'https://pathofexile.gg/campaign/#act-2-the-vastiri-desert'],
    ['Зоны и квесты — PoE2DB', 'https://poe2db.tw/us/Act_2'],
  ],
  steps: [
    {
      id: 'vastiri-outskirts', name: 'Vastiri Outskirts', areaLevel: 16, navigation: 'vastiri-outskirts',
      objectives: [{ kind: 'boss', name: 'Rathbreaker', note: 'После победы поговори с [[Zarka]].' }],
    },
    { id: 'ardura-caravan', name: 'The Ardura Caravan', routeLabel: 'Караван → Mawdun Quarry', task: 'Поговори с [[The Hooded One]] и [[Sekhema Asala]]. Открой Desert Map и выбери Mawdun Quarry.', kind: 'town', tip: 'damage', navigation: 'ardura-caravan' },
    { id: 'mawdun-quarry', name: 'Mawdun Quarry', task: 'Найди вход в Mawdun Mine.', areaLevel: 17, navigation: 'mawdun-quarry' },
    {
      id: 'mawdun-mine', name: 'Mawdun Mine', areaLevel: 18, navigation: 'mawdun-mine',
      objectives: [{ kind: 'boss', name: 'Rudja, the Dread Engineer', note: 'Освободи [[Risu]] и вернись в караван.' }],
    },
    // Keep the saved step ID and bookmark for the return after Risu.
    { id: 'halani-first-visit', name: 'The Ardura Caravan', routeLabel: 'Караван → Traitor’s Passage', task: 'Поговори с [[Risu]] и [[Sekhema Asala]], затем выбери Traitor’s Passage на Desert Map.', kind: 'town', navigation: 'caravan-after-risu' },
    {
      id: 'traitors-passage', name: 'Traitor’s Passage', areaLevel: 19, navigation: 'traitors-passage',
      task: 'Найди проход к The Halani Gates.',
      objectives: [{ kind: 'boss', name: 'Balbala, the Traitor', item: 'Balbala’s Barya', optional: true, note: 'Ключ к первому испытанию.' }],
    },
    {
      id: 'halani-pursuit', name: 'The Halani Gates', areaLevel: 20, navigation: 'halani-pursuit',
      task: 'Сопровождай [[Sekhema Asala]] у ворот.',
      objectives: [{ kind: 'boss', name: 'Jamanra, the Risen King', note: 'После боя дойди до песчаной бури и вернись к [[Asala]] в караван за тремя сюжетными ветвями.' }],
    },
    { id: 'mastodon-badlands', name: 'Mastodon Badlands', task: 'Найди вход в The Bone Pits.', group: 'Три ветви для рога', baseAreaLevel: 21, navigation: 'mastodon-badlands' },
    {
      id: 'bone-pits', name: 'The Bone Pits', group: 'Три ветви для рога', baseAreaLevel: 22, navigation: 'bone-pits',
      objectives: [
        { kind: 'item', name: 'Sun Clan Relic', note: 'По пути убивай гиен ради реликвии для Ancient Vows.' },
        { kind: 'boss', name: 'Iktab, the Deathlord и Ekbab, Ancient Steed', item: 'Mastodon Tusks', note: 'Отнеси бивни [[Zarka]].' },
      ],
    },
    {
      id: 'keth', name: 'Keth', group: 'Три ветви для рога', baseAreaLevel: 21, navigation: 'keth',
      objectives: [
        { kind: 'boss', reward: 'kabala-passives', note: 'Используй выпавшую книгу.' },
        { kind: 'item', name: 'Kabala Clan Relic', note: 'Собери для Ancient Vows по пути в The Lost City.' },
      ],
    },
    { id: 'lost-city', name: 'The Lost City', task: 'Найди проход в Buried Shrines.', group: 'Три ветви для рога', baseAreaLevel: 22, navigation: 'lost-city' },
    {
      id: 'buried-shrines', name: 'Buried Shrines', group: 'Три ветви для рога', baseAreaLevel: 23, tip: 'experience', navigation: 'buried-shrines',
      objectives: [
        { kind: 'boss', name: 'Azarian, the Forsaken Son' },
        { kind: 'item', name: 'Everburning Cinders', note: 'Используй на [[Halani]] после боя.' },
        { kind: 'item', name: 'The Essence of Water', note: 'Забери после использования углей и отнеси [[Zarka]].' },
      ],
    },
    {
      id: 'valley-titans', name: 'Valley of the Titans', group: 'Три ветви для рога', baseAreaLevel: 21, navigation: 'valley-titans',
      task: 'Найди три Ancient Seals и открой The Titan Grotto.',
      objectives: [{ kind: 'interaction', reward: 'ancient-vows', note: 'Принеси обе реликвии к Medallion рядом с путевой точкой.' }],
    },
    {
      id: 'titan-grotto', name: 'The Titan Grotto', group: 'Три ветви для рога', baseAreaLevel: 22, navigation: 'titan-grotto',
      objectives: [{ kind: 'boss', name: 'Zalmarath, the Colossus', item: 'The Flame Ruby', note: 'Отнеси рубин [[Zarka]].' }],
    },
    {
      id: 'horn-vastiri', name: 'The Ardura Caravan', routeLabel: 'Караван → Horn of the Vastiri', kind: 'town', navigation: 'horn-vastiri',
      task: 'Сдай [[Zarka]] предметы трёх ветвей.',
      objectives: [{ kind: 'item', name: 'Horn of the Vastiri', note: 'Вернись к The Halani Gates и используй рог у головной повозки.' }],
    },
    {
      id: 'deshar', name: 'Deshar', areaLevel: 28, navigation: 'deshar',
      objectives: [{ kind: 'item', reward: 'deshar-passives', note: 'Забери у Fallen Dekhara. В караване сдай письмо [[Shambrin]] и используй книгу.' }],
    },
    { id: 'path-mourning', name: 'Path of Mourning', task: 'Найди переход в The Spires of Deshar.', areaLevel: 29, navigation: 'path-mourning' },
    {
      id: 'spires-deshar', name: 'The Spires of Deshar', areaLevel: 30, tip: 'defense', navigation: 'spires-deshar',
      objectives: [
        { kind: 'interaction', reward: 'garukhan-lightning', note: 'Активируй памятник по пути.' },
        { kind: 'boss', name: 'Tor Gul, the Defiler', note: 'После победы вернись к [[Sekhema Asala]].' },
      ],
    },
    {
      id: 'trial-sekhemas', name: 'Trial of the Sekhemas', kind: 'optional', levelDependsOnKey: true, navigation: 'trial-sekhemas',
      objectives: [{ kind: 'interaction', reward: 'sekhemas-ascendancy', note: 'Если готов пройти испытание, используй Barya, которая даёт очки восхождения.' }],
    },
    {
      id: 'dreadnought', name: 'The Dreadnought', areaLevel: 31, navigation: 'dreadnought',
      task: 'Доберись до головного вагона.',
      objectives: [{ kind: 'boss', name: 'Jamanra, the Abomination' }],
      detail: 'Поговори с [[Asala]] на арене. Затем найди [[The Hooded One]] у каравана и вернись к [[Asala]] для перехода к акту III.',
    },
  ],
  rewards: [
    { id: 'kabala-passives', step: 'keth', name: 'Kabala, Constrictor Queen', kind: 'passives', value: 2 },
    { id: 'ancient-vows', step: 'valley-titans', name: 'Ancient Vows', benefit: '+1 слот для чарма и бонус на выбор' },
    { id: 'deshar-passives', step: 'deshar', name: 'Final Letter', kind: 'passives', value: 2 },
    { id: 'garukhan-lightning', step: 'spires-deshar', name: 'Sisters of Garukhan', benefit: '+10% сопротивления молнии' },
    { id: 'sekhemas-ascendancy', step: 'trial-sekhemas', name: 'Trial of the Sekhemas', benefit: 'Первые 2 очка восхождения' },
  ],
};
