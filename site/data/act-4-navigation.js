import { source, sourceUrl } from './source-link.js';

const maps = 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-4-walkthrough';
const checklist = 'https://vtomes.com/poe2/guides/leveling-guide/';
const database = 'https://poe2db.tw/us/Act_4';
const mainQuest = 'https://poe2db.tw/us/The_Search';
const ancestors = 'https://poe2db.tw/us/Trial_of_the_Ancestors';
const leaguePatch = 'https://www.pathofexile.com/forum/view-thread/4000864';

export const actFourNavigation = {
  kingsmarch: {
    title: 'Куда плыть за сюжетом и постоянными наградами',
    caption: 'У [[Makoru]] выбирай следующий остров по отметкам на карте мира. По пути за частями оружия можно забрать ранние очки и освободить [[Matiki]].',
    sources: [
      source('Boat Charter и Tujen — Odealo', maps, 'Pick up the Boat Charter from Rog'),
      source('Цели на карте островов — Odealo', maps, 'Check the quest markers on your World Map'),
      source('Три части оружия и допуск в Arastas — данные квеста', mainQuest, 'You have obtained all weapon pieces'),
    ],
    tiles: [[14, 57, 70, 51], [123, 18, 66, 46], [123, 103, 66, 43], [238, 57, 67, 51]],
    routes: [
      { tone: 'gold', width: 4, points: [[50, 84], [101, 84], [222, 84], [265, 84]] },
      { tone: 'green', dashed: true, points: [[99, 84], [121, 63], [147, 42]] },
      { tone: 'blue', dashed: true, points: [[99, 84], [121, 107], [147, 121]] },
    ],
    markers: [
      { at: [50, 84], tone: 'blue', cue: 'Корабль [[Makoru]]', target: 'На карте мира проверь квестовые отметки, прежде чем выбирать следующий остров.', label: 'Makoru' },
      { at: [156, 41], tone: 'green', cue: 'Kedge Bay → Journey’s End', target: 'Удобно начать здесь ради двух пассивных очков за Dark Mists.', step: 'kedge-bay', label: '+2 очка' },
      { at: [156, 123], tone: 'blue', cue: '[[Matiki]] → Eye of Hinekora', target: 'Найди остров с [[Matiki]] по карте или журналу. После освобождения поговори с ним, чтобы открыть ветку постоянных наград.', step: 'eye-hinekora', label: 'Matiki' },
      { at: [271, 84], tone: 'gold', cue: 'Три части оружия → Arastas', target: 'Собери части по меткам The Search и поговори с [[The Hooded One]] в Kingsmarch.', step: 'arastas', label: 'Сюжет' },
    ],
    tip: 'Обрывки карты открывают Plunder’s Point. Если нужен бонус фласки, можно раньше посетить Abandoned Prison.',
  },
  'kedge-bay': {
    title: 'Держись берега до Journey’s End',
    caption: 'От корабля иди по основному береговому проходу. Небольшие бухты проверяй, если ищешь обрывок карты или улучшение камня.',
    original: sourceUrl(maps, '1. Kedge Bay'),
    sources: [
      source('Главный береговой путь и сундук — Odealo', maps, 'The route from the beach winds along the coast'),
      source('Кораблекрушение и Lesser Jeweller’s Orb — PoE2DB', database, 'Abandoned Ship Secret'),
    ],
    terrain: [[[12, 130], [40, 95], [81, 77], [109, 81], [134, 65], [143, 43], [191, 34], [239, 18], [285, 22], [306, 45], [293, 78], [236, 78], [191, 105], [140, 118], [80, 137], [35, 148]]],
    tiles: [[147, 70, 28, 23]],
    routes: [
      { tone: 'gold', width: 4, points: [[32, 131], [63, 112], [100, 105], [133, 92], [193, 84], [224, 58], [269, 47]] },
      { tone: 'blue', dashed: true, points: [[132, 92], [149, 87], [160, 83]] },
    ],
    markers: [
      { at: [32, 131], tone: 'blue', cue: 'От корабля', target: 'Продолжай вдоль берега в сторону следующей большой бухты.', label: 'Берег' },
      { at: [161, 83], tone: 'green', cue: 'Smuggler’s Stash у контрольной точки', target: 'Открой Dead Man’s Chest ради Torn Map Piece, если собираешь карту для Plunder’s Point.', label: 'Сундук?' },
      { at: [284, 47], tone: 'gold', cue: 'Journey’s End', target: 'Переход в следующую бухту ведёт к заданиям [[Freya]] и [[Tujen]].', step: 'journeys-end', label: 'Выход' },
    ],
    tip: 'Если увидишь сундук на разбитом корабле, он даёт Lesser Jeweller’s Orb. Забирай, если нужен ещё один слот поддержки.',
  },
  'journeys-end': {
    title: 'Dark Mists проходит в два визита',
    caption: 'Встретив [[Freya Hartlin]], призови [[Tujen]]. Активируй путевую точку, чтобы быстро вернуться со шипами.',
    original: sourceUrl(maps, "2. Journey's End"),
    sources: [
      source('Freya, Captain Hartlin и повторный визит — Odealo', maps, 'Completing Dark Mists'),
      source('Mist-shrouded Tome после Omniphobia — PoE2DB', database, 'Mist-shrouded Tome'),
    ],
    tiles: [[13, 30, 64, 41], [117, 30, 75, 41], [231, 54, 76, 48], [115, 109, 77, 39]],
    routes: [
      { tone: 'gold', width: 4, points: [[45, 51], [103, 51], [154, 51], [204, 51], [248, 70]] },
      { tone: 'blue', dashed: true, points: [[270, 78], [265, 126], [205, 128], [171, 128]] },
      { tone: 'green', points: [[149, 128], [101, 126], [52, 109], [45, 64]] },
    ],
    markers: [
      { at: [45, 51], tone: 'blue', cue: 'Первый визит к [[Freya]]', target: 'Призови [[Tujen]] и продолжай по основному береговому проходу к Captain Hartlin.', label: 'Freya' },
      { at: [154, 51], tone: 'red', cue: 'Captain Hartlin', target: 'Победи его и подними Verisium Ingots. Заверши диалог с [[Freya]], если он отмечен в журнале.', label: 'Hartlin' },
      { at: [268, 78], tone: 'gold', cue: '[[Dannig]] в Kingsmarch', target: 'Обменяй слитки на Verisium Spikes и вернись к [[Freya]].', label: 'Dannig' },
      { at: [154, 128], tone: 'green', cue: 'Freya’s Totems и Omniphobia', target: 'Используй шипы и победи Omniphobia, Fear Manifest. Забери у [[Tujen]] Mist-shrouded Tome и используй его.', label: '+2 очка' },
    ],
  },
  'isle-of-kin': {
    title: 'От карьера держись дальней стены',
    caption: 'От причала двигайся вглубь до первой дальней стены. Вдоль неё ищи связанный проход, уводящий дальше от старта.',
    original: sourceUrl(maps, '7. Isle of Kin'),
    sources: [
      source('Карьер, дальняя стена и береговые карманы — Odealo', maps, 'Leave the dock and head into the quarry'),
      source('Flayed Sailor, Lesser Jeweller’s Orb и Greater Blank Rune — PoE2DB', database, 'The Blind Beast'),
    ],
    terrain: [[[14, 119], [28, 67], [66, 39], [128, 30], [169, 12], [250, 20], [293, 45], [304, 96], [264, 136], [193, 147], [113, 142], [60, 148]]],
    rings: [[153, 71, 30], [82, 119, 15]],
    routes: [
      { tone: 'gold', width: 4, points: [[31, 132], [54, 94], [96, 56], [152, 33], [210, 40], [263, 50], [281, 62]] },
      { tone: 'green', dashed: true, points: [[54, 94], [69, 109], [78, 114]] },
    ],
    markers: [
      { at: [31, 132], tone: 'blue', cue: 'Причал и карьер', target: 'Иди вглубь острова до дальней стены.', label: 'Причал' },
      { at: [82, 119], tone: 'green', cue: 'Flayed Sailor у берега', target: 'Если собираешь карту, осмотри тело ради Torn Map Piece. Положение берегового кармана меняется.', label: 'Карта?' },
      { at: [292, 67], tone: 'gold', cue: 'Volcanic Warrens у дальнего края', target: 'У стены выбирай путь, который уводит дальше от причала.', step: 'volcanic-warrens', label: 'Пещеры' },
    ],
    tip: 'The Blind Beast даёт Greater Blank Rune. Если руна не нужна, продолжай к Krutog.',
  },
  'volcanic-warrens': {
    title: 'Следуй по крупным проходам до тронного зала',
    caption: 'Главный ход пещеры петляет и может заворачивать к старту. Продолжай по широким связанным проходам, сверяясь с контрольными точками.',
    original: sourceUrl(maps, '8. Volcanic Warrens'),
    sources: [
      source('Извилистый маршрут и Volcanic Nest — Odealo', maps, 'Krutog is located towards the far end'),
      source('Квестовая цель после босса — Odealo', maps, 'Collect the quest objective after killing him'),
    ],
    terrain: [[[13, 114], [40, 82], [81, 82], [109, 56], [79, 35], [97, 18], [162, 25], [187, 53], [173, 79], [198, 104], [235, 84], [259, 37], [298, 30], [307, 65], [272, 111], [212, 147], [151, 131], [113, 97], [60, 134], [20, 144]]],
    rings: [[278, 54, 23], [174, 108, 17]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 123], [81, 99], [120, 69], [105, 38], [147, 43], [167, 64], [154, 86], [192, 118], [230, 103], [261, 72], [271, 62]] },
      { tone: 'blue', dashed: true, points: [[154, 86], [169, 97], [178, 105]] },
    ],
    markers: [
      { at: [34, 123], tone: 'blue', cue: 'Широкий ход от входа', target: 'Следуй за главным коридором через изгибы. Короткие карманы проверяй по необходимости.', label: 'Вход' },
      { at: [174, 109], tone: 'green', cue: 'Volcanic Nest у контрольной точки', target: 'Если нужны кольца, проверь боковую комнату с двумя редкими големами.', label: 'Гнездо?' },
      { at: [280, 54], tone: 'red', cue: 'Krutog, Lord of Kin', target: 'После боя выполни цель по журналу. Если здесь [[Matiki]], освободи его и поговори с ним.', label: 'Krutog' },
    ],
  },
  whakapanu: {
    title: 'У берега ищи Shark Pit и вход в пещеры',
    caption: 'От контрольной точки начни обход по противоположному внешнему краю. Если берег заворачивает крюком, проверь путь за изгибом.',
    original: sourceUrl(maps, '5. Whakapanu Island'),
    sources: [
      source('Крюк, разворот к причалу и варианты берега — Odealo', maps, 'hook-shaped beach'),
      source('Shark Fin и Petrified Pirate — Vtomes', checklist, 'Search Petrified Pirate for a map piece'),
    ],
    terrain: [[[11, 123], [37, 65], [80, 31], [153, 17], [218, 21], [280, 22], [306, 52], [294, 98], [253, 127], [184, 124], [123, 109], [78, 140], [31, 146]]],
    rings: [[161, 58, 19], [251, 100, 17]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 124], [55, 80], [91, 57], [151, 40], [225, 43], [276, 62], [268, 93], [232, 107], [202, 106]] },
      { tone: 'blue', dashed: true, points: [[55, 80], [92, 97], [130, 106], [178, 107]] },
      { tone: 'green', dashed: true, points: [[132, 45], [146, 51], [156, 58]] },
    ],
    markers: [
      { at: [34, 124], tone: 'blue', cue: 'Причал и контрольная точка', target: 'Возьми за ориентир внешний край с другой стороны от контрольной точки.', label: 'Причал' },
      { at: [161, 58], tone: 'green', cue: 'Shark Pit', target: 'Победи Great White One и подними Shark Fin. Плавник понадобится [[Kaimana]] для постоянного бонуса.', step: 'ngakanu', label: 'Плавник?' },
      { at: [270, 67], tone: 'blue', cue: 'Petrified Pirate', target: 'Осмотри пирата ради Torn Map Piece, если собираешь карту. Положение меняется.', label: 'Пират?' },
      { at: [188, 107], tone: 'gold', cue: 'Singing Caverns', target: 'Если дальняя стена пустая, проверь, не загибается ли основной проход обратно к стороне причала.', step: 'singing-caverns', label: 'Пещеры?' },
    ],
  },
  'singing-caverns': {
    title: 'Обойди озеро и проверь участок напротив входа',
    caption: 'Большое озеро по оси горизонтального входа — повод проверить центр дальней стороны. При смещённом озере держись внешнего края.',
    original: sourceUrl(maps, '6. Singing Caverns'),
    sources: [
      source('Форма озера, варианты арены и проход к моллюску — Odealo', maps, 'With a horizontal entrance'),
      source('Diamora и Matiki — Vtomes', checklist, 'If Matiki is here, speak to him'),
    ],
    terrain: [[[18, 105], [40, 58], [105, 28], [172, 18], [231, 23], [271, 46], [305, 65], [289, 115], [242, 139], [182, 143], [110, 141], [49, 133]]],
    rings: [[145, 84, 40], [272, 68, 22]],
    routes: [
      { tone: 'gold', width: 4, points: [[35, 107], [63, 71], [103, 44], [154, 32], [213, 36], [248, 62]] },
      { tone: 'blue', dashed: true, points: [[35, 107], [73, 128], [129, 134], [195, 126], [235, 101], [257, 76]] },
      { tone: 'green', dashed: true, points: [[195, 126], [214, 140], [239, 146]] },
    ],
    markers: [
      { at: [35, 107], tone: 'blue', cue: 'Озеро у входа', target: 'Обходи его по любой стороне. Если озеро небольшое или стоит не по оси входа, продолжай вдоль края.', label: 'Вход' },
      { at: [272, 68], tone: 'red', cue: 'Diamora, Song of Death', target: 'Ищи арену на дальней стороне. После победы выполни островную цель по журналу, в том числе освобождение [[Matiki]], если он здесь.', label: 'Diamora?' },
      { at: [249, 146], tone: 'green', cue: 'Узкий отросток к Beckoning Clam', target: 'Если нужна бижутерия, проверь это ответвление. После засады Humming Pearl можно обменять у [[Rog]] на редкий амулет.', label: 'Жемчуг?' },
    ],
  },
  'abandoned-prison': {
    title: 'За ключом по пути, за благословением в часовню',
    caption: 'Перейди мостки с корабля и начни обход с внешней стены на его стороне. Часовня и проход в Solitary Confinement могут смещаться.',
    original: sourceUrl(maps, '3. Abandoned Prison'),
    sources: [
      source('Планировка тюрьмы, ключ и смена бонуса — Odealo', maps, 'After crossing the walkway from the ship'),
      source('Forael и параметры благословения — PoE2DB', database, '30% increased Life Recovery from Flasks'),
    ],
    tiles: [[17, 111, 52, 29], [64, 88, 44, 34], [105, 46, 41, 40], [145, 62, 41, 49], [207, 32, 66, 38], [243, 91, 63, 34]],
    routes: [
      { tone: 'gold', width: 4, points: [[35, 127], [83, 110], [118, 75], [153, 75], [194, 79], [239, 105], [269, 105]] },
      { tone: 'green', dashed: true, points: [[194, 79], [218, 49], [232, 49]] },
    ],
    markers: [
      { at: [35, 127], tone: 'blue', cue: 'Мостки с корабля', target: 'Начни с ближайшей внешней стены. Убивай встреченные группы, пока не выпадет Chapel Key.', label: 'Мостки' },
      { at: [124, 72], tone: 'blue', cue: 'Chapel Key', target: 'Сохрани ключ для двери часовни. Если дошёл до прохода дальше, проверь соседние комнаты.', label: 'Ключ?' },
      { at: [246, 49], tone: 'green', cue: 'Часовня и Goddess of Justice', target: 'Победи Forael, the Soulkeeper. У статуи выбери +30% к восстановлению здоровья или маны фласками.', label: 'Часовня?' },
      { at: [287, 104], tone: 'gold', cue: 'Solitary Confinement', target: 'Если журнал ведёт к The Prisoner, продолжай в этот проход.', step: 'solitary-confinement', label: 'Выход' },
    ],
    tip: 'Благословение можно поменять у статуи. The Armoury и Forgotten Cells можно пропустить.',
  },
  'solitary-confinement': {
    title: 'Вдоль стены с волнами к арене с баллистами',
    caption: 'Волны отмечают внешний край маршрута. Проходи открытые участки между волнами и активируй контрольную точку у арены.',
    original: sourceUrl(maps, '4. Solitary Confinement'),
    sources: [
      source('Затопленный коридор и баллисты — Odealo', maps, 'Follow the outer wall where the waves crash'),
      source('Взаимодействие с баллистой — данные квеста', database, 'Use a Ballista'),
    ],
    terrain: [[[13, 112], [41, 78], [79, 60], [130, 64], [174, 43], [213, 51], [259, 28], [297, 44], [308, 88], [269, 107], [224, 100], [176, 119], [114, 112], [59, 144], [20, 142]]],
    rings: [[270, 70, 31]],
    tiles: [[229, 36, 16, 16], [290, 87, 15, 15]],
    routes: [{ tone: 'gold', width: 4, points: [[32, 126], [81, 94], [128, 87], [169, 69], [207, 76], [245, 68], [257, 70]] }],
    markers: [
      { at: [32, 126], tone: 'blue', cue: 'Стена, о которую бьются волны', target: 'Держись её направления. Затопленные камеры в стороне можно пропустить.', label: 'Вход' },
      { at: [207, 76], tone: 'gold', cue: 'Контрольная точка', target: 'Активируй перед входом к The Prisoner.', label: 'Арена' },
      { at: [270, 70], tone: 'red', cue: 'The Prisoner восстанавливает здоровье', target: 'Когда он станет неуязвим, используй баллисту у края арены, чтобы прервать восстановление.', label: 'The Prisoner' },
    ],
    tip: 'После боя поговори с [[The Hooded One]], если это указано в журнале, и вернись на корабль.',
  },
  'shrike-island': {
    title: 'Через гнездовья к арене наверху',
    caption: 'Следуй по основному проходу вдоль скал. У контрольной точки перед Corpse Nest проверь, нужен ли обрывок карты.',
    original: sourceUrl(maps, '9. Shrike Island'),
    sources: [
      source('Гнездовья, контрольная точка и Corpse Nest — Odealo', maps, 'The path climbs through a series of nesting grounds'),
      source('Как продолжить после Scourge of the Skies — Vtomes', checklist, 'Defeat Scourge of the Skies'),
    ],
    terrain: [[[15, 112], [37, 92], [79, 108], [113, 69], [147, 36], [180, 34], [205, 57], [248, 31], [289, 19], [307, 40], [300, 75], [249, 94], [209, 109], [170, 80], [143, 102], [107, 142], [64, 139], [25, 148]]],
    rings: [[165, 56, 20], [275, 46, 22]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 129], [68, 122], [99, 120], [136, 79], [164, 62], [206, 83], [242, 63], [264, 51]] },
      { tone: 'blue', dashed: true, points: [[139, 76], [121, 53], [109, 45]] },
    ],
    markers: [
      { at: [34, 129], tone: 'blue', cue: 'Начало подъёма вдоль скал', target: 'Держись широкого хода. Короткие петли часто ведут к добыче или возвращаются на тот же путь.', label: 'Вход' },
      { at: [165, 56], tone: 'green', cue: 'Corpse Nest у контрольной точки', target: 'Осмотри Impaled Karui ради Torn Map Piece, если собираешь карту.', label: 'Гнездо?' },
      { at: [278, 46], tone: 'red', cue: 'Scourge of the Skies', target: 'После победы проверь цель острова по журналу. Если здесь [[Matiki]], освободи его и поговори с ним.', label: 'Арена' },
    ],
  },
  'eye-hinekora': {
    title: 'После трёх испытаний загляни в The Silent Hall',
    caption: 'У Well of Passing поговори с [[Matiki]] и [[Navali]], затем загляни в колодец. Три испытания открывают развилку дальше.',
    original: sourceUrl(maps, '10. Eye of Hinekora'),
    sources: [
      source('Три теста и боковой проход к Navali’s Rest — Odealo', maps, 'After the third test, the route branches'),
      source('Колодец, испытания и бонус маны — PoE2DB', database, 'peer into the Well of Passing'),
    ],
    rings: [[31, 83, 17], [87, 83, 16], [136, 83, 16], [185, 83, 16]],
    tiles: [[242, 25, 66, 36], [242, 103, 66, 37]],
    routes: [
      { tone: 'gold', width: 4, points: [[31, 83], [84, 83], [137, 83], [183, 83], [218, 83], [246, 118], [264, 120]] },
      { tone: 'green', points: [[218, 83], [245, 42], [264, 42]] },
    ],
    markers: [
      { at: [31, 83], tone: 'blue', cue: 'Well of Passing', target: 'После диалогов с [[Matiki]] и [[Navali]] используй колодец. Дальше проходи испытания по порядку.', label: 'Колодец' },
      { at: [136, 83], tone: 'gold', cue: 'Kaom’s, Maata’s и Rakiata’s Tests of Mettle', target: 'Каждое испытание открывает следующий участок. После третьего проверь обе ветки.', label: '3 испытания' },
      { at: [276, 42], tone: 'green', cue: 'Navali’s Rest в The Silent Hall', target: 'Почти память у алтаря и закончи взаимодействие ради 5% увеличения максимума маны.', label: '+5% маны' },
      { at: [276, 122], tone: 'gold', cue: 'Halls of the Dead', target: 'Здесь начинается отдельная серия боёв за татуировки.', step: 'halls-dead', label: 'В залы' },
    ],
  },
  'halls-dead': {
    title: 'Три тотема и Yama по углам залов',
    caption: 'Обходи прямоугольник залов вдоль внешней стены. Углы дают три испытания и арену Yama. Углы на схеме условны.',
    original: sourceUrl(maps, '11. Halls of the Dead'),
    sources: [
      source('Четыре угла и Yama — Odealo', maps, 'a long rectangle'),
      source('Выборы у тотемов — Vtomes', checklist, 'Trade its blank tattoo at the Hinekora Totem'),
      source('Татуировки и Silver Coin — PoE2DB', database, 'loot the Silver Coin'),
    ],
    terrain: [[[23, 39], [294, 39], [294, 132], [23, 132]]],
    tiles: [[44, 56, 40, 26], [237, 55, 36, 26], [238, 93, 35, 25], [43, 94, 39, 25]],
    routes: [{ tone: 'gold', width: 4, points: [[15, 85], [55, 69], [151, 61], [251, 66], [254, 103], [148, 112], [67, 108]] }],
    markers: [
      { at: [63, 68], tone: 'green', cue: 'Tawhoa’s Test', target: 'После боя обменяй пустую татуировку у Hinekora Totem. Выбор между +5 Dexterity и +5% сопротивления молнии.', label: 'Tawhoa?' },
      { at: [254, 67], tone: 'green', cue: 'Tasalio’s Test', target: 'Выбери +5 Intelligence или +5% сопротивления холоду и используй татуировку.', label: 'Tasalio?' },
      { at: [254, 104], tone: 'green', cue: 'Ngamahu’s Test', target: 'Выбери +5 Strength или +5% сопротивления огню и используй татуировку.', label: 'Ngamahu?' },
      { at: [62, 106], tone: 'red', cue: 'Yama the White', target: 'Забери Silver Coin после победы и пройди в Trial of the Ancestors.', step: 'trial-ancestors', label: 'Yama?' },
    ],
    tip: 'Выбор каждой татуировки постоянный. Используй все три после обмена у тотемов.',
  },
  'trial-ancestors': {
    title: 'Обменяй Silver Coin на два пассивных очка',
    caption: 'После Yama возьми монету и пройди в Trial of the Ancestors. Оставшаяся часть квеста проходит через диалоги.',
    sources: [
      source('Монета, Navali, Hinekora и татуировка — данные квеста', ancestors, 'Tattoo of Hinekora'),
      source('Порядок действий и награда — Vtomes', checklist, 'Give the Silver Coin to Navali'),
    ],
    tiles: [[13, 66, 66, 50], [113, 50, 82, 50], [237, 30, 68, 50]],
    routes: [{ tone: 'gold', width: 4, points: [[45, 92], [103, 91], [152, 76], [212, 69], [255, 57]] }],
    markers: [
      { at: [45, 92], tone: 'blue', cue: 'Портал после Yama', target: 'Проверь, что подобрал Silver Coin, и войди с ней.', label: 'Монета' },
      { at: [154, 76], tone: 'gold', cue: '[[Navali]] и [[Hinekora]]', target: 'Отдай монету [[Navali]] и дослушай [[Hinekora]].', label: 'Диалоги' },
      { at: [271, 56], tone: 'green', cue: 'Tattoo of Hinekora', target: 'Активируй татуировку в инвентаре. После этого получишь +2 пассивных очка.', label: '+2 очка' },
    ],
  },
  'plunders-point': {
    title: 'Четыре обрывка для отдельного острова',
    caption: 'Проверь четыре места и отдай обрывки [[Makoru]]. По сюжету можно продолжить в Arastas, когда собраны части оружия.',
    sources: [
      source('Четыре обрывка и места находок — Odealo', maps, 'Four Torn Map Pieces'),
      source('Экспедиция и Deserted Post — Odealo', maps, 'Locate the Deserted Post'),
      source('Verisium Anvil через The Runeseeker — патчноут GGG', leaguePatch, 'The Verisium Anvil is now unlocked'),
    ],
    tiles: [[13, 8, 59, 30], [13, 46, 59, 30], [13, 84, 59, 30], [13, 122, 59, 30], [147, 55, 60, 50], [242, 55, 66, 50]],
    routes: [
      { tone: 'blue', points: [[58, 23], [108, 23], [120, 62], [147, 72]] },
      { tone: 'blue', points: [[58, 61], [112, 61], [147, 78]] },
      { tone: 'blue', points: [[58, 99], [112, 99], [147, 84]] },
      { tone: 'blue', points: [[58, 137], [108, 137], [120, 98], [147, 90]] },
      { tone: 'green', width: 4, points: [[198, 81], [223, 81], [259, 81]] },
    ],
    markers: [
      { at: [41, 23], tone: 'blue', cue: 'Kedge Bay', target: 'Dead Man’s Chest у Smuggler’s Stash.', step: 'kedge-bay' },
      { at: [41, 61], tone: 'blue', cue: 'Isle of Kin', target: 'Flayed Sailor в береговом кармане.', step: 'isle-of-kin' },
      { at: [41, 99], tone: 'blue', cue: 'Whakapanu Island', target: 'Petrified Pirate на берегу.', step: 'whakapanu' },
      { at: [41, 137], tone: 'blue', cue: 'Shrike Island', target: 'Impaled Karui у Corpse Nest. После четвёртого обрывка вернись к [[Makoru]].', step: 'shrike-island' },
      { at: [276, 81], tone: 'green', cue: 'The Runeseeker', target: 'Начни у Farrow в Kingsmarch. На острове пройди экспедицию с [[Dannig]] и заверши задание у Farrow в Deserted Post для Verisium Anvil.', label: 'Наковальня' },
    ],
    labels: [{ at: [178, 81], text: 'Makoru', tone: 'gold' }],
  },
  arastas: {
    title: 'Два колокола по разные стороны гребня',
    caption: 'После трёх частей оружия поговори с [[The Hooded One]] в Kingsmarch и отправляйся с [[Makoru]] в Arastas.',
    original: sourceUrl(maps, '14. Arastas'),
    sources: [
      source('Пропуск в Arastas и сюжетные действия — данные квеста', mainQuest, 'Travel to Arastas'),
      source('Гребень, колокола и совет против Torvian — Odealo', maps, 'the upper wall of the coastal ridge'),
      source('Валюта Morning Bell и Evening Bell — PoE2DB', database, 'The Morning Bell is located'),
    ],
    terrain: [[[13, 87], [38, 56], [98, 57], [143, 31], [223, 22], [290, 43], [308, 82], [268, 114], [209, 119], [161, 126], [85, 129], [33, 136]]],
    tiles: [[21, 78, 59, 37], [126, 37, 49, 27], [165, 98, 48, 26], [257, 58, 45, 36]],
    routes: [
      { tone: 'gold', width: 4, points: [[47, 96], [88, 87], [108, 61], [141, 51], [191, 56], [238, 66], [273, 74]] },
      { tone: 'green', dashed: true, points: [[152, 53], [165, 74], [186, 107], [234, 91], [252, 79]] },
    ],
    markers: [
      { at: [47, 96], tone: 'blue', cue: '[[Missionary Lorandis]] в начале', target: 'Следуй за ним в часовню, сломай барьер и переживи засаду. Затем выйди на гребень.', label: 'Часовня' },
      { at: [147, 51], tone: 'green', cue: 'Evening Bell у контрольной точки', target: 'Ищи со стороны стены на гребне. Позвони ради 3 Exalted Orbs.', label: '3 Exalted' },
      { at: [186, 111], tone: 'green', cue: 'Morning Bell на другой стороне', target: 'Проверь сторону площади примерно напротив Evening Bell. Позвони ради 3 Regal Orbs.', label: '3 Regal' },
      { at: [279, 76], tone: 'red', cue: 'Torvian, Hand of the Saviour', target: 'Вернись на главный путь к арене. За ней вход в The Excavation.', step: 'excavation', label: 'Torvian' },
    ],
    tip: 'Если жрецы мешают наносить урон, подведи бросок валуна Torvian к площадке жреца и уклонись от броска.',
  },
  excavation: {
    title: 'Две секции соединены центральным узлом',
    caption: 'Из первой секции иди к дальнему углу. Если выход упёрся в стену, проверь соседнюю стену до центрального прохода.',
    original: sourceUrl(maps, '15. The Excavation'),
    sources: [
      source('Две секции и контрольная точка — Odealo', maps, 'two large sections linked by a small central hub'),
      source('Benedictus, кузница и Rhodri — PoE2DB', database, 'to set sail to Ngakanu'),
      source('Сюжетные действия после боя — Vtomes', checklist, 'Enter the Excavated Site'),
    ],
    terrain: [
      [[15, 116], [20, 65], [93, 34], [128, 48], [142, 83], [106, 136], [57, 148]],
      [[177, 67], [216, 24], [265, 17], [301, 40], [306, 103], [273, 126], [211, 117]],
      [[137, 82], [161, 64], [182, 80], [161, 100]],
    ],
    rings: [[273, 51, 21]],
    routes: [
      { tone: 'gold', width: 4, points: [[38, 120], [75, 94], [93, 65], [123, 62], [155, 80], [190, 86], [236, 94], [268, 67]] },
      { tone: 'blue', dashed: true, points: [[190, 86], [195, 58], [222, 35], [253, 37]] },
    ],
    markers: [
      { at: [38, 120], tone: 'blue', cue: 'Первая секция раскопок', target: 'Ищи выход к центральному узлу у дальней стороны.', label: 'Вход' },
      { at: [160, 82], tone: 'green', cue: 'Узел с контрольной точкой', target: 'Активируй её и перейди во вторую секцию. Там проверь дальние стены.', label: 'Узел' },
      { at: [273, 51], tone: 'red', cue: 'Benedictus, First Herald of Utopia', target: 'После боя зайди в Excavated Site и досмотри сцену у Precursor Forge. Затем поговори с [[The Hooded One]].', label: 'Benedictus' },
    ],
    tip: 'В Kingsmarch заверши диалог с [[The Hooded One]] и поговори с [[Rhodri]], чтобы отправиться в Ngakanu.',
  },
  ngakanu: {
    title: 'Сдай плавник и ищи пролом за первым домом',
    caption: 'Сюжетный рейс ведёт сюда через [[Rhodri]]. В деревне пройди большое здание и ищи проход в ограде за ним.',
    original: sourceUrl(maps, '16. Ngakanu'),
    sources: [
      source('Проход в ограде и стена деревни — Odealo', maps, 'an opening in the fence just beyond it'),
      source('Kaom’s Lesson, Rakiata’s Lesson и поздняя сдача — Vtomes', checklist, 'Give Kaimana the Shark Fin'),
      source('Рейс с Rhodri — данные квеста', mainQuest, 'Pursue Tavakai to Ngakanu'),
    ],
    terrain: [[[18, 115], [33, 67], [103, 53], [161, 33], [217, 20], [293, 29], [307, 67], [286, 116], [222, 143], [162, 133], [100, 146], [54, 144]]],
    tiles: [[60, 87, 48, 35], [147, 87, 14, 39], [147, 44, 14, 27], [196, 75, 31, 22], [243, 59, 26, 22]],
    routes: [{ tone: 'gold', width: 4, points: [[29, 115], [81, 104], [122, 102], [144, 79], [166, 79], [206, 52], [244, 42], [272, 43]] }],
    markers: [
      { at: [30, 114], tone: 'green', cue: '[[Kaimana]] и Shark Fin', target: 'Если плавник уже у тебя, сдай его [[Kaimana]] и используй выбранный урок.', label: 'Kaimana' },
      { at: [151, 79], tone: 'blue', cue: 'Пролом за первым большим домом', target: 'После него держись внешней стены. Хижины в центре можно пропустить.', label: 'Пролом' },
      { at: [289, 43], tone: 'gold', cue: 'Вход в Heart of the Tribe', target: 'Ищи по внешнему краю деревни. Если пропустил [[Kaimana]], после Tavakai она будет у причала Kingsmarch.', step: 'heart-tribe', label: 'Выход' },
    ],
    tip: 'Kaom’s Lesson усиливает броню, уклонение и энергетический щит на 30%. Rakiata’s Lesson даёт другие эффекты для брони против стихий, Deflection и перезарядки щита.',
  },
  'heart-tribe': {
    title: 'К Tavakai через основной путь деревни',
    caption: 'Двигайся от входа вглубь по главному проходу. Если дошёл до контрольной точки бокового события, проверь противоположный путь.',
    original: sourceUrl(maps, '17. Heart of the Tribe'),
    sources: [
      source('Путь, Meeting House и подготовка — Odealo', maps, 'a Checkpoint beside a side encounter'),
      source('Фазы боя и финальный возврат — Vtomes', checklist, 'Follow Tavakai, the Fallen'),
      source('Диалоги в конце акта — PoE2DB', database, 'witness The Hooded One curing both'),
    ],
    tiles: [[13, 81, 55, 46], [97, 95, 46, 36], [169, 46, 55, 39], [246, 35, 64, 50]],
    rings: [[198, 66, 21], [279, 61, 24]],
    routes: [
      { tone: 'gold', width: 4, points: [[38, 106], [82, 84], [131, 69], [182, 66], [220, 66], [261, 61]] },
      { tone: 'blue', dashed: true, points: [[90, 82], [112, 98], [119, 111]] },
    ],
    markers: [
      { at: [38, 106], tone: 'blue', cue: 'Главный проход от входа', target: 'Загляни в Meeting House, если нужно обновить фласки или экипировку перед боссом.', label: 'Вход' },
      { at: [195, 66], tone: 'red', cue: 'Tavakai, the Chieftain', target: 'Не стой в эффекте тяжёлых атак. После первой фазы следуй за Tavakai, the Fallen к следующей арене.', label: 'Tavakai' },
      { at: [279, 61], tone: 'gold', cue: 'Tavakai, the Consumed', target: 'Дождись сцены с [[The Hooded One]], поговори с [[Tavakai]] и заверши диалог с [[The Hooded One]] в Kingsmarch.', label: 'Финал' },
    ],
  },
};
