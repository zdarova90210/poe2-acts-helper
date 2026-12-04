import { source, sourceUrl } from './source-link.js';

const maps = 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-4-walkthrough';
const checklist = 'https://vtomes.com/poe2/guides/leveling-guide/';
const database = 'https://poe2db.tw/us/Act_4';
const mainQuest = 'https://poe2db.tw/us/The_Search';
const ancestors = 'https://poe2db.tw/us/Trial_of_the_Ancestors';
const leaguePatch = 'https://www.pathofexile.com/forum/view-thread/4000864';

export const actFourNavigation = {
  kingsmarch: {
    view: 'landmarks',
    title: 'Куда плыть за сюжетом и постоянными наградами',
    caption: 'У [[Makoru]] выбирай следующий остров по отметкам на карте мира. По пути за частями оружия можно забрать ранние очки и освободить [[Matiki]].',
    layoutNote: 'Части оружия и остров с [[Matiki]] проверяй по журналу и карте мира.',
    sources: [
      source('Boat Charter и Tujen — Odealo', maps, 'Pick up the Boat Charter from Rog'),
      source('Цели на карте островов — Odealo', maps, 'Check the quest markers on your World Map'),
      source('Три части оружия и допуск в Arastas — данные квеста', mainQuest, 'You have obtained all weapon pieces'),
    ],
    markers: [
      { tone: 'blue', cue: 'Корабль [[Makoru]]', target: 'На карте мира проверь квестовые отметки, прежде чем выбирать следующий остров.' },
      { tone: 'green', cue: 'Kedge Bay → Journey’s End', target: 'Удобно начать здесь ради [[reward:двух пассивных очков]] за Dark Mists.', step: 'kedge-bay' },
      { tone: 'blue', cue: '[[Matiki]] → Eye of Hinekora', target: 'Найди остров с [[Matiki]] по карте или журналу. После освобождения поговори с ним, чтобы открыть ветку постоянных наград.', step: 'eye-hinekora' },
      { tone: 'gold', cue: 'Три части оружия → Arastas', target: 'Собери части по меткам The Search и поговори с [[The Hooded One]] в Kingsmarch.', step: 'arastas' },
    ],
    tip: 'Обрывки карты открывают Plunder’s Point. Если нужен бонус фласки, можно раньше посетить Abandoned Prison.',
  },
  'kedge-bay': {
    view: 'sequence',
    title: 'Держись берега до Journey’s End',
    caption: 'От корабля иди по основному береговому проходу. Небольшие бухты проверяй, если ищешь обрывок карты или улучшение камня.',
    layoutNote: 'Мелкие ответвления вдоль берега меняются.',
    original: sourceUrl(maps, '1. Kedge Bay'),
    sources: [
      source('Главный береговой путь и сундук — Odealo', maps, 'The route from the beach winds along the coast'),
      source('Кораблекрушение и Lesser Jeweller’s Orb — PoE2DB', database, 'Abandoned Ship Secret'),
    ],
    markers: [
      { tone: 'blue', cue: 'От корабля', target: 'Продолжай вдоль берега в сторону следующей большой бухты.' },
      { tone: 'green', cue: 'Smuggler’s Stash у контрольной точки', target: 'Открой Dead Man’s Chest ради Torn Map Piece, если собираешь карту для Plunder’s Point.' },
      { tone: 'gold', cue: 'Journey’s End', target: 'Переход в следующую бухту ведёт к заданиям [[Freya]] и [[Tujen]].', step: 'journeys-end' },
    ],
    tip: 'Если увидишь сундук на разбитом корабле, он даёт Lesser Jeweller’s Orb. Забирай, если нужен ещё один слот поддержки.',
  },
  'journeys-end': {
    view: 'sequence',
    title: 'Dark Mists проходит в два визита',
    caption: 'Встретив [[Freya Hartlin]], призови [[Tujen]]. Активируй путевую точку, чтобы быстро вернуться со шипами.',
    original: sourceUrl(maps, "2. Journey's End"),
    sources: [
      source('Freya, Captain Hartlin и повторный визит — Odealo', maps, 'Completing Dark Mists'),
      source('Mist-shrouded Tome после Omniphobia — PoE2DB', database, 'Mist-shrouded Tome'),
    ],
    markers: [
      { tone: 'blue', cue: 'Первый визит к [[Freya]]', target: 'Призови [[Tujen]] и продолжай по основному береговому проходу к Captain Hartlin.' },
      { tone: 'red', cue: 'Captain Hartlin', target: 'Победи его и подними Verisium Ingots. Заверши диалог с [[Freya]], если он отмечен в журнале.' },
      { tone: 'gold', cue: '[[Dannig]] в Kingsmarch', target: 'Обменяй слитки на Verisium Spikes и вернись к [[Freya]].' },
      { tone: 'green', cue: 'Freya’s Totems и Omniphobia', target: 'Используй шипы и победи Omniphobia, Fear Manifest. Забери у [[Tujen]] Mist-shrouded Tome и используй его.' },
    ],
  },
  'isle-of-kin': {
    view: 'landmarks',
    title: 'От карьера держись дальней стены',
    caption: 'От причала двигайся вглубь до первой дальней стены. Вдоль неё ищи связанный проход, уводящий дальше от старта.',
    layoutNote: 'Береговые карманы и повороты могут меняться.',
    original: sourceUrl(maps, '7. Isle of Kin'),
    sources: [
      source('Карьер, дальняя стена и береговые карманы — Odealo', maps, 'Leave the dock and head into the quarry'),
      source('Flayed Sailor, Lesser Jeweller’s Orb и Greater Blank Rune — PoE2DB', database, 'The Blind Beast'),
    ],
    markers: [
      { tone: 'blue', cue: 'Причал и карьер', target: 'Иди вглубь острова до дальней стены.' },
      { tone: 'green', cue: 'Flayed Sailor у берега', target: 'Если собираешь карту, осмотри тело ради Torn Map Piece. Положение берегового кармана меняется.' },
      { tone: 'gold', cue: 'Volcanic Warrens у дальнего края', target: 'У стены выбирай путь, который уводит дальше от причала.', step: 'volcanic-warrens' },
    ],
    tip: 'The Blind Beast даёт Greater Blank Rune. Если руна не нужна, продолжай к Krutog.',
  },
  'volcanic-warrens': {
    view: 'sequence',
    title: 'Следуй по крупным проходам до тронного зала',
    caption: 'Главный ход пещеры петляет и может заворачивать к старту. Продолжай по широким связанным проходам, сверяясь с контрольными точками.',
    layoutNote: 'Главный ход может заворачивать назад. Nest — боковой заход.',
    original: sourceUrl(maps, '8. Volcanic Warrens'),
    sources: [
      source('Извилистый маршрут и Volcanic Nest — Odealo', maps, 'Krutog is located towards the far end'),
      source('Квестовая цель после босса — Odealo', maps, 'Collect the quest objective after killing him'),
    ],
    markers: [
      { tone: 'blue', cue: 'Широкий ход от входа', target: 'Следуй за главным коридором через изгибы. Короткие карманы проверяй по необходимости.' },
      { tone: 'green', cue: 'Volcanic Nest у контрольной точки', target: 'Если нужны кольца, проверь боковую комнату с двумя [[rare:редкими]] големами.' },
      { tone: 'red', cue: 'Krutog, Lord of Kin', target: 'После боя выполни цель по журналу. Если здесь [[Matiki]], освободи его и поговори с ним.' },
    ],
  },
  whakapanu: {
    view: 'landmarks',
    title: 'У берега ищи Shark Pit и вход в пещеры',
    caption: 'От контрольной точки начни обход по противоположному внешнему краю. Если берег заворачивает крюком, проверь путь за изгибом.',
    layoutNote: 'Берег может замыкаться крюком; цели на ответвлениях смещаются.',
    original: sourceUrl(maps, '5. Whakapanu Island'),
    sources: [
      source('Крюк, разворот к причалу и варианты берега — Odealo', maps, 'hook-shaped beach'),
      source('Shark Fin и Petrified Pirate — Vtomes', checklist, 'Search Petrified Pirate for a map piece'),
    ],
    markers: [
      { tone: 'blue', cue: 'Причал и контрольная точка', target: 'Возьми за ориентир внешний край с другой стороны от контрольной точки.' },
      { tone: 'green', cue: 'Shark Pit', target: 'Победи Great White One и подними Shark Fin. Плавник понадобится [[Kaimana]] для постоянного бонуса.', step: 'ngakanu' },
      { tone: 'blue', cue: 'Petrified Pirate', target: 'Осмотри пирата ради Torn Map Piece, если собираешь карту. Положение меняется.' },
      { tone: 'gold', cue: 'Singing Caverns', target: 'Если дальняя стена пустая, проверь, не загибается ли основной проход обратно к стороне причала.', step: 'singing-caverns' },
    ],
  },
  'singing-caverns': {
    view: 'landmarks',
    title: 'Найди арену по положению озера',
    caption: 'Большое озеро по оси горизонтального входа — повод проверить центр дальней стороны. При смещённом озере держись внешнего края.',
    layoutNote: 'Ориентир к арене зависит от формы и положения озера.',
    original: sourceUrl(maps, '6. Singing Caverns'),
    sources: [
      source('Форма озера, варианты арены и проход к моллюску — Odealo', maps, 'With a horizontal entrance'),
      source('Diamora и Matiki — Vtomes', checklist, 'If Matiki is here, speak to him'),
    ],
    markers: [
      { tone: 'blue', cue: 'Озеро у входа', target: 'Большое озеро по оси горизонтального входа — проверь центр дальней стороны. При маленьком, смещённом озере или вертикальном входе держись внешней стены.' },
      { tone: 'red', cue: 'Diamora, Song of Death', target: 'Арена в дальней части. После боя сверь островную цель по журналу и освободи [[Matiki]], если он здесь.' },
      { tone: 'green', cue: 'Узкий отросток к Beckoning Clam', target: 'Если нужна бижутерия, проверь это ответвление. После засады Humming Pearl можно обменять у [[Rog]] на [[rare:редкий]] амулет.' },
    ],
  },
  'abandoned-prison': {
    view: 'landmarks',
    title: 'За ключом по пути, за благословением в часовню',
    caption: 'После мостков начни с внешней стены со стороны корабля. Если она загибается обратно, проверь проход за изгибом.',
    layoutNote: 'Часовня и проход в Solitary Confinement могут быть в разных частях зоны.',
    original: sourceUrl(maps, '3. Abandoned Prison'),
    sources: [
      source('Планировка тюрьмы, ключ и смена бонуса — Odealo', maps, 'After crossing the walkway from the ship'),
      source('Forael и параметры благословения — PoE2DB', database, '30% increased Life Recovery from Flasks'),
    ],
    markers: [
      { tone: 'blue', cue: 'Мостки с корабля', target: 'Начни с ближайшей внешней стены. Убивай встреченные группы, пока не выпадет Chapel Key.' },
      { tone: 'blue', cue: 'Chapel Key', target: 'Сохрани ключ для двери часовни. Если дошёл до прохода дальше, проверь соседние комнаты.' },
      { tone: 'green', cue: 'Часовня и Goddess of Justice', target: 'Победи Forael, the Soulkeeper. У статуи выбери [[reward:+30% к восстановлению здоровья или маны фласками]].' },
      { tone: 'gold', cue: 'Solitary Confinement', target: 'Если журнал ведёт к The Prisoner, продолжай в этот проход.', step: 'solitary-confinement' },
    ],
    tip: 'Благословение можно поменять у статуи. The Armoury и Forgotten Cells можно пропустить.',
  },
  'solitary-confinement': {
    view: 'sequence',
    title: 'Вдоль стены с волнами к арене с баллистами',
    caption: 'Волны отмечают внешний край маршрута. Проходи открытые участки между волнами и активируй контрольную точку у арены.',
    original: sourceUrl(maps, '4. Solitary Confinement'),
    sources: [
      source('Затопленный коридор и баллисты — Odealo', maps, 'Follow the outer wall where the waves crash'),
      source('Взаимодействие с баллистой — данные квеста', database, 'Use a Ballista'),
    ],
    markers: [
      { tone: 'blue', cue: 'Стена, о которую бьются волны', target: 'Держись её направления. Затопленные камеры в стороне можно пропустить.' },
      { tone: 'gold', cue: 'Контрольная точка', target: 'Активируй перед входом к The Prisoner.' },
      { tone: 'red', cue: 'The Prisoner восстанавливает здоровье', target: 'Когда он станет неуязвим, используй баллисту у края арены, чтобы прервать восстановление.' },
    ],
    tip: 'После боя поговори с [[The Hooded One]], если это указано в журнале, и вернись на корабль.',
  },
  'shrike-island': {
    view: 'sequence',
    title: 'Через гнездовья к арене наверху',
    caption: 'Следуй по основному проходу вдоль скал. У контрольной точки перед Corpse Nest проверь, нужен ли обрывок карты.',
    original: sourceUrl(maps, '9. Shrike Island'),
    sources: [
      source('Гнездовья, контрольная точка и Corpse Nest — Odealo', maps, 'The path climbs through a series of nesting grounds'),
      source('Как продолжить после Scourge of the Skies — Vtomes', checklist, 'Defeat Scourge of the Skies'),
    ],
    markers: [
      { tone: 'blue', cue: 'Начало подъёма вдоль скал', target: 'Держись широкого хода. Короткие петли часто ведут к добыче или возвращаются на тот же путь.' },
      { tone: 'green', cue: 'Corpse Nest у контрольной точки', target: 'Осмотри Impaled Karui ради Torn Map Piece, если собираешь карту.' },
      { tone: 'red', cue: 'Scourge of the Skies', target: 'После победы проверь цель острова по журналу. Если здесь [[Matiki]], освободи его и поговори с ним.' },
    ],
  },
  'eye-hinekora': {
    view: 'map',
    title: 'После трёх испытаний загляни в The Silent Hall',
    caption: 'У Well of Passing поговори с [[Matiki]] и [[Navali]], затем загляни в колодец. Три испытания открывают развилку дальше.',
    layoutNote: 'После третьего испытания есть две ветки. Стороны развилки на схеме условны.',
    original: sourceUrl(maps, '10. Eye of Hinekora'),
    sources: [
      source('Три теста и боковой проход к Navali’s Rest — Odealo', maps, 'After the third test, the route branches'),
      source('Колодец, испытания и бонус маны — PoE2DB', database, 'peer into the Well of Passing'),
    ],
    routes: [
      { tone: 'gold', points: [[40, 82], [135, 82], [206, 82], [267, 110]] },
      { tone: 'green', points: [[206, 82], [267, 53]] },
    ],
    markers: [
      { at: [40, 82], tone: 'blue', cue: 'Well of Passing', target: 'После диалогов с [[Matiki]] и [[Navali]] используй колодец. Дальше проходи испытания по порядку.', label: 'Колодец' },
      { at: [135, 82], tone: 'gold', cue: 'Kaom’s, Maata’s и Rakiata’s Tests of Mettle', target: 'Каждое испытание открывает следующий участок. После третьего проверь обе ветки.', label: '3 испытания' },
      { at: [276, 49], tone: 'green', cue: 'Navali’s Rest в The Silent Hall', target: 'Почти память у алтаря и закончи взаимодействие ради [[reward:5% увеличения максимума маны]].', label: '+5% маны' },
      { at: [276, 115], tone: 'gold', cue: 'Halls of the Dead', target: 'Здесь начинается отдельная серия боёв за татуировки.', step: 'halls-dead', label: 'В залы' },
    ],
  },
  'halls-dead': {
    view: 'landmarks',
    title: 'Три тотема и Yama по углам залов',
    caption: 'Начни обход вдоль внешней стены. По пути проверь все три Hinekora Totems и забери Silver Coin у Yama.',
    layoutNote: 'Три испытания и арена обычно возле углов. Проверяй их в порядке обхода.',
    original: sourceUrl(maps, '11. Halls of the Dead'),
    sources: [
      source('Четыре угла и Yama — Odealo', maps, 'a long rectangle'),
      source('Выборы у тотемов — Vtomes', checklist, 'Trade its blank tattoo at the Hinekora Totem'),
      source('Татуировки и Silver Coin — PoE2DB', database, 'loot the Silver Coin'),
    ],
    markers: [
      { tone: 'green', cue: 'Tawhoa’s Test', target: 'После боя обменяй пустую татуировку у Hinekora Totem. Выбор между [[reward:+5 Dexterity]] и [[reward:+5% сопротивления молнии]].' },
      { tone: 'green', cue: 'Tasalio’s Test', target: 'Выбери [[reward:+5 Intelligence]] или [[reward:+5% сопротивления холоду]] и используй татуировку.' },
      { tone: 'green', cue: 'Ngamahu’s Test', target: 'Выбери [[reward:+5 Strength]] или [[reward:+5% сопротивления огню]] и используй татуировку.' },
      { tone: 'red', cue: 'Yama the White', target: 'Забери Silver Coin после победы и пройди в Trial of the Ancestors.', step: 'trial-ancestors' },
    ],
    tip: 'Выбор каждой татуировки постоянный. Используй все три после обмена у тотемов.',
  },
  'trial-ancestors': {
    view: 'sequence',
    title: 'Обменяй Silver Coin на два пассивных очка',
    caption: 'После Yama возьми монету и пройди в Trial of the Ancestors. Оставшаяся часть квеста проходит через диалоги.',
    sources: [
      source('Монета, Navali, Hinekora и татуировка — данные квеста', ancestors, 'Tattoo of Hinekora'),
      source('Порядок действий и награда — Vtomes', checklist, 'Give the Silver Coin to Navali'),
    ],
    markers: [
      { tone: 'blue', cue: 'Портал после Yama', target: 'Проверь, что подобрал Silver Coin, и войди с ней.' },
      { tone: 'gold', cue: '[[Navali]] и [[Hinekora]]', target: 'Отдай монету [[Navali]] и дослушай [[Hinekora]].' },
      { tone: 'green', cue: 'Tattoo of Hinekora', target: 'Активируй татуировку в инвентаре. После этого получишь [[reward:+2 пассивных очка]].' },
    ],
  },
  'plunders-point': {
    view: 'landmarks',
    title: 'Четыре обрывка для отдельного острова',
    caption: 'Проверь четыре места и отдай обрывки [[Makoru]]. По сюжету можно продолжить в Arastas, когда собраны части оружия.',
    layoutNote: 'Четыре обрывка можно собрать в любом порядке.',
    sources: [
      source('Четыре обрывка и места находок — Odealo', maps, 'Four Torn Map Pieces'),
      source('Экспедиция и Deserted Post — Odealo', maps, 'Locate the Deserted Post'),
      source('Verisium Anvil через The Runeseeker — патчноут GGG', leaguePatch, 'The Verisium Anvil is now unlocked'),
    ],
    markers: [
      { tone: 'blue', cue: 'Kedge Bay', target: 'Dead Man’s Chest у Smuggler’s Stash.', step: 'kedge-bay' },
      { tone: 'blue', cue: 'Isle of Kin', target: 'Flayed Sailor в береговом кармане.', step: 'isle-of-kin' },
      { tone: 'blue', cue: 'Whakapanu Island', target: 'Petrified Pirate на берегу.', step: 'whakapanu' },
      { tone: 'blue', cue: 'Shrike Island', target: 'Impaled Karui у Corpse Nest. После четвёртого обрывка вернись к [[Makoru]].', step: 'shrike-island' },
      { tone: 'green', cue: 'The Runeseeker', target: 'Начни у [[Farrow]] в Kingsmarch. На острове пройди экспедицию с [[Dannig]] и заверши задание у [[Farrow]] в Deserted Post для Verisium Anvil.' },
    ],
  },
  arastas: {
    view: 'map',
    title: 'Два колокола по разные стороны гребня',
    caption: 'После трёх частей оружия поговори с [[The Hooded One]] в Kingsmarch и отправляйся с [[Makoru]] в Arastas.',
    layoutNote: 'Колокола примерно напротив друг друга. Повороты главного пути могут отличаться.',
    original: sourceUrl(maps, '14. Arastas'),
    sources: [
      source('Пропуск в Arastas и сюжетные действия — данные квеста', mainQuest, 'Travel to Arastas'),
      source('Гребень, колокола и совет против Torvian — Odealo', maps, 'the upper wall of the coastal ridge'),
      source('Валюта Morning Bell и Evening Bell — PoE2DB', database, 'The Morning Bell is located'),
    ],
    routes: [
      { tone: 'gold', points: [[44, 83], [151, 83], [267, 83]] },
      { tone: 'green', arrow: false, points: [[153, 51], [153, 114]] },
    ],
    markers: [
      { at: [44, 83], tone: 'blue', cue: '[[Missionary Lorandis]] в начале', target: 'Следуй за ним в часовню, сломай барьер и переживи засаду. Затем выйди на гребень.', label: 'Часовня' },
      { at: [153, 51], tone: 'green', cue: 'Evening Bell у контрольной точки', target: 'Ищи со стороны стены на гребне. Позвони ради 3 Exalted Orbs.', label: '3 Exalted' },
      { at: [153, 114], tone: 'green', cue: 'Morning Bell на другой стороне', target: 'Проверь сторону площади примерно напротив Evening Bell. Позвони ради 3 Regal Orbs.', label: '3 Regal' },
      { at: [273, 83], tone: 'red', cue: 'Torvian, Hand of the Saviour', target: 'Вернись на главный путь к арене. За ней вход в The Excavation.', step: 'excavation', label: 'Torvian' },
    ],
    tip: 'Если жрецы мешают наносить урон, подведи бросок валуна Torvian к площадке жреца и уклонись от броска.',
  },
  excavation: {
    view: 'map',
    title: 'Две секции соединены центральным узлом',
    caption: 'Из первой секции иди к дальнему углу. Если выход упёрся в стену, проверь соседнюю стену до центрального прохода.',
    layoutNote: 'Положение коридора к узлу и арены может меняться.',
    original: sourceUrl(maps, '15. The Excavation'),
    sources: [
      source('Две секции и контрольная точка — Odealo', maps, 'two large sections linked by a small central hub'),
      source('Benedictus, кузница и Rhodri — PoE2DB', database, 'to set sail to Ngakanu'),
      source('Сюжетные действия после боя — Vtomes', checklist, 'Enter the Excavated Site'),
    ],
    tiles: [[22, 42, 112, 85], [187, 42, 112, 85]],
    rings: [[160, 81, 15]],
    routes: [
      { tone: 'gold', points: [[49, 97], [119, 80], [160, 81], [213, 82], [268, 83]] },
    ],
    markers: [
      { at: [50, 98], tone: 'blue', cue: 'Первая секция раскопок', target: 'Проверь дальнюю сторону первой секции. Из тупика продолжай вдоль соседней стены до центрального узла.', label: 'Вход' },
      { at: [160, 81], tone: 'green', cue: 'Узел с контрольной точкой', target: 'Активируй её и перейди во вторую секцию. Там проверь дальние стены.', label: 'Узел' },
      { at: [272, 83], tone: 'red', cue: 'Benedictus, First Herald of Utopia', target: 'Ищи арену у дальних стен второй секции. После боя зайди в Excavated Site к Precursor Forge.', label: 'Benedictus' },
    ],
    tip: 'В Kingsmarch заверши диалог с [[The Hooded One]] и поговори с [[Rhodri]], чтобы отправиться в Ngakanu.',
  },
  ngakanu: {
    view: 'sequence',
    title: 'Сдай плавник и ищи пролом за первым домом',
    caption: 'Сюжетный рейс ведёт сюда через [[Rhodri]]. В деревне пройди большое здание и ищи проход в ограде за ним.',
    layoutNote: 'Вход в Heart of the Tribe ищи вдоль внешней стены деревни.',
    original: sourceUrl(maps, '16. Ngakanu'),
    sources: [
      source('Проход в ограде и стена деревни — Odealo', maps, 'an opening in the fence just beyond it'),
      source('Kaom’s Lesson, Rakiata’s Lesson и поздняя сдача — Vtomes', checklist, 'Give Kaimana the Shark Fin'),
      source('Рейс с Rhodri — данные квеста', mainQuest, 'Pursue Tavakai to Ngakanu'),
    ],
    markers: [
      { tone: 'green', cue: '[[Kaimana]] и Shark Fin', target: 'Если плавник уже у тебя, сдай его [[Kaimana]] и используй выбранный урок.' },
      { tone: 'blue', cue: 'Пролом за первым большим домом', target: 'После него держись внешней стены. Хижины в центре можно пропустить.' },
      { tone: 'gold', cue: 'Вход в Heart of the Tribe', target: 'Ищи по внешнему краю деревни. Если пропустил [[Kaimana]], после Tavakai она будет у причала Kingsmarch.', step: 'heart-tribe' },
    ],
    tip: 'Kaom’s Lesson усиливает броню, уклонение и энергетический щит на [[reward:30%]]. Rakiata’s Lesson даёт другие эффекты для брони против стихий, Deflection и перезарядки щита.',
  },
  'heart-tribe': {
    view: 'sequence',
    title: 'К Tavakai через основной путь деревни',
    caption: 'Двигайся от входа вглубь по главному проходу. Если дошёл до контрольной точки бокового события, проверь противоположный путь.',
    layoutNote: 'Если дошёл до чекпойнта бокового события, проверь путь в другую сторону.',
    original: sourceUrl(maps, '17. Heart of the Tribe'),
    sources: [
      source('Путь, Meeting House и подготовка — Odealo', maps, 'a Checkpoint beside a side encounter'),
      source('Фазы боя и финальный возврат — Vtomes', checklist, 'Follow Tavakai, the Fallen'),
      source('Диалоги в конце акта — PoE2DB', database, 'witness The Hooded One curing both'),
    ],
    markers: [
      { tone: 'blue', cue: 'Главный проход от входа', target: 'Загляни в Meeting House, если нужно обновить фласки или экипировку перед боссом.' },
      { tone: 'red', cue: 'Tavakai, the Chieftain', target: 'Не стой в эффекте тяжёлых атак. После первой фазы следуй за Tavakai, the Fallen к следующей арене.' },
      { tone: 'gold', cue: 'Tavakai, the Consumed', target: 'Дождись сцены с [[The Hooded One]], поговори с [[Tavakai]] и заверши диалог с [[The Hooded One]] в Kingsmarch.' },
    ],
  },
};
