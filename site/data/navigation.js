import { actTwoNavigation } from './act-2-navigation.js';
import { actThreeNavigation } from './act-3-navigation.js';
import { actFourNavigation } from './act-4-navigation.js';
import { source } from './source-link.js';

const layoutGuide = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-1';
const speedrunNotes = 'https://note.com/poe2_tyayura/n/n47039e452d2b?hl=en';
const actGuide = 'https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies';
const actDatabase = 'https://poe2db.tw/Act_1';

export const navigation = {
  ...actTwoNavigation,
  ...actThreeNavigation,
  ...actFourNavigation,
  riverbank: {
    title: 'Вдоль реки к выходу',
    caption: 'Следуй вдоль реки. Оружие и большой сундук с камнем встретятся до босса.',
    sources: [
      ['Маршрут по берегу — PoE2DB', 'https://poe2db.tw/Act_1#:~:text=The%20Riverbank%20is%20where'],
      ['Прохождение первого акта от 1 декабря', 'https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies#:~:text=The%20Riverbank%3A%20The%20Bloated%20Miller'],
    ],
    tiles: [[114, 52, 39, 31], [187, 49, 42, 41]],
    routes: [
      { tone: 'blue', arrow: false, points: [[12, 126], [56, 112], [95, 119], [136, 97], [178, 99], [232, 79], [277, 88], [308, 73]] },
      { tone: 'gold', points: [[22, 94], [64, 84], [87, 89], [130, 65], [167, 72], [205, 70], [243, 49], [278, 55]] },
    ],
    markers: [
      { at: [44, 89], tone: 'green', cue: 'У раненого на берегу', target: 'Подбери и экипируй стартовое оружие.', label: 'Старт' },
      { at: [134, 67], tone: 'blue', cue: 'Большой сундук', target: 'Возьми камень и поставь умение на панель.', label: 'Сундук' },
      { at: [210, 69], tone: 'red', cue: 'The Bloated Miller', target: 'Арена на пути вдоль реки.', label: 'Босс' },
      { at: [293, 55], tone: 'gold', cue: 'За ареной', target: 'Вход в Clearfell Encampment.', label: 'Город' },
    ],
  },
  'clearfell-encampment': {
    title: 'Первый заход в город',
    caption: 'Кого посетить и куда выходить. Порядок показан на схеме.',
    sources: [
      source('Первый визит в город — GuyThatDies', actGuide, 'Your First Town Visit'),
      source('Диалоги и выход — PoE2DB', actDatabase, 'Secrets in the Dark'),
    ],
    tiles: [[5, 53, 61, 54], [85, 53, 61, 54], [167, 53, 61, 54], [249, 53, 66, 54]],
    routes: [{ tone: 'gold', points: [[36, 80], [115, 80], [197, 80], [268, 80]] }],
    markers: [
      { at: [36, 80], tone: 'blue', cue: 'С реки', target: 'Войди в Clearfell Encampment.', label: 'Вход' },
      { at: [115, 80], tone: 'gold', cue: '[[Renly]]', target: 'Забери камень за победу над The Bloated Miller.', label: 'Renly' },
      { at: [197, 80], tone: 'green', cue: '[[Una]]', target: 'Начни Secrets in the Dark перед выходом.', label: 'Una' },
      { at: [282, 80], tone: 'gold', cue: 'Выход из лагеря', target: 'Тебе нужен Clearfell.', label: 'Выход' },
    ],
  },
  clearfell: {
    title: 'Ориентир к Beira и выходу',
    caption: 'Найди Frostblood Ritual ради Beira. Заметив лагерь с костром, можешь взять камень по пути.',
    original: `${layoutGuide}#77e27978-cc17-419e-b302-fc5ac253297f-clearfell-3`,
    sources: [
      ['Clearfell в прохождении от 1 декабря', 'https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies#:~:text=Frostblood%20Ritual'],
      ['Карта и варианты у Mobalytics', `${layoutGuide}#:~:text=Some%20new%20layouts%20for%20Clearfell`],
    ],
    terrain: [[[25, 123], [24, 67], [54, 33], [162, 19], [263, 24], [300, 60], [292, 122], [230, 147], [84, 146]]],
    rings: [[162, 68, 24]],
    routes: [
      { tone: 'gold', points: [[44, 130], [81, 113], [123, 95], [162, 81]] },
      { tone: 'gold', dashed: true, points: [[175, 69], [217, 50], [268, 43], [282, 41]] },
      { tone: 'blue', dashed: true, points: [[82, 113], [74, 80], [74, 56]] },
    ],
    markers: [
      { at: [44, 130], tone: 'green', cue: 'Вход из лагеря', target: 'Исследуй сторону открытой местности.' },
      { at: [162, 68], tone: 'red', cue: 'Frostblood Ritual', target: 'Убей Beira и используй выпавший Head of the Winter Wolf.', label: 'Beira' },
      { at: [74, 48], tone: 'blue', cue: 'Лагерь с костром', target: 'Возьми камень умения, если лагерь по пути.', label: 'Костёр' },
      { at: [291, 41], tone: 'gold', cue: 'Граница зоны', target: 'Продолжай искать проход в The Grelwood.', label: 'Выход' },
    ],
  },
  'mud-burrow': {
    title: 'Боковой заход за добычей',
    caption: 'После The Devourer возвращайся в Clearfell. Сюжетный выход ищи там.',
    sources: [
      source('Квест в Mud Burrow — PoE2DB', actDatabase, 'Find the Devourer in its Mud Burrow'),
      source('Когда пропускать — GuyThatDies', actGuide, 'Optional: The Devourer'),
    ],
    terrain: [[[15, 71], [47, 47], [94, 56], [132, 98], [162, 88], [171, 44], [223, 24], [281, 41], [306, 85], [285, 129], [223, 142], [167, 123], [119, 127], [70, 102], [22, 110]]],
    routes: [
      { tone: 'blue', points: [[36, 89], [84, 76], [124, 110], [165, 101], [193, 65], [236, 69]] },
      { tone: 'gold', dashed: true, points: [[249, 91], [202, 90], [163, 117], [119, 120], [80, 92], [49, 98]] },
    ],
    markers: [
      { at: [36, 89], tone: 'blue', cue: 'Вход из Clearfell', target: 'Можешь пропустить ответвление, если добыча не нужна.', label: 'Clearfell' },
      { at: [249, 73], tone: 'red', cue: 'The Devourer', target: 'Дополнительный камень умения. Для награды за квест поговори с [[Renly]].', label: 'Арена' },
    ],
  },
  grelwood: {
    title: 'Три ориентира в лесу',
    caption: 'Ищи признаки местности. Река ведёт к The Red Vale, а светящиеся корни — к дереву с точкой перехода.',
    original: `${layoutGuide}#35b7ed1f-b30f-4a13-8ae6-84afaa0a24af-the-grelwood-4`,
    sources: [
      ['Карта и скриншоты у Mobalytics', `${layoutGuide}#:~:text=Magical%20Glowing%20Roots`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=glowing%20roots`],
    ],
    terrain: [[[12, 90], [61, 49], [153, 12], [260, 31], [310, 71], [279, 128], [175, 152], [71, 139]]],
    routes: [
      { tone: 'blue', width: 6, points: [[42, 102], [69, 88], [101, 100], [131, 75], [171, 63], [217, 66], [254, 38]] },
      { tone: 'green', points: [[139, 108], [155, 94], [149, 68], [165, 48], [170, 32]] },
      { tone: 'green', arrow: false, points: [[149, 68], [128, 52], [128, 38]] },
      { tone: 'gold', dashed: true, points: [[196, 99], [213, 109], [242, 105], [264, 118], [275, 120]] },
    ],
    markers: [
      { at: [268, 29], tone: 'blue', cue: 'Река', target: 'Иди вверх по течению к The Red Vale.', label: 'Red Vale' },
      { at: [173, 23], tone: 'green', cue: 'Светящиеся корни', target: 'Следуй по ним к Tree of Souls. Возьми точку перехода рядом.', label: 'Дерево' },
      { at: [287, 120], tone: 'gold', cue: 'Оранжевые грибы', target: 'Приведут к The Grim Tangle. Если нашёл его раньше, можешь активировать точку и вернуться.', label: 'Grim Tangle' },
    ],
  },
  'grelwood-seals': {
    title: 'Вернись к дереву с Runed Spikes',
    caption: 'Используй уже открытую точку у Tree of Souls. После печатей нужна [[Una]].',
    sources: [
      source('Печати, Una и корни — GuyThatDies', actGuide, 'Freeing the Hooded One'),
      source('Возвращение к дереву — PoE2DB', actDatabase, 'The three Runic Seals'),
    ],
    rings: [[122, 56, 30]],
    tiles: [[210, 94, 58, 32]],
    routes: [{ tone: 'gold', points: [[32, 95], [71, 92], [111, 63], [133, 60], [170, 84], [208, 107], [232, 110]] }],
    markers: [
      { at: [32, 95], tone: 'blue', cue: '[[Renly]] в Clearfell Encampment', target: 'Сдай Runed Girdles и забери Runed Spikes.', label: 'Renly' },
      { at: [122, 56], tone: 'green', cue: 'Tree of Souls', target: 'Вставь Runed Spikes в Runic Seals.', label: 'Печати' },
      { at: [244, 110], tone: 'gold', cue: '[[Una]] и The Grim Tangle', target: 'Поговори с [[Una]] в городе и призови её у корней, перекрывающих проход.', label: 'Корни' },
    ],
  },
  'red-vale': {
    title: 'Периметр и остров с обелисками',
    caption: 'Ищи три Obelisks of Rust. Если после обхода не хватает обелиска, проверь остров у реки.',
    original: `${layoutGuide}#4a9e8c99-a6eb-4080-be7a-3dc8db26e934-the-red-vale-5`,
    sources: [
      ['Варианты карты у Mobalytics', `${layoutGuide}#:~:text=Follow%20a%20general%20loop%20pattern`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=central%20island`],
      source('Три обелиска и The Rust King — GuyThatDies', actGuide, 'Obelisks of Rust to activate'),
    ],
    terrain: [[[126, 45], [180, 42], [212, 73], [207, 104], [162, 120], [115, 108], [104, 76]]],
    routes: [
      { tone: 'gold', points: [[44, 125], [30, 94], [45, 43], [109, 22], [207, 28], [262, 49], [284, 91], [267, 121], [216, 138], [95, 138], [55, 132]] },
      { tone: 'blue', dashed: true, points: [[81, 112], [110, 87], [142, 86], [176, 69], [198, 69]] },
    ],
    markers: [
      { at: [44, 43], tone: 'gold', cue: 'Края зоны', target: 'Проверяй обелиски вдоль обхода. Позиции меняются.', label: 'Края' },
      { at: [163, 83], tone: 'blue', cue: 'Остров в центре', target: 'Если на выступе сразу нашёл обелиск без контрольной точки, начни с острова. Есть такой вариант карты.', label: 'Остров' },
    ],
    tip: 'Последний обелиск вызывает The Rust King. По пути атакующему билду полезно открыть Refined Arms.',
  },
  'grim-tangle': {
    title: 'От корней по открытому проходу',
    caption: 'Сначала попроси [[Una]] убрать корни. Дальше держись основного прохода, даже если он закручивается.',
    original: `${layoutGuide}#02479073-0b50-4277-a08e-1ad457bbad30-the-grim-tangle-6`,
    sources: [
      source('Корни и следующий переход — GuyThatDies', actGuide, 'clear the roots with her help'),
      source('Прямой и спиральный варианты — заметки за ноябрь', speedrunNotes, 'either straight or spiral'),
    ],
    routes: [
      { tone: 'gold', width: 5, points: [[26, 89], [71, 89], [104, 54], [153, 40], [228, 40], [270, 63], [268, 103], [227, 128], [128, 127], [136, 89], [187, 77]] },
    ],
    markers: [
      { at: [26, 89], tone: 'green', cue: 'Корни у входа', target: 'Призови [[Una]] и дождись прохода.', label: 'Вход' },
      { at: [270, 94], tone: 'gold', cue: 'Основной проход', target: 'На схеме спиральный вариант. На прямом участке правило то же.', label: 'Проход' },
      { at: [202, 75], tone: 'blue', cue: 'Выход', target: 'Продолжай в Cemetery of the Eternals.', label: 'Выход' },
    ],
    tip: 'The Rotten Druid можно пропустить. Остановись у него, если встретил по пути и нужен камень поддержки.',
  },
  cemetery: {
    title: 'Две гробницы открывают ворота',
    caption: 'Сначала проверь стены кладбища. Проходи первую найденную гробницу, затем ищи вторую. Их положение условное.',
    original: `${layoutGuide}#789c0342-96e6-402e-8a53-6f77672f9152-cemetery-of-the-eternals-7`,
    sources: [
      ['Карта и варианты у Mobalytics', `${layoutGuide}#:~:text=both%20the%20Tomb%20of%20the%20Consort`],
      ['Связи между зонами — PoE2DB', 'https://poe2db.tw/Act_1#:~:text=Memorial%20Gate'],
      source('Поиск вдоль края — заметки за ноябрь', speedrunNotes, 'loop around the outer perimeter'),
    ],
    terrain: [[[17, 72], [76, 30], [159, 17], [244, 29], [303, 76], [277, 116], [212, 144], [116, 146], [48, 123]]],
    routes: [
      { tone: 'gold', points: [[42, 98], [39, 77], [83, 46], [154, 33], [230, 43], [267, 70]] },
      { tone: 'gold', dashed: true, points: [[42, 98], [85, 126], [157, 131], [232, 118], [266, 92]] },
    ],
    markers: [
      { at: [154, 33], tone: 'blue', cue: 'Tomb of the Consort', target: 'Часть ключа у Asinia. Место входа может меняться.', label: 'Гробница' },
      { at: [157, 131], tone: 'blue', cue: 'Mausoleum of the Praetor', target: 'Часть ключа у Draven. Если стены обошёл, проверь центр.', label: 'Мавзолей' },
      { at: [278, 80], tone: 'green', cue: 'Обе части ключа', target: 'Откроют Memorial Gate у точки перехода.', label: 'Ворота' },
    ],
  },
  'tomb-consort': {
    title: 'Две ветви гробницы',
    caption: 'У Asinia нет надёжно подтверждённой стороны карты. Проверяй открытые развилки.',
    original: `${layoutGuide}#fb5cc686-d24b-44fa-903d-321a8d40d005-tomb-of-the-consort-9`,
    sources: [
      source('Asinia и Haunted Treasure — GuyThatDies', actGuide, 'Kill the ghost before you open the treasure'),
      source('Развилки — заметки за ноябрь', speedrunNotes, 'Check both fork paths'),
    ],
    tiles: [[14, 67, 52, 31], [127, 21, 70, 38], [127, 106, 70, 38], [245, 47, 59, 67]],
    routes: [
      { tone: 'gold', points: [[38, 82], [95, 82], [95, 40], [162, 40], [224, 40], [259, 68]] },
      { tone: 'blue', dashed: true, points: [[95, 82], [95, 124], [148, 124]] },
    ],
    markers: [
      { at: [95, 82], tone: 'gold', cue: 'Развилка', target: 'Проверь вторую ветвь, если первая закончилась тупиком.', label: 'Развилка' },
      { at: [162, 124], tone: 'blue', cue: 'Haunted Treasure, если встретишь', target: 'Сначала убей охраняющего призрака. Сундук можно оставить.', label: 'Сундук?' },
      { at: [276, 81], tone: 'red', cue: 'Asinia, the Praetor’s Consort', target: 'Забери часть ключа и вернись на кладбище.', label: 'Asinia' },
    ],
  },
  mausoleum: {
    title: 'Круглая комната подсказывает направление',
    caption: 'Запомни угол входа. Через круглую комнату продолжай по той же диагонали к дальнему краю.',
    original: `${layoutGuide}#0e33b64a-739e-496b-b7d0-611b3ca14cb0-mausoleum-of-the-praetor-8`,
    sources: [
      ['Карта и примеры у Mobalytics', `${layoutGuide}#:~:text=Wheel%20Tile`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=central%20circular%20tile`],
    ],
    terrain: [[[24, 17], [291, 17], [291, 142], [24, 142]]],
    tiles: [[30, 27, 56, 34], [235, 27, 56, 34], [30, 99, 56, 34], [235, 99, 56, 34]],
    rings: [[160, 80, 23]],
    routes: [
      { tone: 'gold', dashed: true, points: [[58, 116], [125, 93], [160, 80], [230, 52], [252, 46]] },
    ],
    markers: [
      { at: [58, 116], tone: 'blue', cue: 'Вход', target: 'На схеме он снизу слева. В твоей карте угол может быть другим.', label: 'Вход' },
      { at: [160, 80], tone: 'green', cue: 'Круглая комната', target: 'Используй её как середину диагонали.', label: 'Круглая комната' },
      { at: [268, 43], tone: 'gold', cue: 'Дальний угол', target: 'Проверь его первым. Если круга или Draven там нет, посмотри другие углы.', label: 'Draven?' },
    ],
    tip: 'Встретил Forgotten Riches с рычагом? Можешь спуститься за камнем поддержки.',
  },
  'memorial-gate': {
    title: 'От точки перехода к [[Lachlann]]',
    caption: 'Вернись с двумя частями ключа. Ворота рядом с точкой перехода кладбища.',
    sources: [
      source('Обе части и Memorial Gate — PoE2DB', actDatabase, 'Memorial Gate'),
      source('Схема ворот — Mobalytics', layoutGuide, 'open the gates beside the Waypoint'),
      source('Возвращение к воротам — GuyThatDies', actGuide, 'Head back to the cemetery gate'),
    ],
    tiles: [[24, 55, 55, 54], [119, 54, 40, 54], [188, 46, 66, 70]],
    routes: [{ tone: 'gold', points: [[51, 82], [136, 82], [222, 81], [279, 81]] }],
    markers: [
      { at: [51, 82], tone: 'blue', cue: 'Точка перехода на кладбище', target: 'Возвращайся сюда с обеими частями.', label: 'Точка перехода' },
      { at: [140, 82], tone: 'gold', cue: 'Memorial Gate', target: 'Открой ворота комплектом ключа.', label: 'Ворота' },
      { at: [219, 82], tone: 'red', cue: 'Lachlann of Endless Lament', target: 'После победы продолжай в Hunting Grounds.', label: 'Lachlann' },
    ],
  },
  'hunting-grounds': {
    title: 'От входа обходи внешнюю стену',
    caption: 'Пример обхода. Выходы и арена могут меняться местами.',
    original: `${layoutGuide}#250f36c7-25b5-4e44-a274-06201779b74d-hunting-grounds-10`,
    sources: [
      ['Карта, узкий проход и скриншоты — Lolcohol', `${layoutGuide}#250f36c7-25b5-4e44-a274-06201779b74d-hunting-grounds-10`],
      ['Расшифровка показа GGG, 2:08:28–2:09:13', 'https://www.twitchtranscripts.com/channel/pathofexile/2766483788#:~:text=For%20example%2C%20Hunting%20Grounds'],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=Crowbell%27s%20blood%20trail`],
      source('Обход вдоль стены — GuyThatDies', actGuide, 'Hug a wall and look for'),
    ],
    terrain: [
      [[14, 84], [57, 45], [120, 12], [195, 16], [275, 41], [307, 91], [275, 125], [219, 144], [130, 147], [63, 132]],
      [[205, 65], [212, 52], [210, 37], [214, 24], [229, 17], [246, 19], [257, 29], [254, 43], [233, 51], [220, 58], [214, 67]],
    ],
    rings: [[149, 83, 18]],
    routes: [
      { tone: 'gold', width: 4, points: [[48, 113], [29, 83], [67, 54], [123, 29], [181, 33], [238, 53], [278, 62], [292, 94], [265, 118], [226, 129], [186, 135]] },
      { tone: 'red', dashed: true, points: [[173, 66], [193, 65], [209, 62], [216, 50], [226, 42]] },
      { tone: 'green', dashed: true, points: [[158, 91], [181, 105], [218, 106], [245, 119], [255, 122]] },
      { tone: 'blue', points: [[81, 64], [91, 49], [109, 37]] },
    ],
    markers: [
      { at: [48, 113], tone: 'gold', cue: 'От входа', target: 'Проверяй углы и проёмы у внешней стены.', label: 'Вход' },
      { at: [234, 34], tone: 'red', cue: 'Туши и след крови', target: 'Кровь ведёт через узкий проход к арене The Crowbell.', label: 'The Crowbell' },
      { at: [264, 125], tone: 'green', cue: 'Саранча после ритуала', target: 'Заверши Dryadic Ritual и следуй за роем к Freythorn, если ещё ищешь вход.', label: 'Freythorn' },
      { at: [124, 29], tone: 'blue', cue: 'Указатель у дороги', target: 'По дороге выйдешь в Ogham Farmlands.', label: 'Farmlands' },
    ],
    labels: [{ at: [149, 83], text: 'Ритуал', tone: 'green' }],
    tip: 'Нашёл Ogham Farmlands раньше? Активируй там точку перехода и вернись за Crowbell и Spirit в Freythorn.',
  },
  freythorn: {
    title: 'От ритуала к ритуалу',
    caption: 'После каждого малого ритуала посмотри, в какую сторону уходит тёмный след. Так можно найти оставшиеся алтари.',
    original: `${layoutGuide}#f1c6e4a7-e254-488e-b6ca-8096130882c0-freythorn-11`,
    sources: [
      ['Схема и подсказка у Mobalytics', `${layoutGuide}#:~:text=pointing%20you%20to%20the%20next%20closest%20Ritual`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=dark%20trail%20leading%20out`],
      source('Тёмный след и три алтаря — GuyThatDies', actGuide, 'follow the trails of darkness'),
    ],
    tiles: [[16, 58, 54, 48], [92, 29, 48, 44], [159, 86, 48, 44], [242, 49, 62, 60]],
    routes: [
      { tone: 'green', dashed: true, points: [[43, 82], [85, 82], [111, 57]] },
      { tone: 'green', dashed: true, points: [[116, 51], [149, 51], [149, 108], [178, 108]] },
      { tone: 'gold', points: [[183, 108], [222, 108], [253, 82]] },
    ],
    markers: [
      { at: [43, 82], tone: 'green', cue: 'Первый встреченный алтарь', target: 'Заверши ритуал и посмотри на след.', label: 'Алтарь' },
      { at: [116, 51], tone: 'green', cue: 'Остальные малые алтари', target: 'На карте они могут оказаться в любом порядке. Нужно закончить три.', label: 'Алтарь' },
      { at: [274, 79], tone: 'gold', cue: 'Финальный алтарь', target: 'Активируй после трёх малых, победи The King in the Mists и используй Gembloom Skull.', label: 'Финальный' },
    ],
    labels: [{ at: [183, 108], text: 'Алтарь', tone: 'green' }],
  },
  'ogham-farmlands': {
    title: 'Как узнать дом [[Una]]',
    caption: 'Держись дороги. Телеги поперёк прохода и длинное строение — ориентиры к хижине [[Una]].',
    original: `${layoutGuide}#f396128c-5a03-4bb1-8999-6667628e8f54-ogham-farmlands-12`,
    sources: [
      ['Скриншот ориентира у Mobalytics', `${layoutGuide}#:~:text=behind%20a%20long%20hut`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=wagon%20barricade`],
      source('Дорога и вариант без заграждения — GuyThatDies', actGuide, 'Follow the main road until you reach a blockage'),
    ],
    terrain: [[[16, 114], [46, 55], [101, 34], [209, 22], [287, 44], [304, 116], [242, 144], [58, 145]]],
    tiles: [[85, 64, 115, 31], [116, 105, 23, 13], [146, 108, 23, 13], [176, 104, 23, 13], [204, 22, 53, 36]],
    routes: [
      { tone: 'gold', width: 5, points: [[19, 126], [61, 121], [65, 57], [111, 42], [181, 43], [214, 39]] },
      { tone: 'blue', dashed: true, points: [[239, 45], [270, 63], [280, 92], [294, 95]] },
    ],
    markers: [
      { at: [149, 112], tone: 'blue', cue: 'Дорога упёрлась в телеги', target: 'Обойди длинное строение. Иногда дорога ведёт прямо к дому и телег нет.', label: 'Телеги' },
      { at: [229, 39], tone: 'gold', cue: 'Хижина за строением', target: "Открой Una's Lute Box. Лютню можно сдать при следующем заходе в город.", label: 'Дом Una' },
      { at: [304, 95], tone: 'green', cue: 'Дальний край', target: 'После дома продолжай к выходу в Ogham Village.', label: 'Выход' },
    ],
  },
  'ogham-village': {
    title: 'Правая стена к боссу, мастерская у контрольной точки',
    caption: 'От входа держись правой стены по ходу движения. Мастерскую проверь до боя с The Executioner.',
    original: `${layoutGuide}#95795b4d-6880-4579-9a8e-7f85424734c0-ogham-village-13`,
    sources: [
      source('Стена, точка перехода и мастерская — Lolcohol', layoutGuide, 'Hug the right'),
      source('Направление проверено в ноябрьском прохождении', speedrunNotes, 'north along the right wall'),
      source('Инструменты и освобождение Leitis — GuyThatDies', actGuide, 'Look for Renly'),
    ],
    terrain: [[[28, 100], [54, 31], [102, 17], [250, 18], [300, 44], [305, 104], [269, 143], [63, 139]]],
    tiles: [[69, 87, 44, 35], [195, 59, 43, 29], [233, 18, 53, 34]],
    routes: [
      { tone: 'gold', width: 4, points: [[37, 124], [93, 132], [204, 131], [263, 115], [285, 79], [275, 51], [254, 38]] },
      { tone: 'blue', dashed: true, points: [[218, 76], [171, 71], [129, 81], [99, 101]] },
    ],
    markers: [
      { at: [37, 124], tone: 'gold', cue: 'Вход', target: 'Смотри вглубь деревни и оставляй внешнюю стену справа.', label: 'Вход' },
      { at: [94, 104], tone: 'blue', cue: 'Боковая комната с контрольной точкой', target: 'Здесь ищи Smithing Tools. Если прошёл мимо, от точки перехода проверь левую стену в сторону входа.', label: 'Мастерская' },
      { at: [253, 36], tone: 'red', cue: 'Арена The Executioner', target: 'После боя освободи [[Leitis]]. Потом иди в The Manor Ramparts.', label: 'Executioner' },
    ],
    labels: [{ at: [215, 73], text: 'Точка перехода', tone: 'blue' }],
  },
  'manor-ramparts': {
    title: 'Обход стены к поместью',
    caption: 'Держись внешней стены. Если первый проход быстро упирается в тупик, развернись и обойди с другой стороны.',
    original: `${layoutGuide}#489a3064-ec8b-451a-9b4d-5a9e46d8be45-the-manor-ramparts-14`,
    sources: [
      ['Варианты карты у Mobalytics', `${layoutGuide}#:~:text=U%2Dshaped%20pattern`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=The%20Manor%20Ramparts`],
    ],
    tiles: [[53, 47, 76, 58], [191, 47, 76, 58]],
    routes: [
      { tone: 'gold', width: 4, points: [[33, 43], [33, 123], [147, 123], [147, 55]] },
      { tone: 'blue', width: 4, points: [[285, 120], [285, 31], [174, 31], [174, 100]] },
    ],
    markers: [
      { at: [33, 43], tone: 'gold', cue: 'Проход открывается вдоль стены', target: 'Следуй за поворотом к дальней стороне.', label: 'Вход' },
      { at: [285, 120], tone: 'blue', cue: 'Зеркальный вариант', target: 'Та же логика обхода. Сторона входа и положение виселицы могут меняться.', label: 'Вход' },
    ],
    labels: [
      { at: [147, 48], text: 'Выход', tone: 'gold' },
      { at: [174, 109], text: 'Выход', tone: 'blue' },
    ],
    tip: 'Если по пути видишь The Gallows, проверь виселицу ради камня поддержки.',
  },
  'ogham-manor': {
    title: 'Поместье по этажам',
    caption: 'Забери постоянное здоровье у Candlemass на первом этаже. К Count Geonor ведёт лифт.',
    original: `${layoutGuide}#c560ac5b-2318-4ac7-b459-786740b771a2-the-ogham-manor-first-floor-15`,
    sources: [
      source('Ориентиры по этажам — Lolcohol', layoutGuide, 'opposite direction from floor to floor'),
      source('Psalm of Madness и первый этаж — Vtomes', 'https://vtomes.com/poe2/guides/leveling-guide/', 'click the Psalm of Madness'),
      source('Candlemass и лифт у Geonor — GuyThatDies', actGuide, 'Take the elevator down'),
    ],
    tiles: [[22, 22, 273, 32], [22, 65, 273, 32], [22, 108, 273, 32]],
    routes: [
      { tone: 'gold', points: [[51, 37], [153, 37], [263, 37], [269, 66]] },
      { tone: 'blue', points: [[269, 80], [172, 80], [63, 80], [49, 109]] },
      { tone: 'gold', points: [[49, 123], [149, 123], [227, 123]] },
    ],
    markers: [
      { at: [153, 37], tone: 'gold', cue: 'Первый этаж · Psalm of Madness', target: 'Активируй его, победи Candlemass и используй награду. Дальше ищи лестницу.', label: 'Candlemass' },
      { at: [138, 80], tone: 'blue', cue: 'Второй этаж · встречное направление', target: 'Ищи путь к следующей лестнице. Направление может быть зеркальным.', label: 'К лестнице' },
      { at: [240, 123], tone: 'red', cue: 'Третий этаж · лифт', target: 'Ищи мост к лифту и спускайся к Count Geonor.', label: 'Лифт' },
    ],
  },
};
