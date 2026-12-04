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
    view: 'sequence',
    title: 'Вдоль реки к выходу',
    caption: 'Следуй вдоль реки. Оружие и большой сундук с камнем встретятся до босса.',
    sources: [
      ['Маршрут по берегу — PoE2DB', 'https://poe2db.tw/Act_1#:~:text=The%20Riverbank%20is%20where'],
      ['Прохождение первого акта от 1 декабря', 'https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies#:~:text=The%20Riverbank%3A%20The%20Bloated%20Miller'],
    ],
    markers: [
      { tone: 'green', cue: 'У раненого на берегу', target: 'Подбери и экипируй стартовое оружие.' },
      { tone: 'blue', cue: 'Большой сундук', target: 'Возьми камень и поставь умение на панель.' },
      { tone: 'red', cue: 'The Bloated Miller', target: 'Арена на пути вдоль реки.' },
      { tone: 'gold', cue: 'За ареной', target: 'Вход в Clearfell Encampment.' },
    ],
  },
  'clearfell-encampment': {
    view: 'sequence',
    title: 'Первый заход в город',
    caption: 'Забери награду у [[Renly]], затем поговори с [[Una]] перед выходом в Clearfell.',
    sources: [
      source('Первый визит в город — GuyThatDies', actGuide, 'Your First Town Visit'),
      source('Диалоги и выход — PoE2DB', actDatabase, 'Secrets in the Dark'),
    ],
    markers: [
      { tone: 'blue', cue: 'С реки', target: 'Войди в Clearfell Encampment.' },
      { tone: 'gold', cue: '[[Renly]]', target: 'Забери камень за победу над The Bloated Miller.' },
      { tone: 'green', cue: '[[Una]]', target: 'Начни Secrets in the Dark перед выходом.' },
      { tone: 'gold', cue: 'Выход из лагеря', target: 'Тебе нужен Clearfell.' },
    ],
  },
  clearfell: {
    view: 'landmarks',
    title: 'Ориентир к Beira и выходу',
    caption: 'Сверь положение The Grelwood на карте мира. Если он слева или справа от Clearfell, сначала обойди соответствующий край.',
    layoutNote: 'Костёр может быть с любой стороны зоны.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=The%20Campsite%20can%20appear%20on%20either%20side%20of%20the%20zone',
    sources: [
      ['Clearfell в прохождении от 1 декабря', 'https://mobalytics.gg/poe-2/guides/act-1-guide-guythatdies#:~:text=Frostblood%20Ritual'],
      ['Карта и варианты у Mobalytics', `${layoutGuide}#:~:text=Some%20new%20layouts%20for%20Clearfell`],
    ],
    markers: [
      { tone: 'green', cue: 'Вход из лагеря', target: 'Начни с края в сторону The Grelwood. Проверяй оранжевый свет у проходов.' },
      { tone: 'red', cue: 'Frostblood Ritual', target: 'В дальней части ищи лёд вокруг арены. Победи Beira и используй Head of the Winter Wolf.' },
      { tone: 'blue', cue: 'Лагерь с костром', target: 'Возьми камень умения, если лагерь по пути.' },
      { tone: 'gold', cue: 'Граница зоны', target: 'Продолжай искать проход в The Grelwood.' },
    ],
  },
  'mud-burrow': {
    view: 'sequence',
    title: 'Боковой заход за добычей',
    caption: 'После The Devourer возвращайся в Clearfell. Сюжетный выход ищи там.',
    sources: [
      source('Квест в Mud Burrow — PoE2DB', actDatabase, 'Find the Devourer in its Mud Burrow'),
      source('Когда пропускать — GuyThatDies', actGuide, 'Optional: The Devourer'),
    ],
    markers: [
      { tone: 'blue', cue: 'Вход из Clearfell', target: 'Можешь пропустить ответвление, если добыча не нужна.' },
      { tone: 'red', cue: 'The Devourer', target: 'Дополнительный камень умения. Для награды за квест поговори с [[Renly]].' },
    ],
  },
  grelwood: {
    view: 'landmarks',
    title: 'Три ориентира в лесу',
    caption: 'Ищи признаки местности. Река ведёт к The Red Vale, а светящиеся корни — к дереву с точкой перехода.',
    layoutNote: 'Положение ориентиров в лесу меняется.',
    original: `${layoutGuide}#35b7ed1f-b30f-4a13-8ae6-84afaa0a24af-the-grelwood-4`,
    sources: [
      ['Карта и скриншоты у Mobalytics', `${layoutGuide}#:~:text=Magical%20Glowing%20Roots`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=glowing%20roots`],
    ],
    markers: [
      { tone: 'blue', cue: 'Река', target: 'Держись реки, пока не найдёшь вход в The Red Vale.' },
      { tone: 'green', cue: 'Светящиеся корни', target: 'Следуй по ним к Tree of Souls. Возьми точку перехода рядом.' },
      { tone: 'gold', cue: 'Оранжевые грибы', target: 'Приведут к The Grim Tangle. Если нашёл его раньше, можешь активировать точку и вернуться.' },
    ],
  },
  'grelwood-seals': {
    view: 'sequence',
    title: 'Вернись к дереву с Runed Spikes',
    caption: 'Используй уже открытую точку у Tree of Souls. После печатей нужна [[Una]].',
    sources: [
      source('Печати, Una и корни — GuyThatDies', actGuide, 'Freeing the Hooded One'),
      source('Возвращение к дереву — PoE2DB', actDatabase, 'The three Runic Seals'),
    ],
    markers: [
      { tone: 'blue', cue: '[[Renly]] в Clearfell Encampment', target: 'Сдай Runed Girdles и забери Runed Spikes.' },
      { tone: 'green', cue: 'Tree of Souls', target: 'Вставь Runed Spikes в Runic Seals.' },
      { tone: 'gold', cue: '[[Una]] и The Grim Tangle', target: 'Поговори с [[Una]] в городе и призови её у корней, перекрывающих проход.' },
    ],
  },
  'red-vale': {
    view: 'landmarks',
    title: 'Проверь край, затем глубину за обелисками',
    caption: 'Найди три Obelisks of Rust. Начни с широкого обхода, оставляя внешний край видимым на миникарте.',
    layoutNote: 'Обелиски встречаются и у края, и в глубине зоны.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Some%20layouts%20place%20all%20three%20Obelisks',
    sources: [
      ['Варианты карты у Mobalytics', `${layoutGuide}#:~:text=Follow%20a%20general%20loop%20pattern`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=central%20island`],
      source('Три обелиска и The Rust King — GuyThatDies', actGuide, 'Obelisks of Rust to activate'),
    ],
    markers: [
      { tone: 'gold', cue: 'Края зоны', target: 'Ищи контрольные точки и проходы у периметра. У некоторых планировок этого обхода достаточно.' },
      { tone: 'blue', cue: 'Остался обелиск', target: 'Проверь ещё не раскрытую часть внутри обхода. Если у входа сразу видишь обелиск на выступе без чекпойнта, проверь центральный остров.' },
    ],
    tip: 'Последний обелиск вызывает The Rust King. По пути атакующему билду полезно открыть Refined Arms.',
  },
  'grim-tangle': {
    view: 'landmarks',
    title: 'Как найти выход к кладбищу',
    caption: 'На карте мира посмотри, с какой стороны от The Grim Tangle находится Cemetery of the Eternals.',
    layoutNote: 'Форма коридора и сторона выхода меняются.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Check%20the%20position%20of%20the%20Cemetery%20of%20the%20Eternals',
    sources: [
      ['Направление к кладбищу и варианты коридора', 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Check%20the%20position%20of%20the%20Cemetery%20of%20the%20Eternals'],
      ['Примеры планировок — Definitiv Guide', 'https://www.definitivguide.com/docs/PoE2/Act%201/Grim%20Tangle#variant-table'],
      source('Корни и следующий переход — GuyThatDies', actGuide, 'clear the roots with her help'),
      source('Прямой и спиральный варианты — заметки за ноябрь', speedrunNotes, 'either straight or spiral'),
    ],
    markers: [
      { tone: 'green', cue: 'Корни у входа', target: 'Призови [[Una]] и дождись прохода.' },
      { tone: 'gold', cue: 'Стена от входного чекпойнта', target: 'После корней иди вдоль неё в сторону кладбища и держись основного прохода.' },
    ],
    tip: 'The Rotten Druid можно пропустить. Остановись у него, если встретил по пути и нужен камень поддержки.',
  },
  cemetery: {
    view: 'landmarks',
    title: 'Две гробницы открывают ворота',
    caption: 'Обойди кладбище вдоль стены, оставляя ближайшую часть центра на миникарте. Проходи гробницы в порядке, в котором их нашёл.',
    layoutNote: 'Входы в гробницы могут быть у стены или немного в глубине.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Both%20entrances%20can%20appear%20along%20the%20outer%20walls',
    sources: [
      ['Карта и варианты у Mobalytics', `${layoutGuide}#:~:text=both%20the%20Tomb%20of%20the%20Consort`],
      ['Связи между зонами — PoE2DB', 'https://poe2db.tw/Act_1#:~:text=Memorial%20Gate'],
      source('Поиск вдоль края — заметки за ноябрь', speedrunNotes, 'loop around the outer perimeter'),
    ],
    markers: [
      { tone: 'blue', cue: 'Tomb of the Consort', target: 'У входа ищи контрольную точку. Asinia даёт одну часть ключа.' },
      { tone: 'blue', cue: 'Mausoleum of the Praetor', target: 'За второй частью ключа иди к Draven. Если возле стен входа не видно, проверь незакрытую часть внутри.' },
      { tone: 'green', cue: 'Обе части ключа', target: 'Откроют Memorial Gate у точки перехода.' },
    ],
  },
  'tomb-consort': {
    view: 'landmarks',
    title: 'Ищи Asinia по форме комнат',
    caption: 'Если у входа видишь небольшую нишу, сначала проверь стену с её стороны. Из тупика вернись к развилке и проверь путь вглубь.',
    layoutNote: 'Арена Asinia встречается у дальней стены и в глубине.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Look%20for%20a%20small%20recess%20or%20alcove',
    sources: [
      source('Asinia и Haunted Treasure — GuyThatDies', actGuide, 'Kill the ghost before you open the treasure'),
      source('Развилки — заметки за ноябрь', speedrunNotes, 'Check both fork paths'),
    ],
    markers: [
      { tone: 'gold', cue: 'Ниша рядом со входом', target: 'Проверь проход вдоль её стены. Большая комната или выемка после ровного коридора — повод осмотреть этот участок.' },
      { tone: 'blue', cue: 'Haunted Treasure, если встретишь', target: 'Сначала убей охраняющего призрака. Сундук можно оставить.' },
      { tone: 'red', cue: 'Asinia, the Praetor’s Consort', target: 'Забери часть ключа и вернись на кладбище.' },
    ],
  },
  mausoleum: {
    view: 'map',
    title: 'Круглая комната подсказывает направление',
    caption: 'Запомни угол входа. Через круглую комнату продолжай по той же диагонали к дальнему краю.',
    layoutNote: 'Угол входа может меняться. Пунктир показывает направление поиска.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=The%20diagonal%20route%20works%20on%20most%20recorded%20layouts',
    sources: [
      ['Карта и примеры у Mobalytics', `${layoutGuide}#:~:text=Wheel%20Tile`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=central%20circular%20tile`],
    ],
    terrain: [[[32, 31], [287, 31], [287, 132], [32, 132]]],
    rings: [[160, 81, 16]],
    routes: [
      { tone: 'gold', dashed: true, points: [[54, 115], [151, 85], [252, 49]] },
      { tone: 'blue', dashed: true, points: [[54, 111], [54, 53]] },
    ],
    labels: [{ at: [77, 50], text: 'Запасная сторона', tone: 'blue' }],
    markers: [
      { at: [54, 116], tone: 'blue', cue: 'Вход', target: 'Запомни свой угол входа. От него строй диагональ через круглую комнату.', label: 'Вход' },
      { at: [160, 81], tone: 'green', cue: 'Круглая комната', target: 'Ищи круглую комнату с четырьмя проходами. Мысленно продолжи линию от входа через её центр.', label: 'Круглая комната' },
      { at: [263, 46], tone: 'gold', cue: 'Дальний угол', target: 'Проверь его первым. Если круга или Draven там нет, посмотри другие углы.', label: 'Draven?' },
    ],
    tip: 'Встретил Forgotten Riches с рычагом? Можешь спуститься за камнем поддержки.',
  },
  'memorial-gate': {
    view: 'sequence',
    title: 'От точки перехода к [[Lachlann]]',
    caption: 'Вернись с двумя частями ключа. Ворота рядом с точкой перехода кладбища.',
    sources: [
      source('Обе части и Memorial Gate — PoE2DB', actDatabase, 'Memorial Gate'),
      source('Схема ворот — Mobalytics', layoutGuide, 'open the gates beside the Waypoint'),
      source('Возвращение к воротам — GuyThatDies', actGuide, 'Head back to the cemetery gate'),
    ],
    markers: [
      { tone: 'blue', cue: 'Точка перехода на кладбище', target: 'Возвращайся сюда с обеими частями.' },
      { tone: 'gold', cue: 'Memorial Gate', target: 'Открой ворота комплектом ключа.' },
      { tone: 'red', cue: 'Lachlann of Endless Lament', target: 'После победы продолжай в Hunting Grounds.' },
    ],
  },
  'hunting-grounds': {
    view: 'map',
    title: 'От входа обходи внешнюю стену',
    caption: 'Пройди вдоль внешней стены. Узнавай каждый ответвляющийся проход по своему признаку.',
    layoutNote: 'Порядок целей на краю может меняться.',
    original: `${layoutGuide}#250f36c7-25b5-4e44-a274-06201779b74d-hunting-grounds-10`,
    sources: [
      ['Карта, узкий проход и скриншоты — Lolcohol', `${layoutGuide}#250f36c7-25b5-4e44-a274-06201779b74d-hunting-grounds-10`],
      ['Расшифровка показа GGG, 2:08:28–2:09:13', 'https://www.twitchtranscripts.com/channel/pathofexile/2766483788#:~:text=For%20example%2C%20Hunting%20Grounds'],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=Crowbell%27s%20blood%20trail`],
      source('Обход вдоль стены — GuyThatDies', actGuide, 'Hug a wall and look for'),
    ],
    terrain: [[[36, 79], [72, 46], [144, 31], [227, 40], [278, 63], [291, 105], [256, 130], [165, 140], [75, 128], [36, 110]]],
    routes: [
      { tone: 'gold', points: [[51, 111], [43, 83], [76, 55], [144, 40], [224, 49], [269, 70], [281, 101], [253, 121], [167, 131]] },
    ],
    markers: [
      { at: [51, 111], tone: 'gold', cue: 'От входа', target: 'Проверяй углы и проёмы у внешней стены.', label: 'Вход' },
      { at: [227, 49], tone: 'red', cue: 'Туши и след крови', target: 'Кровь ведёт через узкий проход к арене The Crowbell.', label: 'The Crowbell' },
      { at: [277, 105], tone: 'green', cue: 'Саранча после ритуала', target: 'Заверши Dryadic Ritual и следуй за роем к Freythorn, если ещё ищешь вход.', label: 'Freythorn' },
      { at: [114, 47], tone: 'blue', cue: 'Указатель у дороги', target: 'По дороге выйдешь в Ogham Farmlands.', label: 'Farmlands' },
    ],
    tip: 'Нашёл Ogham Farmlands раньше? Активируй там точку перехода и вернись за Crowbell и Spirit в Freythorn.',
  },
  freythorn: {
    view: 'landmarks',
    title: 'От ритуала к ритуалу',
    caption: 'После каждого малого ритуала посмотри, в какую сторону уходит тёмный след. Так можно найти оставшиеся алтари.',
    layoutNote: 'Алтари могут встретиться и внутри зоны, и у края.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Freythorn%20has%20a%20relatively%20unpredictable%20layout',
    sources: [
      ['Схема и подсказка у Mobalytics', `${layoutGuide}#:~:text=pointing%20you%20to%20the%20next%20closest%20Ritual`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=dark%20trail%20leading%20out`],
      source('Тёмный след и три алтаря — GuyThatDies', actGuide, 'follow the trails of darkness'),
    ],
    markers: [
      { tone: 'green', cue: 'Первый встреченный алтарь', target: 'Заверши ритуал и посмотри на след.' },
      { tone: 'green', cue: 'Остальные малые алтари', target: 'Проверяй квадратные или прямоугольные площадки и ориентируйся по следу от завершённых ритуалов. Всего нужны три малых.' },
      { tone: 'gold', cue: 'Финальный алтарь', target: 'Активируй после трёх малых, победи The King in the Mists и используй Gembloom Skull.' },
    ],
  },
  'ogham-farmlands': {
    view: 'map',
    title: 'Как узнать дом [[Una]]',
    caption: 'Держись дороги. Телеги поперёк прохода и длинное строение — ориентиры к хижине [[Una]].',
    layoutNote: 'Расположение дороги меняется. Завал из телег встречается не всегда.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Follow%20the%20main%20dirt%20road%20from%20the%20entrance',
    sources: [
      ['Скриншот ориентира у Mobalytics', `${layoutGuide}#:~:text=behind%20a%20long%20hut`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=wagon%20barricade`],
      source('Дорога и вариант без заграждения — GuyThatDies', actGuide, 'Follow the main road until you reach a blockage'),
    ],
    tiles: [[120, 82, 78, 18]],
    routes: [
      { tone: 'gold', points: [[29, 115], [83, 115], [117, 113], [117, 69], [186, 69], [207, 82]] },
      { tone: 'blue', dashed: true, points: [[229, 88], [271, 88], [284, 68]] },
    ],
    markers: [
      { at: [93, 112], tone: 'blue', cue: 'Дорога упёрлась в телеги', target: 'Обойди длинное строение. Иногда дорога ведёт прямо к дому и телег нет.', label: 'Телеги' },
      { at: [218, 88], tone: 'gold', cue: 'Хижина за строением', target: 'Открой Una\'s Lute Box. Лютню можно сдать при следующем заходе в город.', label: 'Дом [[Una]]' },
      { at: [287, 61], tone: 'green', cue: 'Дальний край', target: 'Если дорога не довела до Ogham Village, выйди к противоположной стене и проверь её вдоль.', label: 'Выход' },
    ],
  },
  'ogham-village': {
    view: 'landmarks',
    title: 'Направление к боссу и мастерская у чекпойнта',
    caption: 'Посмотри, где на карте мира находится The Manor Ramparts. К The Executioner обычно ведёт северный край в ту сторону.',
    layoutNote: 'Мастерская бывает по обе стороны деревни.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Renly\'s%20Workshop%20can%20appear%20on%20either',
    sources: [
      source('Стена, точка перехода и мастерская — Lolcohol', layoutGuide, 'Hug the right'),
      source('Направление проверено в ноябрьском прохождении', speedrunNotes, 'north along the right wall'),
      source('Инструменты и освобождение Leitis — GuyThatDies', actGuide, 'Look for Renly'),
    ],
    markers: [
      { tone: 'gold', cue: 'Внешняя стена к арене', target: 'Держись края в сторону The Manor Ramparts. Если сначала нашёл арену, можешь вернуться за инструментами.' },
      { tone: 'blue', cue: 'Боковая комната с контрольной точкой', target: 'Ищи Smithing Tools у контрольной точки. Если со стороны босса мастерской нет, проверь другую сторону деревни.' },
      { tone: 'red', cue: 'Арена The Executioner', target: 'После боя освободи [[Leitis]]. Потом иди в The Manor Ramparts.' },
    ],
  },
  'manor-ramparts': {
    view: 'landmarks',
    title: 'Через крепостную стену к поместью',
    caption: 'От стартовой контрольной точки выбери направление вдоль стены. Если сразу упёрся в тупик, проверь другую сторону от старта.',
    layoutNote: 'Общий проход часто U-образный, его ориентация меняется.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=The%20Manor%20Ramparts%20follow%20a%20broad%20U%2Dshaped%20route',
    sources: [
      ['Варианты карты у Mobalytics', `${layoutGuide}#:~:text=U%2Dshaped%20pattern`],
      ['Заметки по прохождению за ноябрь', `${speedrunNotes}#:~:text=The%20Manor%20Ramparts`],
    ],
    markers: [
      { tone: 'gold', cue: 'Основной проход вдоль стены', target: 'После первого поворота держись основной тропы. Когда здание делит её надвое, более короткая ветка часто снова соединяется с маршрутом.' },
      { tone: 'blue', cue: 'The Gallows у внешней стены', target: 'Проверь виселицу ради камня поддержки, если он пригодится.' },
    ],
  },
  'ogham-manor': {
    view: 'sequence',
    title: 'Поместье по этажам',
    caption: 'Забери [[reward:постоянное здоровье]] у Candlemass на первом этаже. К Count Geonor ведёт лифт.',
    layoutNote: 'Лестницы могут быть по разным сторонам этажа.',
    original: 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-1-walkthrough#:~:text=Ogham%20Manor%20consists%20of%20three%20connected%20floors',
    sources: [
      source('Ориентиры по этажам — Lolcohol', layoutGuide, 'opposite direction from floor to floor'),
      source('Psalm of Madness и первый этаж — Vtomes', 'https://vtomes.com/poe2/guides/leveling-guide/', 'click the Psalm of Madness'),
      source('Candlemass и лифт у Geonor — GuyThatDies', actGuide, 'Take the elevator down'),
    ],
    markers: [
      { tone: 'gold', cue: 'Первый этаж · Psalm of Madness', target: 'Ищи часовню с колоннами у прохода. Забери награду Candlemass и проверь дальние комнаты за лестницей.' },
      { tone: 'blue', cue: 'Второй этаж · встречное направление', target: 'Обычно нужно двигаться в противоположном направлении относительно прошлого этажа. Найди мост и проверяй комнаты у дальней стены.' },
      { tone: 'red', cue: 'Третий этаж · лифт', target: 'Ищи мост к лифту и спускайся к Count Geonor.' },
    ],
  },
};
