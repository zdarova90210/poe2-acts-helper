export const actThree = {
  number: 3,
  roman: 'III',
  region: 'Ваал',
  name: 'Джунгли Ваал',
  sources: [
    ['Карты и ориентиры — Odealo', 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-3-walkthrough'],
    ['Порядок зон, уровни и награды — PoE2 Forge, 0.5.5h', 'https://www.poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/'],
    ['Прохождение 0.5.5 — акт III', 'https://pathofexile.gg/campaign/#act-3-the-vaal-jungle'],
    ['Чек-лист 0.5 — акт III', 'https://vtomes.com/poe2/guides/leveling-guide/#:~:text=Act%203%20checklist'],
    ['Зоны и квесты — PoE2DB', 'https://poe2db.tw/us/Act_3'],
  ],
  notes: 'Ориентир к концу акта — 41–43 уровень персонажа. В 0.5.5h вход в The Azak Bog находится в The Matlan Waterways.',
  steps: [
    {
      id: 'sandswept-marsh', name: 'Sandswept Marsh', areaLevel: 33, navigation: 'sandswept-marsh',
      task: 'Найди вход в Ziggurat Encampment.',
      objectives: [{ kind: 'item', name: 'Lesser Jeweller’s Orb', optional: true, note: 'Забери в Orok Campfire, если нужен слот поддержки.' }],
    },
    { id: 'ziggurat-encampment', name: 'Ziggurat Encampment', task: 'Поговори с [[Alva]], [[Oswald]] и [[The Hooded One]]. Продолжай в Jungle Ruins.', kind: 'town', tip: 'damage', navigation: 'ziggurat-encampment' },
    {
      id: 'jungle-ruins', name: 'Jungle Ruins', areaLevel: 34, navigation: 'jungle-ruins',
      task: 'Найди вход в The Venom Crypts.',
      objectives: [{ kind: 'boss', reward: 'silverfist-passives', note: 'Используй выпавшую книгу.' }],
      detail: 'Активируй путевую точку. Если по пути встретишь Stone Altar, поговори с [[Alva]] и запомни место.',
    },
    {
      id: 'venom-crypts', name: 'The Venom Crypts', kind: 'reward', areaLevel: 35, navigation: 'venom-crypts',
      objectives: [{
        kind: 'item', name: 'Corpse-snake Venom', reward: 'venom-draught',
        note: 'Найди у тела в Den of the Serpent Priestess. Сдай [[Servi]] в городе и выпей выбранный Venom Draught.',
      }],
      detail: 'Из склепа продолжай через Jungle Ruins в Infested Barrens.',
    },
    { id: 'infested-barrens', name: 'Infested Barrens', task: 'Найди Chimeral Wetlands по внешнему краю участка с гнёздами.', areaLevel: 35, navigation: 'infested-barrens' },
    {
      id: 'chimeral-wetlands', name: 'Chimeral Wetlands', areaLevel: 36, navigation: 'chimeral-wetlands',
      objectives: [{ kind: 'boss', name: 'Xyclucian, the Chimera', item: 'Chimeral Inscribed Ultimatum', note: 'Выход за ареной ведёт в Jiquani’s Machinarium.' }],
      detail: 'Если встретишь The Temple of Chaos, зайди и активируй путевую точку для возврата.',
    },
    {
      id: 'trial-chaos', name: 'The Temple of Chaos', kind: 'optional', areaLevel: 38, navigation: 'trial-chaos',
      objectives: [{
        kind: 'item', name: 'Chimeral Inscribed Ultimatum', reward: 'chaos-ascendancy',
        note: 'Используй, если готов к испытанию. Пройди четыре раунда и активируй Altar of Ascendancy.',
      }],
      detail: 'Можно отложить испытание до получения Spirit в The Azak Bog.',
    },
    {
      id: 'machinarium', name: 'Jiquani’s Machinarium', areaLevel: 37, navigation: 'machinarium',
      objectives: [
        { kind: 'item', name: 'Small Soul Core', note: 'Первое ядро используй у [[Alva]]. За дверью найди ещё два для комнаты босса и выхода в Sanctum.' },
        { kind: 'boss', name: 'Blackjaw, the Remnant', reward: 'blackjaw-fire', note: 'Используй The Flame Core.' },
      ],
    },
    {
      id: 'sanctum', name: 'Jiquani’s Sanctum', areaLevel: 38, navigation: 'sanctum',
      objectives: [
        { kind: 'item', name: 'Medium Soul Core', note: 'Вставь по одному ядру в генераторы двух крыльев.' },
        { kind: 'boss', name: 'Zicoatl, Warden of the Core', item: 'Large Soul Core', note: 'Бой в центральной камере.' },
      ],
    },
    {
      id: 'jungle-altar', name: 'Jungle Ruins', routeLabel: 'Jungle Ruins → Stone Altar', areaLevel: 34, navigation: 'jungle-altar',
      objectives: [{ kind: 'item', name: 'Large Soul Core', result: 'Вход в The Matlan Waterways', note: 'Вернись к Stone Altar и вставь ядро.' }],
    },
    { id: 'matlan-waterways', name: 'The Matlan Waterways', task: 'Наступай на плиты перед водой и продолжай по осушенным проходам.', detail: 'Заверши осушение и проверь ответвление в The Azak Bog за [[reward:+30 Spirit]].', areaLevel: 39, navigation: 'matlan-waterways' },
    {
      id: 'azak-bog', name: 'The Azak Bog', kind: 'reward', areaLevel: 40, tip: 'experience', navigation: 'azak-bog',
      objectives: [{ kind: 'boss', reward: 'ignagduk-spirit', note: 'Используй Gemrot Skull.' }],
      detail: 'Если каналы ещё не осушены, вернись в The Matlan Waterways. Затем продолжай через Ziggurat Encampment.',
    },
    { id: 'drowned-city', name: 'The Drowned City', task: 'Спустись к [[Alva]] в Ziggurat Encampment. В затопленном городе найди путь к Apex of Filth.', detail: 'The Molten Vault можно посетить по дороге или отложить.', areaLevel: 40, navigation: 'drowned-city' },
    {
      id: 'molten-vault', name: 'The Molten Vault', kind: 'optional', areaLevel: 41, navigation: 'molten-vault',
      objectives: [{ kind: 'boss', name: 'Mektul, the Forgemaster', reward: 'reforging-bench', note: 'Отнеси The Hammer of Kamasa [[Oswald]].' }],
    },
    {
      id: 'apex-filth', name: 'Apex of Filth', areaLevel: 41, navigation: 'apex-filth',
      objectives: [{ kind: 'boss', name: 'Queen of Filth', item: 'Temple Door Idol', note: 'Вернись с идолом к [[Alva]] у подножия зиккурата, чтобы открыть храм.' }],
    },
    {
      id: 'temple-kopec', name: 'Temple of Kopec', areaLevel: 42, navigation: 'temple-kopec',
      objectives: [{ kind: 'boss', name: 'Ketzuli, High Priest of the Sun', note: 'После боя поговори с [[Alva]], поднимись в лагерь и войди в Gateway.' }],
    },
    {
      id: 'utzaal', name: 'Utzaal', areaLevel: 43, navigation: 'utzaal',
      objectives: [
        { kind: 'item', name: 'Sacrificial Heart', note: 'По пути убивай Vaal Goliaths. Если сердце не выпало, продолжай искать в Aggorat.' },
        { kind: 'boss', name: 'Viper Napuatzi' },
      ],
    },
    {
      id: 'aggorat', name: 'Aggorat', areaLevel: 44, navigation: 'aggorat',
      task: 'Найди переход в The Black Chambers.',
      objectives: [{ kind: 'item', name: 'Sacrificial Heart', reward: 'aggorat-passives', note: 'Положи сердце на Sacrificial Dais и используй Sacrificial Dagger.' }],
    },
    {
      id: 'black-chambers', name: 'The Black Chambers', areaLevel: 45, navigation: 'black-chambers',
      objectives: [{ kind: 'boss', name: 'Doryani, Royal Thaumaturge', note: 'В лагере закончи диалоги с [[Doryani]] и [[Alva]], чтобы отправиться в Kingsmarch.' }],
    },
  ],
  rewards: [
    { id: 'silverfist-passives', step: 'jungle-ruins', name: 'Mighty Silverfist', kind: 'passives', value: 2 },
    { id: 'venom-draught', step: 'venom-crypts', name: 'Venom Draught', benefit: 'Постоянный бонус на выбор' },
    { id: 'chaos-ascendancy', step: 'trial-chaos', name: 'Trial of Chaos', benefit: '+2 очка восхождения за сюжетное испытание' },
    { id: 'blackjaw-fire', step: 'machinarium', name: 'The Flame Core', benefit: '+10% сопротивления огню' },
    { id: 'ignagduk-spirit', step: 'azak-bog', name: 'Ignagduk, the Bog Witch', kind: 'spirit', value: 30 },
    { id: 'reforging-bench', step: 'molten-vault', name: 'The Hammer of Kamasa', benefit: 'Reforging Bench' },
    { id: 'aggorat-passives', step: 'aggorat', name: 'Blood Sacrifice', kind: 'passives', value: 2 },
  ],
};
