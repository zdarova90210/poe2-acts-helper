import { source, sourceUrl } from './source-link.js';

const maps = 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-3-walkthrough';
const layouts = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-3';
const database = 'https://poe2db.tw/us/Act_3';
const quest = 'https://poe2db.tw/us/Legacy_of_the_Vaal';
const layoutPatch = 'https://www.pathofexile.com/forum/view-thread/3932540';
const trialPatch = 'https://www.pathofexile.com/forum/view-thread/4000864';

export const actThreeNavigation = {
  'sandswept-marsh': {
    view: 'map',
    title: 'Лагерь и выход ищи в двух дальних углах',
    caption: 'За узким болотом начинается широкий участок джунглей. Там ищи Orok Campfire и вход в Ziggurat Encampment по краям.',
    layoutNote: 'Два ориентира обычно в дальних углах. Костёр и город могут поменяться местами.',
    original: sourceUrl(maps, '1. Sandswept Marsh'),
    sources: [
      source('Болото, джунгли и расположение лагеря — Odealo', maps, 'opposite corners of the final jungle section'),
      source('Lesser Jeweller’s Orb и путь к городу — Mobalytics', layouts, 'Lesser Jeweller'),
    ],
    tiles: [[23, 61, 99, 46], [122, 26, 162, 108]],
    routes: [
      { tone: 'gold', points: [[42, 86], [141, 86], [217, 61]] },
      { tone: 'blue', dashed: true, points: [[248, 51], [270, 51], [270, 109], [251, 109]] },
    ],
    markers: [
      { at: [45, 86], tone: 'blue', cue: 'Узкий проход от поселения', target: 'Держи общее направление, пока болото не сменится широкими джунглями.', label: 'Болото' },
      { at: [244, 50], tone: 'green', cue: 'Orok Campfire', target: 'Ищи лагерь в одном из дальних углов лесной части. Победи охрану и открой тайник ради Lesser Jeweller’s Orb.', label: 'Костёр?' },
      { at: [244, 110], tone: 'gold', cue: 'Вход в Ziggurat Encampment', target: 'Если нашёл город первым, пройди по дальнему краю к другому углу за лагерем. Стороны могут меняться.', label: 'Город?' },
    ],
  },
  'ziggurat-encampment': {
    view: 'sequence',
    title: 'Первый заход в город и возвращение после каналов',
    caption: 'Для начала похода нужен выход в Jungle Ruins. Нижняя лестница пригодится после осушения каналов.',
    sources: [
      source('Диалоги при первом визите — Odealo', maps, 'Upon reaching the Ziggurat Encampment'),
      source('Лестница к Alva после осушения — данные квеста', quest, 'go down the southwestern stairs'),
    ],
    markers: [
      { tone: 'blue', cue: 'Со стороны Sandswept Marsh', target: 'Активируй путевую точку в лагере.' },
      { tone: 'green', cue: 'Первый визит', target: 'Поговори с [[Alva]], [[Oswald]] и [[The Hooded One]]. Если фласка не справляется, проверь ассортимент [[Servi]].' },
      { tone: 'gold', cue: 'Jungle Ruins', target: 'По этому выходу продолжай сразу после диалогов.', step: 'jungle-ruins' },
      { tone: 'blue', cue: 'Нижняя лестница', target: 'Спустись к [[Alva]], когда закончишь с The Matlan Waterways.', step: 'drowned-city' },
    ],
  },
  'jungle-ruins': {
    view: 'landmarks',
    title: 'В центре — Silverfist, за змеями — склеп',
    caption: 'В джунглях удобно искать цели по признакам. Их положение относительно друг друга меняется.',
    layoutNote: 'Положение лагеря, выходов и арены относительно друг друга меняется.',
    original: sourceUrl(maps, '2. Jungle Ruins'),
    sources: [
      source('Центральная арена, змеи и указатель в лагере — Odealo', maps, 'central portion of the jungle'),
      source('Указания Gwendolyn Albright — Odealo', maps, 'Speak to Gwendolyn Albright'),
      source('Stone Altar для сюжета — данные квеста', quest, 'Ask Alva for advice'),
    ],
    markers: [
      { tone: 'blue', cue: 'Путевая точка и Stone Altar', target: 'Активируй путевую точку. Если найдёшь Stone Altar, поговори с [[Alva]] и запомни место для возврата.' },
      { tone: 'red', cue: 'Арена в глубине джунглей', target: 'Победи Mighty Silverfist и используй Book of Specialisation ради [[reward:+2 очков]].' },
      { tone: 'blue', cue: 'Змеи на земле', target: 'Проследи, куда они ползут. Этот след помогает найти вход в The Venom Crypts.', step: 'venom-crypts' },
      { tone: 'green', cue: 'Troubled Camp', target: 'Если найдёшь лагерь, спроси [[Gwendolyn Albright]]. Она может показать вход в Infested Barrens на миникарте.', step: 'infested-barrens' },
    ],
  },
  'venom-crypts': {
    view: 'landmarks',
    title: 'Ищи тело в Den of the Serpent Priestess',
    caption: 'В склепе много коротких тупиков. Появление групп Orok может подсказать, что ты приблизился к квестовой комнате.',
    layoutNote: 'Развилки меняются. Ориентир к квестовой комнате — группы Orok.',
    original: sourceUrl(maps, '3. The Venom Crypts'),
    sources: [
      source('Форма входа, Orok и тело — Odealo', maps, 'humanoid Orok enemies'),
      source('Выбор у Servi — данные квеста The Slithering Dead', 'https://poe2db.tw/us/The_Slithering_Dead', 'Venom Draught of Stone'),
      source('Значения трёх бонусов и постоянный выбор — Odealo', maps, 'Which Venom Draught Should You Choose'),
    ],
    markers: [
      { tone: 'blue', cue: 'Комната на входе', target: 'Начинай с открытого прохода и отмечай развилки. Если ветка быстро упёрлась в тупик, вернись и проверь другую.' },
      { tone: 'green', cue: 'Группы Orok', target: 'Проверь ближайшие комнаты, где встречаются эти противники.' },
      { tone: 'gold', cue: 'Den of the Serpent Priestess', target: 'Осмотри тело и возьми Corpse-snake Venom. Можно сдать [[Servi]] при следующем визите в город.' },
      { tone: 'blue', cue: 'Второй выход', target: 'Если встретишь его, он выводит в Jungle Ruins ближе к Infested Barrens.' },
    ],
    tip: 'Выбор у [[Servi]] окончательный. Stone даёт [[reward:+25% к порогу оглушения]], Veil — [[reward:+30% к порогу стихийных состояний]], Clarity — [[reward:+25% к скорости регенерации маны]].',
  },
  'infested-barrens': {
    view: 'sequence',
    title: 'Когда лес сменится гнёздами, держись края',
    caption: 'От лесной части двигайся к открытому участку с крупными гнёздами. Ищи широкий выход по его внешнему краю.',
    layoutNote: 'Ищи выход у внешнего края участка с гнёздами.',
    original: sourceUrl(maps, '4. Infested Barrens'),
    sources: [
      source('Граница гнёзд и переход — Odealo', maps, 'Once you reach the hive section'),
      source('Переход к Chimeral Wetlands — прохождение 0.5.5', 'https://pathofexile.gg/campaign/', 'Chimeral Wetlands'),
    ],
    markers: [
      { tone: 'blue', cue: 'Лесная часть', target: 'Продолжай от входа до смены местности.' },
      { tone: 'green', cue: 'Крупные гнёзда на открытом грунте', target: 'Обходи этот участок вдоль стены. В центральных карманах легко потерять время.' },
      { tone: 'gold', cue: 'Широкий проход', target: 'Ищи переход в Chimeral Wetlands по этому краю.' },
    ],
  },
  'chimeral-wetlands': {
    view: 'landmarks',
    title: 'У края ищи храмовую лестницу и арену химеры',
    caption: 'Проверяй внешний край. Положение двух целей меняется, поэтому узнавай их по подходу.',
    layoutNote: 'Положение храма и арены меняется. Узнавай их по подходу.',
    original: sourceUrl(maps, '5. Chimeral Wetlands'),
    sources: [
      source('Лестница храма, арена и блоки колонн — Odealo', maps, 'large Vaal structure and staircase'),
      source('Переход за ареной — Odealo', maps, 'enter Jiquani'),
    ],
    markers: [
      { tone: 'blue', cue: 'Начни с внешнего края', target: 'Запоминай широкие руины и выходы с контрольной точкой.' },
      { tone: 'blue', cue: 'Большая лестница у руин Ваал', target: 'Это The Temple of Chaos. Зайди внутрь и активируй путевую точку, если встретишь его по пути.', step: 'trial-chaos' },
      { tone: 'red', cue: 'Xyclucian, the Chimera', target: 'Если химера забралась на колонну, разбей колонну. После боя забери Chimeral Inscribed Ultimatum.' },
      { tone: 'gold', cue: 'Выход за ареной', target: 'Продолжай в Jiquani’s Machinarium. К испытанию можно вернуться через путевую точку.', step: 'machinarium' },
    ],
  },
  'trial-chaos': {
    view: 'sequence',
    title: 'Четыре раунда и алтарь после босса',
    caption: 'Попробуй сейчас, если химера далась легко. Если не хватает урона или защиты, вернись после The Azak Bog через путевую точку.',
    layoutNote: 'Модификаторы и состав раундов могут отличаться.',
    sources: [
      source('Ключ, четыре раунда и очки — Odealo', maps, 'four-room Campaign Trial'),
      source('Пауза, сундуки и редкие монстры в Survive — патчноут GGG', trialPatch, 'Killing Rare Monsters during the Survive encounter'),
    ],
    markers: [
      { tone: 'blue', cue: 'Ключ от Xyclucian', target: 'Используй Chimeral Inscribed Ultimatum у входа в испытание.' },
      { tone: 'gold', cue: 'Модификаторы перед раундами', target: 'Выбирай с учётом слабой защиты и мобильности. В Survive убийство [[rare:редких]] врагов сокращает таймер.' },
      { tone: 'red', cue: 'Босс четвёртого раунда', target: 'Забирай сундуки по пути. При необходимости прервись и продолжи это же испытание позже.' },
      { tone: 'green', cue: 'Altar of Ascendancy', target: 'Активируй алтарь ради [[reward:двух очков]]. Если в акте II уже получил два, здесь получишь третье и четвёртое.' },
    ],
  },
  machinarium: {
    view: 'landmarks',
    title: 'Одно ядро для [[Alva]], ещё два для нужных дверей',
    caption: 'За дверью у [[Alva]] возьми центральный коридор за ориентир. Если путь завален, обойди завал через соседние комнаты.',
    layoutNote: 'Ядра и ветка Blackjaw меняют положение.',
    original: sourceUrl(maps, "6. Jiquani's Machinarium"),
    sources: [
      source('Два участка, завалы и комнаты с ядрами — Odealo', maps, 'central corridor as your primary navigation reference'),
      source('Ядра и Blackjaw — Odealo', maps, 'Defeat Blackjaw and consume The Flame Core'),
      source('Пропажа ядер после сброса — Mobalytics', layouts, 'with a Soul Core in your inventory'),
    ],
    markers: [
      { tone: 'blue', cue: 'Первое ядро и [[Alva]]', target: 'Возьми Small Soul Core в соседней комнате и вставь в Stone Altar у [[Alva]].' },
      { tone: 'gold', cue: 'Комнаты вдоль центрального коридора', target: 'Собери ещё два ядра. Одно для двери Blackjaw, второе для выхода в Sanctum.' },
      { tone: 'red', cue: 'Blackjaw, the Remnant', target: 'Арена часто у дальнего угла второй части. Если основной коридор завален, вспомни направление его последнего крупного поворота и проверь этот угол первым. За победу используй The Flame Core.' },
      { tone: 'gold', cue: 'Дверь в Jiquani’s Sanctum', target: 'Сохрани для неё ядро. Двери к сокровищам можно пропустить.', step: 'sanctum' },
    ],
    tip: 'Сначала вставь найденное ядро в нужный алтарь. Действие Respawn at Checkpoint может удалить ядро из инвентаря.',
  },
  sanctum: {
    view: 'map',
    title: 'Квадраты на полу ведут в два крыла',
    caption: 'У каждого генератора своё крыло. Квадраты ведут к генераторам. Medium Soul Cores ищи в соседних комнатах.',
    layoutNote: 'Ядра ищи в комнатах рядом с генераторами. Любое крыло можно пройти первым.',
    original: sourceUrl(maps, "7. Jiquani's Sanctum"),
    sources: [
      source('Зеркальные крылья, квадратные метки и генераторы — Odealo', maps, 'Follow the square symbols'),
      source('Ядро в центре и Zicoatl — данные квеста', quest, 'Activate two Generators'),
    ],
    tiles: [[122, 76, 76, 38], [29, 61, 63, 39], [228, 61, 63, 39], [127, 17, 66, 34]],
    routes: [
      { tone: 'gold', arrow: false, points: [[60, 81], [160, 94], [260, 81]] },
      { tone: 'green', points: [[160, 94], [160, 40]] },
    ],
    markers: [
      { at: [160, 126], tone: 'blue', cue: 'У входа поговори с [[Alva]]', target: 'От центральной части выбери любое крыло и держись квадратных меток на полу.', label: '[[Alva]]' },
      { at: [60, 81], tone: 'gold', cue: 'Первый генератор', target: 'Активируй контрольную точку. Найди Medium Soul Core поблизости и вставь в генератор.', label: 'Крыло' },
      { at: [260, 81], tone: 'gold', cue: 'Генератор в другом крыле', target: 'Вернись через центр и повтори со вторым ядром. Ядра могут появляться в разных комнатах.', label: 'Крыло' },
      { at: [160, 31], tone: 'red', cue: 'Центральная камера', target: 'После двух генераторов взаимодействуй с ядром, победи Zicoatl и подними Large Soul Core.', label: 'Zicoatl' },
    ],
  },
  'jungle-altar': {
    view: 'sequence',
    title: 'С большим ядром вернись к Stone Altar',
    caption: 'После Zicoatl используй путевую точку Jungle Ruins, которую открыл при первом визите.',
    sources: [
      source('Возврат в Jungle Ruins и открытие каналов — данные квеста', quest, 'Return to Jungle Ruins and activate the Stone Altar'),
      source('Куда нести Large Soul Core — Odealo', maps, 'near the submerged entrance'),
    ],
    markers: [
      { tone: 'blue', cue: 'Путевая точка Jungle Ruins', target: 'Воспользуйся ею после того, как подберёшь Large Soul Core.' },
      { tone: 'green', cue: 'Stone Altar у затопленного входа', target: 'Если уже говорил с [[Alva]] здесь, вернись прямо к этой площадке. Вставь Large Soul Core.' },
      { tone: 'gold', cue: 'The Matlan Waterways', target: 'Вход появится рядом после активации алтаря.', step: 'matlan-waterways' },
    ],
  },
  'matlan-waterways': {
    view: 'sequence',
    title: 'Наступай на плиты и проверь ответвление за Spirit',
    caption: 'Каналы петляют, но последовательность простая. Наступи на плиту и сразу иди через осушенный участок.',
    layoutNote: 'Точное место ответвления в The Azak Bog меняется.',
    original: sourceUrl(maps, '8. The Matlan Waterways'),
    sources: [
      source('Нажимные плиты и заранее осушенный финальный участок — патчноут GGG', layoutPatch, 'The Waterways levers have been turned into pressure pads'),
      source('Ответвление в The Azak Bog — Odealo', maps, 'Watch for the entrance to The Azak Bog'),
      source('Направление после осушения — данные квеста', quest, 'You have lowered the water'),
    ],
    markers: [
      { tone: 'blue', cue: 'Цепочка каналов', target: 'Ориентируйся по последнему открытому проходу, даже если маршрут заворачивает назад.' },
      { tone: 'gold', cue: 'Нажимная плита перед водой', target: 'Наступи на неё. Как только вода уйдёт, продолжай к следующему каналу.' },
      { tone: 'green', cue: 'Ответвление в The Azak Bog', target: 'Если нашёл по пути, запомни ближайшую контрольную точку. Ведьма даёт [[reward:+30 Spirit]].', step: 'azak-bog' },
      { tone: 'gold', cue: 'Дальний конец каналов', target: 'Заверши осушение. После болота вернись в лагерь и спустись к [[Alva]].', step: 'drowned-city' },
    ],
  },
  'azak-bog': {
    view: 'landmarks',
    title: 'К арене по дальнему краю болота',
    caption: 'Иди дальше от входа. Заметил Flameskin Ritual или вышел к дальней стене — проверь проходы рядом.',
    layoutNote: 'Арена обычно в дальней части, а вход в неё может смотреть внутрь болота.',
    original: sourceUrl(maps, '9. The Azak Bog'),
    sources: [
      source('Дальняя сторона, Flameskin Ritual и Gemrot Skull — Odealo', maps, 'towards the quadrant furthest from your entrance'),
      source('Вход из каналов и +30 Spirit — PoE2 Forge для 0.5.5h', 'https://www.poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/', 'where Ignagduk'),
    ],
    markers: [
      { tone: 'blue', cue: 'Вход из The Matlan Waterways', target: 'Сначала набери расстояние от входа. Ритуал может встретиться по пути, но для боя с Ignagduk он не нужен.' },
      { tone: 'green', cue: 'Flameskin Ritual', target: 'Если отстаёшь по уровню, зачисти плотные группы у ритуала и отметь чекпойнт.' },
      { tone: 'red', cue: 'Ignagduk, the Bog Witch', target: 'Проверь проходы от края внутрь. После боя используй Gemrot Skull для [[reward:+30 постоянного Spirit]].' },
    ],
    tip: 'Если откладывал Trial of Chaos, проверь, помогает ли новый запас Spirit и уровень. К испытанию можно вернуться по путевой точке.',
  },
  'drowned-city': {
    view: 'map',
    title: 'Мост и засада отделяют две части города',
    caption: 'Держись мощёной дороги. За мостом и засадой ищи Apex of Filth по дальнему краю второй части.',
    layoutNote: 'Apex of Filth может оказаться с любой стороны дальней стены второй части.',
    original: sourceUrl(maps, '11. The Drowned City'),
    sources: [
      source('Дорога, засада и варианты выхода — Odealo', maps, 'A group of Drowned Crawlers ambushes you'),
      source('Возможные положения The Molten Vault — Mobalytics', layouts, 'The Molten Vault can either be found'),
      source('Открытие перехода после осушения — данные квеста', quest, 'at the base of these stairs'),
    ],
    tiles: [[24, 42, 102, 93], [185, 28, 110, 107]],
    routes: [
      { tone: 'gold', points: [[49, 109], [88, 86], [161, 86], [208, 86], [258, 60]] },
      { tone: 'blue', dashed: true, points: [[259, 62], [277, 72], [277, 113]] },
    ],
    markers: [
      { at: [48, 110], tone: 'blue', cue: '[[Alva]] у подножия зиккурата', target: 'После осушения спустись к ней из лагеря и войди в город. Здесь держись мостовой.', label: 'Вход' },
      { at: [158, 86], tone: 'red', cue: 'Мост и засада Drowned Crawlers', target: 'За узким проходом начинается вторая часть. Не задерживайся в движущихся бирюзовых сферах.', label: 'Засада' },
      { tone: 'green', cue: 'The Molten Vault', target: 'Если нужен Reforging Bench, осматривай боковые проходы. Отметь ближайший чекпойнт, когда найдёшь вход.', step: 'molten-vault' },
      { at: [264, 59], tone: 'gold', cue: 'Дальний край второй части', target: 'От засады держись мостовой к дальнему краю второй части. Если с одной стороны прохода нет, проверь другую.', step: 'apex-filth', label: 'Выход?' },
    ],
  },
  'molten-vault': {
    view: 'sequence',
    title: 'Расплав ведёт к шлюзу и лифту',
    caption: 'Найди чан с расплавом и рычаг рядом. Дальше иди вдоль потока, обходя перекрытые участки по боковым комнатам.',
    sources: [
      source('Расплав, Sluice Gate Lever и лифт — PoE2DB', database, 'Pull the Sluice Gate Lever'),
      source('Hammer of Kamasa и Reforging Bench — PoE2 Forge', 'https://www.poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/', 'pick up the Hammer of Kamasa'),
    ],
    markers: [
      { tone: 'blue', cue: 'Чан с расплавленным золотом', target: 'Дёрни рычаг рядом и следуй вдоль расплава к дальней части кузницы.' },
      { tone: 'gold', cue: 'Sluice Gate Lever', target: 'Открой шлюз, затем спустись на лифте к Mektul.' },
      { tone: 'red', cue: 'Mektul, the Forgemaster', target: 'Расплав постепенно заполняет арену. Забери The Hammer of Kamasa после боя.' },
    ],
    tip: 'Сдай молот [[Oswald]] для Reforging Bench. Если бой затягивается, вернись с большим уроном и продолжай сюжет через Apex of Filth.',
  },
  'apex-filth': {
    view: 'map',
    title: 'От книги через арку к двум дальним углам',
    caption: 'Найди площадку с книгой. За ней арка и контрольная точка, откуда боковой проход ведёт в большой двор.',
    layoutNote: 'Арена бывает у любого из двух дальних углов.',
    original: sourceUrl(maps, '12. Apex of Filth'),
    sources: [
      source('Площадка, арка и два дальних угла — Odealo', maps, 'central platform containing a Lore Book'),
      source('Общий маршрут от контрольной точки — Mobalytics', layouts, 'From the Checkpoint tile'),
      source('Temple Door Idol и открытие храма — Odealo', maps, 'Collect the Temple Door Idol'),
    ],
    tiles: [[151, 30, 139, 104]],
    routes: [
      { tone: 'gold', points: [[41, 106], [100, 106], [153, 86], [191, 63], [244, 51]] },
      { tone: 'blue', dashed: true, points: [[251, 55], [273, 77], [264, 110]] },
    ],
    markers: [
      { at: [41, 106], tone: 'blue', cue: 'Площадка с книгой', target: 'Продолжай в том же направлении через арку.', label: 'Книга' },
      { at: [110, 104], tone: 'green', cue: 'Контрольная точка за аркой', target: 'Возьми боковой проход в большой двор и держись его дальнего края.', label: 'Арка' },
      { at: [255, 49], tone: 'red', cue: 'Первый дальний угол', target: 'Ищи арену The Queen of Filth. Если пусто, иди вдоль стены к другому углу.', label: 'Арена?' },
      { at: [262, 114], tone: 'red', cue: 'Второй дальний угол', target: 'Если арены нет в первом, проверь второй вдоль дальней стены. После боя забери Temple Door Idol и вернись к [[Alva]].', step: 'temple-kopec', label: 'Арена?' },
    ],
  },
  'temple-kopec': {
    view: 'map',
    title: 'Ищи лестницы по углам треугольных этажей',
    caption: 'На двух этажах проверяй углы по периметру. Когда видишь большой разлом, проверь путь за ним.',
    layoutNote: 'Лестницы могут быть в любом углу; разлом встречается не всегда.',
    original: sourceUrl(maps, '13. Temple of Kopec'),
    sources: [
      source('Два этажа, разлом, тень и портал — Odealo', maps, 'Both exploration floors have broadly triangular layouts'),
      source('Лестницы по углам и разлом — Mobalytics', layouts, 'Temple of Kopec has a triangle layout'),
    ],
    terrain: [[[20, 123], [80, 37], [140, 123]], [[165, 123], [224, 37], [283, 123]]],
    routes: [
      { tone: 'gold', dashed: true, arrow: false, points: [[30, 117], [80, 46], [129, 117], [30, 117]] },
      { tone: 'gold', dashed: true, arrow: false, points: [[175, 117], [224, 46], [272, 117], [175, 117]] },
    ],
    markers: [
      { at: [80, 85], tone: 'blue', cue: 'Первый этаж', target: 'Начни с доступного угла ближе к контрольной точке. Обойди остальные по краю вместо повторных пересечений центра.', label: '1-й этаж' },
      { at: [224, 85], tone: 'gold', cue: 'Второй этаж', target: 'Если встретишь разлом, проверь путь за ним. Без подходящего прыжка обойди разлом через внутренние проходы.', label: '2-й этаж' },
      { tone: 'red', cue: 'Ketzuli, High Priest of the Sun', target: 'После двух этажей выйди к боссу. Победи его, поговори с [[Alva]] и пройди через Gateway в лагере.', step: 'utzaal' },
    ],
    tip: 'Двигайся от тени к тени и не задерживайся на солнце в храме.',
  },
  utzaal: {
    view: 'landmarks',
    title: 'Плоские каменные блоки ведут к Viper',
    caption: 'Держись мостовой до сужения дороги. За ареной проверь обе стороны, если первый путь оказался тупиком.',
    layoutNote: 'Развилки за ареной меняются.',
    original: sourceUrl(maps, '14. Utzaal'),
    sources: [
      source('Каменные блоки, выходы и лестница — Mobalytics', layouts, 'distinctive, flat stone blocks'),
      source('Sacrificial Heart и Vaal Goliaths — Odealo', maps, 'Kill Vaal Goliaths along your route'),
      source('Солдаты и копья во время боя — Odealo', maps, 'highlighted spears'),
    ],
    markers: [
      { tone: 'green', cue: 'Vaal Goliaths по дороге', target: 'Убивай их ради Sacrificial Heart. Если сердце не выпало, продолжай искать его в Aggorat.' },
      { tone: 'red', cue: 'Viper Napuatzi у сужения', target: 'Следи за подсвеченными копьями солдат и уворачивайся, когда они наносят удар.' },
      { tone: 'gold', cue: 'Лестница у контрольной точки', target: 'Ищи лестницу к Aggorat возле контрольной точки. Если после арены путь замкнулся, вернись к развилке.', step: 'aggorat' },
    ],
  },
  aggorat: {
    view: 'landmarks',
    title: 'Пение ведёт к площадке, за ней ищи алтарь',
    caption: 'На площадке с почитателями Atziri запомни общее направление. За аркой возьми открытый боковой проход и затем снова поверни в ту же сторону.',
    layoutNote: 'Алтарь и лестница могут быть с разных сторон дальней части.',
    original: sourceUrl(maps, '15. Aggorat'),
    sources: [
      source('Пение, площадка, арка и обе цели — Odealo', maps, 'Their distinctive chanting'),
      source('Поворот после контрольной точки — Mobalytics', layouts, 'the incorrect direction being a dead end'),
      source('Sacrificial Heart и Sacrificial Dagger — PoE2DB', database, 'Sacrificial Dais: Interact with the altar'),
    ],
    markers: [
      { tone: 'blue', cue: 'Площадка с почитателями Atziri', target: 'Иди на звук. Пересеки площадку до арки и активируй контрольную точку за ней.' },
      { tone: 'gold', cue: 'Боковой проход за аркой', target: 'За аркой проверь открытую боковую ветку. Как только выйдешь из обхода, продолжай в прежнем общем направлении.' },
      { tone: 'green', cue: 'Sacrificial Dais', target: 'Положи Sacrificial Heart на алтарь, возьми и используй Sacrificial Dagger. Награда — [[reward:+2 пассивных очка]].' },
      { tone: 'gold', cue: 'Лестница в дальней части', target: 'Проверь, забрал ли очки у алтаря, затем иди в The Black Chambers.', step: 'black-chambers' },
    ],
    tip: 'Если сердце не выпало в Utzaal, убивай Vaal Goliaths здесь. Отметь ближайшую контрольную точку для возврата к алтарю.',
  },
  'black-chambers': {
    view: 'map',
    title: 'После двух мостов держись центра',
    caption: 'Три группы комнат соединены мостами. От входа держи направление к противоположному концу подземелья.',
    layoutNote: 'Общая ось проходит через две переправы. Комнаты по сторонам меняются.',
    original: sourceUrl(maps, '16. The Black Chambers'),
    sources: [
      source('Два моста, центральная линия и появляющиеся платформы — Odealo', maps, 'After crossing the second major bridge'),
      source('Три секции и направление к арене — Mobalytics', layouts, 'three major sections separated by bridges'),
      source('Разговоры после Doryani и Kingsmarch — Odealo', maps, 'remaining dialogue with Doryani and Alva'),
    ],
    tiles: [[20, 48, 77, 62], [118, 48, 80, 62], [222, 48, 82, 62]],
    routes: [
      { tone: 'gold', points: [[48, 79], [108, 79], [162, 79], [209, 79], [279, 79]] },
    ],
    markers: [
      { at: [108, 79], tone: 'blue', cue: 'Первый большой мост', target: 'После моста продолжай в том же общем направлении через вторую группу комнат.', label: 'Мост 1' },
      { at: [209, 79], tone: 'gold', cue: 'Второй мост', target: 'За ним проверяй центр. Некоторые переходы становятся видны, когда подходишь ближе.', label: 'Мост 2' },
      { at: [280, 79], tone: 'red', cue: 'Doryani, Royal Thaumaturge', target: 'У последней контрольной точки проверь фласку. В бою оставляй место для уклонения от лучей и размашистых атак.', label: 'Doryani' },
    ],
    tip: 'После победы вернись в Ziggurat Encampment, закончи диалоги с [[Doryani]] и [[Alva]] и отправляйся в Kingsmarch.',
  },
};
