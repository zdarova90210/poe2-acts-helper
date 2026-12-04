import { source, sourceUrl } from './source-link.js';

const maps = 'https://www.odealo.com/articles/path-of-exile-2-campaign-guide-act-3-walkthrough';
const layouts = 'https://mobalytics.gg/poe-2/guides/campaign-layout-act-3';
const database = 'https://poe2db.tw/us/Act_3';
const quest = 'https://poe2db.tw/us/Legacy_of_the_Vaal';
const layoutPatch = 'https://www.pathofexile.com/forum/view-thread/3932540';
const trialPatch = 'https://www.pathofexile.com/forum/view-thread/4000864';

export const actThreeNavigation = {
  'sandswept-marsh': {
    title: 'Лагерь и выход ищи в двух дальних углах',
    caption: 'За узким болотом начинается широкий участок джунглей. Там ищи Orok Campfire и вход в Ziggurat Encampment по краям.',
    original: sourceUrl(maps, '1. Sandswept Marsh'),
    sources: [
      source('Болото, джунгли и расположение лагеря — Odealo', maps, 'opposite corners of the final jungle section'),
      source('Lesser Jeweller’s Orb и путь к городу — Mobalytics', layouts, 'Lesser Jeweller'),
    ],
    terrain: [
      [[14, 136], [26, 104], [58, 92], [66, 57], [104, 46], [141, 68], [126, 94], [93, 103], [75, 136]],
      [[128, 82], [145, 45], [194, 23], [262, 17], [303, 36], [302, 111], [260, 144], [190, 140], [145, 116]],
    ],
    rings: [[266, 44, 18], [272, 117, 17]],
    routes: [
      { tone: 'gold', width: 4, points: [[32, 127], [79, 110], [88, 76], [114, 66], [144, 88], [189, 74], [220, 51], [251, 44]] },
      { tone: 'blue', dashed: true, points: [[266, 44], [291, 66], [292, 95], [279, 111]] },
    ],
    markers: [
      { at: [36, 126], tone: 'blue', cue: 'Узкий проход от поселения', target: 'Держи общее направление, пока болото не сменится широкими джунглями.', label: 'Болото' },
      { at: [266, 44], tone: 'green', cue: 'Orok Campfire', target: 'Убей охрану и открой тайник ради Lesser Jeweller’s Orb. Сфера открывает третий слот поддержки основному умению.', label: 'Костёр?' },
      { at: [272, 117], tone: 'gold', cue: 'Вход в Ziggurat Encampment', target: 'Если нашёл город первым, пройди по дальнему краю к другому углу за лагерем. Стороны могут меняться.', label: 'Город?' },
    ],
  },
  'ziggurat-encampment': {
    title: 'Первый заход в город и возвращение после каналов',
    caption: 'Для начала похода нужен выход в Jungle Ruins. Нижняя лестница пригодится после осушения каналов.',
    sources: [
      source('Диалоги при первом визите — Odealo', maps, 'Upon reaching the Ziggurat Encampment'),
      source('Лестница к Alva после осушения — данные квеста', quest, 'go down the southwestern stairs'),
    ],
    tiles: [[21, 53, 61, 57], [119, 53, 67, 57], [239, 24, 69, 41], [239, 103, 69, 41]],
    routes: [
      { tone: 'gold', points: [[50, 83], [149, 83], [204, 83], [240, 52], [260, 44]] },
      { tone: 'blue', dashed: true, points: [[149, 83], [204, 83], [238, 120], [260, 124]] },
    ],
    markers: [
      { at: [50, 83], tone: 'blue', cue: 'Со стороны Sandswept Marsh', target: 'Активируй путевую точку в лагере.', label: 'Вход' },
      { at: [151, 83], tone: 'green', cue: 'Первый визит', target: 'Поговори с [[Alva]], [[Oswald]] и [[The Hooded One]]. Если фласка не справляется, проверь ассортимент [[Servi]].', label: 'Лагерь' },
      { at: [276, 45], tone: 'gold', cue: 'Jungle Ruins', target: 'По этому выходу продолжай сразу после диалогов.', step: 'jungle-ruins', label: 'Джунгли' },
      { at: [276, 124], tone: 'blue', cue: 'Нижняя лестница', target: 'Спустись к [[Alva]], когда закончишь с The Matlan Waterways.', step: 'drowned-city', label: 'Позже' },
    ],
  },
  'jungle-ruins': {
    title: 'В центре — Silverfist, за змеями — склеп',
    caption: 'В джунглях удобно искать цели по признакам. Их положение относительно друг друга меняется.',
    original: sourceUrl(maps, '2. Jungle Ruins'),
    sources: [
      source('Центральная арена, змеи и указатель в лагере — Odealo', maps, 'central portion of the jungle'),
      source('Указания Gwendolyn Albright — Odealo', maps, 'Speak to Gwendolyn Albright'),
      source('Stone Altar для сюжета — данные квеста', quest, 'Ask Alva for advice'),
    ],
    terrain: [[[13, 115], [32, 61], [89, 28], [157, 17], [224, 25], [288, 44], [306, 97], [274, 135], [214, 146], [145, 130], [69, 145]]],
    rings: [[139, 85, 28]],
    tiles: [[244, 34, 50, 23], [241, 106, 50, 22]],
    routes: [
      { tone: 'gold', width: 4, points: [[36, 121], [76, 101], [109, 87], [127, 85]] },
      { tone: 'blue', dashed: true, points: [[151, 78], [188, 57], [227, 44], [253, 44]] },
      { tone: 'green', dashed: true, points: [[152, 94], [194, 107], [227, 119], [253, 119]] },
    ],
    markers: [
      { at: [36, 121], tone: 'blue', cue: 'Путевая точка и Stone Altar', target: 'Активируй путевую точку. Если найдёшь Stone Altar, поговори с [[Alva]] и запомни место для возврата.', label: 'Старт' },
      { at: [139, 85], tone: 'red', cue: 'Арена в глубине джунглей', target: 'Победи Mighty Silverfist и используй Book of Specialisation ради +2 очков.', label: 'Silverfist' },
      { at: [270, 45], tone: 'blue', cue: 'Змеи на земле', target: 'Проследи, куда они ползут. Этот след помогает найти вход в The Venom Crypts.', step: 'venom-crypts', label: 'Склеп?' },
      { at: [267, 119], tone: 'green', cue: 'Troubled Camp', target: 'Если найдёшь лагерь, спроси Gwendolyn Albright. Она может показать вход в Infested Barrens на миникарте.', step: 'infested-barrens', label: 'Лагерь?' },
    ],
  },
  'venom-crypts': {
    title: 'Ищи тело в Den of the Serpent Priestess',
    caption: 'В склепе много коротких тупиков. Появление групп Orok может подсказать, что ты приблизился к квестовой комнате.',
    original: sourceUrl(maps, '3. The Venom Crypts'),
    sources: [
      source('Форма входа, Orok и тело — Odealo', maps, 'humanoid Orok enemies'),
      source('Выбор у Servi — данные квеста The Slithering Dead', 'https://poe2db.tw/us/The_Slithering_Dead', 'Venom Draught of Stone'),
      source('Значения трёх бонусов и постоянный выбор — Odealo', maps, 'Which Venom Draught Should You Choose'),
    ],
    tiles: [[15, 51, 54, 56], [88, 27, 62, 38], [88, 103, 62, 33], [172, 62, 55, 42], [246, 26, 61, 49]],
    routes: [
      { tone: 'gold', width: 4, points: [[39, 81], [74, 81], [104, 50], [133, 50], [180, 82], [214, 82], [255, 51]] },
      { tone: 'blue', dashed: true, points: [[73, 81], [104, 119], [125, 119]] },
      { tone: 'green', dashed: true, points: [[273, 54], [290, 80], [287, 111]] },
    ],
    markers: [
      { at: [40, 81], tone: 'blue', cue: 'Комната на входе', target: 'При нескольких выходах сначала проверь коридоры вдоль входной стены. При одном выходе иди вглубь.', label: 'Вход' },
      { at: [197, 83], tone: 'green', cue: 'Группы Orok', target: 'Проверь ближайшие комнаты, где встречаются эти противники.', label: 'Orok?' },
      { at: [277, 51], tone: 'gold', cue: 'Den of the Serpent Priestess', target: 'Осмотри тело и возьми Corpse-snake Venom. Можно сдать [[Servi]] при следующем визите в город.', label: 'Яд' },
      { at: [286, 123], tone: 'blue', cue: 'Второй выход', target: 'Если встретишь его, он выводит в Jungle Ruins ближе к Infested Barrens.', label: 'Выход?' },
    ],
    tip: 'Выбор у [[Servi]] окончательный. Stone даёт +25% к порогу оглушения, Veil — +30% к порогу стихийных состояний, Clarity — +25% к скорости регенерации маны.',
  },
  'infested-barrens': {
    title: 'Когда лес сменится гнёздами, держись края',
    caption: 'От лесной части двигайся к открытому участку с крупными гнёздами. Ищи широкий выход по его внешнему краю.',
    original: sourceUrl(maps, '4. Infested Barrens'),
    sources: [
      source('Граница гнёзд и переход — Odealo', maps, 'Once you reach the hive section'),
      source('Переход к Chimeral Wetlands — прохождение 0.5.5', 'https://pathofexile.gg/campaign/', 'Chimeral Wetlands'),
    ],
    terrain: [[[12, 110], [41, 42], [101, 39], [129, 54], [170, 37], [224, 20], [273, 27], [309, 61], [299, 114], [260, 137], [190, 140], [121, 132], [58, 150]]],
    rings: [[171, 79, 17], [211, 112, 20], [242, 80, 16]],
    routes: [
      { tone: 'gold', width: 4, points: [[31, 116], [69, 93], [104, 72], [147, 64], [179, 49], [224, 40], [263, 46], [287, 62]] },
      { tone: 'blue', arrow: false, dashed: true, points: [[144, 87], [148, 120], [187, 128]] },
    ],
    markers: [
      { at: [32, 116], tone: 'blue', cue: 'Лесная часть', target: 'Продолжай от входа до смены местности.', label: 'Лес' },
      { at: [177, 51], tone: 'green', cue: 'Крупные гнёзда на открытом грунте', target: 'Обходи этот участок вдоль стены. В центральных карманах легко потерять время.', label: 'Гнёзда' },
      { at: [296, 67], tone: 'gold', cue: 'Широкий проход', target: 'Ищи переход в Chimeral Wetlands по этому краю.', label: 'Выход' },
    ],
  },
  'chimeral-wetlands': {
    title: 'У края ищи храмовую лестницу и арену химеры',
    caption: 'Проверяй внешний край. Положение двух целей меняется, поэтому узнавай их по подходу.',
    original: sourceUrl(maps, '5. Chimeral Wetlands'),
    sources: [
      source('Лестница храма, арена и блоки колонн — Odealo', maps, 'large Vaal structure and staircase'),
      source('Переход за ареной — Odealo', maps, 'enter Jiquani'),
    ],
    terrain: [[[13, 105], [24, 49], [70, 26], [124, 25], [183, 44], [252, 18], [296, 51], [302, 119], [258, 142], [176, 133], [106, 146], [58, 127]]],
    tiles: [[69, 29, 52, 23], [76, 58, 38, 8], [82, 69, 26, 8], [273, 74, 31, 13]],
    rings: [[256, 80, 24]],
    routes: [
      { tone: 'gold', width: 4, points: [[42, 117], [90, 129], [152, 113], [207, 117], [236, 94], [250, 84], [286, 82]] },
      { tone: 'blue', dashed: true, points: [[42, 117], [27, 83], [44, 48], [77, 42]] },
    ],
    markers: [
      { at: [41, 117], tone: 'blue', cue: 'Начни с внешнего края', target: 'Запоминай широкие руины и выходы с контрольной точкой.', label: 'Вход' },
      { at: [96, 41], tone: 'blue', cue: 'Большая лестница у руин Ваал', target: 'Это The Temple of Chaos. Зайди внутрь и активируй путевую точку, если встретишь его по пути.', step: 'trial-chaos', label: 'Храм?' },
      { at: [255, 81], tone: 'red', cue: 'Xyclucian, the Chimera', target: 'Если химера забралась на колонну, разбей колонну. После боя забери Chimeral Inscribed Ultimatum.', label: 'Xyclucian' },
      { at: [294, 81], tone: 'gold', cue: 'Выход за ареной', target: 'Продолжай в Jiquani’s Machinarium. К испытанию можно вернуться через путевую точку.', step: 'machinarium' },
    ],
  },
  'trial-chaos': {
    title: 'Четыре раунда и алтарь после босса',
    caption: 'Попробуй сейчас, если химера далась легко. Если не хватает урона или защиты, вернись после The Azak Bog через путевую точку.',
    sources: [
      source('Ключ, четыре раунда и очки — Odealo', maps, 'four-room Campaign Trial'),
      source('Пауза, сундуки и редкие монстры в Survive — патчноут GGG', trialPatch, 'Killing Rare Monsters during the Survive encounter'),
    ],
    tiles: [[10, 62, 46, 43], [81, 23, 38, 34], [133, 23, 38, 34], [184, 23, 38, 34], [232, 68, 43, 39], [276, 118, 35, 28]],
    routes: [{ tone: 'gold', width: 4, points: [[34, 84], [66, 84], [100, 40], [153, 40], [203, 40], [254, 88], [288, 125]] }],
    markers: [
      { at: [34, 84], tone: 'blue', cue: 'Ключ от Xyclucian', target: 'Используй Chimeral Inscribed Ultimatum у входа в испытание.', label: 'Ключ' },
      { at: [153, 40], tone: 'gold', cue: 'Модификаторы перед раундами', target: 'Выбирай с учётом слабой защиты и мобильности. В Survive убийство редких врагов сокращает таймер.', label: 'Раунды' },
      { at: [254, 88], tone: 'red', cue: 'Босс четвёртого раунда', target: 'Забирай сундуки по пути. При необходимости прервись и продолжи это же испытание позже.', label: 'Босс' },
      { at: [294, 132], tone: 'green', cue: 'Altar of Ascendancy', target: 'Активируй алтарь ради двух очков. Если в акте II уже получил два, здесь получишь третье и четвёртое.', label: 'Алтарь' },
    ],
  },
  machinarium: {
    title: 'Одно ядро для [[Alva]], ещё два для нужных дверей',
    caption: 'За дверью у [[Alva]] возьми центральный коридор за ориентир. Если путь завален, обойди завал через соседние комнаты.',
    original: sourceUrl(maps, "6. Jiquani's Machinarium"),
    sources: [
      source('Два участка, завалы и комнаты с ядрами — Odealo', maps, 'central corridor as your primary navigation reference'),
      source('Ядра и Blackjaw — Odealo', maps, 'Defeat Blackjaw and consume The Flame Core'),
      source('Пропажа ядер после сброса — Mobalytics', layouts, 'with a Soul Core in your inventory'),
    ],
    tiles: [[15, 64, 52, 45], [79, 73, 36, 27], [129, 63, 170, 26], [146, 111, 45, 28], [208, 111, 45, 29], [247, 23, 61, 30]],
    routes: [
      { tone: 'gold', width: 4, points: [[43, 84], [101, 86], [141, 76], [169, 76], [172, 120], [223, 120], [229, 76], [284, 76]] },
      { tone: 'green', dashed: true, points: [[229, 76], [234, 45], [267, 38]] },
    ],
    markers: [
      { at: [43, 84], tone: 'blue', cue: 'Первое ядро и [[Alva]]', target: 'Возьми Small Soul Core в соседней комнате и вставь в Stone Altar у [[Alva]].', label: 'Alva' },
      { at: [179, 122], tone: 'gold', cue: 'Комнаты вдоль центрального коридора', target: 'Собери ещё два ядра. Одно для двери Blackjaw, второе для выхода в Sanctum.', label: 'Ядра?' },
      { at: [280, 38], tone: 'red', cue: 'Blackjaw, the Remnant', target: 'Проверь дальние углы секции. После победы используй The Flame Core ради +10% сопротивления огню.', label: 'Blackjaw?' },
      { at: [294, 76], tone: 'gold', cue: 'Дверь в Jiquani’s Sanctum', target: 'Сохрани для неё ядро. Двери к сокровищам можно пропустить.', step: 'sanctum', label: 'Sanctum' },
    ],
    tip: 'Сначала вставь найденное ядро в нужный алтарь. Действие Respawn at Checkpoint может удалить ядро из инвентаря.',
  },
  sanctum: {
    title: 'Квадраты на полу ведут в два крыла',
    caption: 'У каждого генератора своё крыло. Квадраты ведут к генераторам. Medium Soul Cores ищи в соседних комнатах.',
    original: sourceUrl(maps, "7. Jiquani's Sanctum"),
    sources: [
      source('Зеркальные крылья, квадратные метки и генераторы — Odealo', maps, 'Follow the square symbols'),
      source('Ядро в центре и Zicoatl — данные квеста', quest, 'Activate two Generators'),
    ],
    tiles: [[29, 38, 51, 51], [244, 38, 51, 51], [124, 26, 74, 46], [130, 110, 61, 39], [89, 95, 11, 11], [108, 87, 11, 11], [216, 87, 11, 11], [234, 95, 11, 11]],
    routes: [
      { tone: 'gold', width: 4, points: [[161, 129], [161, 94], [106, 94], [65, 75]] },
      { tone: 'gold', width: 4, points: [[161, 94], [218, 94], [256, 73]] },
      { tone: 'green', points: [[161, 94], [161, 67], [161, 57]] },
    ],
    markers: [
      { at: [161, 129], tone: 'blue', cue: 'У входа поговори с [[Alva]]', target: 'От центральной части выбери любое крыло и держись квадратных меток на полу.', label: 'Alva' },
      { at: [54, 64], tone: 'gold', cue: 'Первый генератор', target: 'Активируй контрольную точку. Найди Medium Soul Core поблизости и вставь в генератор.', label: 'Крыло' },
      { at: [269, 64], tone: 'gold', cue: 'Генератор в другом крыле', target: 'Вернись через центр и повтори со вторым ядром. Ядра могут появляться в разных комнатах.', label: 'Крыло' },
      { at: [161, 50], tone: 'red', cue: 'Центральная камера', target: 'После двух генераторов взаимодействуй с ядром, победи Zicoatl и подними Large Soul Core.', label: 'Zicoatl' },
    ],
  },
  'jungle-altar': {
    title: 'С большим ядром вернись к Stone Altar',
    caption: 'После Zicoatl используй путевую точку Jungle Ruins, которую открыл при первом визите.',
    sources: [
      source('Возврат в Jungle Ruins и открытие каналов — данные квеста', quest, 'Return to Jungle Ruins and activate the Stone Altar'),
      source('Куда нести Large Soul Core — Odealo', maps, 'near the submerged entrance'),
    ],
    tiles: [[12, 49, 66, 63], [115, 54, 84, 54], [236, 54, 73, 54]],
    routes: [{ tone: 'gold', width: 4, points: [[45, 82], [98, 82], [153, 82], [211, 82], [260, 82]] }],
    markers: [
      { at: [45, 82], tone: 'blue', cue: 'Путевая точка Jungle Ruins', target: 'Воспользуйся ею после того, как подберёшь Large Soul Core.', label: 'Возврат' },
      { at: [157, 82], tone: 'green', cue: 'Stone Altar у затопленного входа', target: 'Если уже говорил с [[Alva]] здесь, вернись прямо к этой площадке. Вставь Large Soul Core.', label: 'Stone Altar' },
      { at: [273, 82], tone: 'gold', cue: 'The Matlan Waterways', target: 'Вход появится рядом после активации алтаря.', step: 'matlan-waterways', label: 'Каналы' },
    ],
  },
  'matlan-waterways': {
    title: 'Наступай на плиты и проверь ответвление за Spirit',
    caption: 'Каналы петляют, но последовательность простая. Наступи на плиту и сразу иди через осушенный участок.',
    original: sourceUrl(maps, '8. The Matlan Waterways'),
    sources: [
      source('Нажимные плиты и заранее осушенный финальный участок — патчноут GGG', layoutPatch, 'The Waterways levers have been turned into pressure pads'),
      source('Ответвление в The Azak Bog — Odealo', maps, 'Watch for the entrance to The Azak Bog'),
      source('Направление после осушения — данные квеста', quest, 'You have lowered the water'),
    ],
    tiles: [[13, 109, 85, 32], [83, 88, 87, 26], [152, 63, 74, 29], [211, 39, 89, 30], [109, 105, 16, 16], [176, 77, 16, 16]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 124], [76, 124], [111, 106], [149, 104], [167, 82], [210, 79], [237, 57], [280, 56]] },
      { tone: 'green', dashed: true, points: [[166, 82], [152, 57], [128, 40], [107, 40]] },
    ],
    markers: [
      { at: [33, 124], tone: 'blue', cue: 'Цепочка каналов', target: 'Ориентируйся по последнему открытому проходу, даже если маршрут заворачивает назад.', label: 'Вход' },
      { at: [115, 106], tone: 'gold', cue: 'Нажимная плита перед водой', target: 'Наступи на неё. Как только вода уйдёт, продолжай к следующему каналу.', label: 'Плита' },
      { at: [93, 40], tone: 'green', cue: 'Ответвление в The Azak Bog', target: 'Если нашёл по пути, запомни ближайшую контрольную точку. Ведьма даёт +30 Spirit.', step: 'azak-bog', label: '+30 Spirit' },
      { at: [290, 56], tone: 'gold', cue: 'Дальний конец каналов', target: 'Заверши осушение. После болота вернись в лагерь и спустись к [[Alva]].', step: 'drowned-city', label: 'К Alva' },
    ],
  },
  'azak-bog': {
    title: 'За ритуалом проверь дальний край болота',
    caption: 'Форма болота и положение входа меняются. Ищи арену в дальней части, проверяя проходы, которые смотрят внутрь от края.',
    original: sourceUrl(maps, '9. The Azak Bog'),
    sources: [
      source('Дальняя сторона, Flameskin Ritual и Gemrot Skull — Odealo', maps, 'towards the quadrant furthest from your entrance'),
      source('Вход из каналов и +30 Spirit — PoE2 Forge для 0.5.5h', 'https://www.poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/', 'where Ignagduk'),
    ],
    terrain: [[[16, 99], [47, 63], [76, 45], [144, 32], [179, 13], [227, 20], [287, 27], [304, 65], [291, 105], [258, 135], [198, 147], [141, 131], [81, 144], [38, 132]]],
    rings: [[137, 97, 20], [261, 52, 27]],
    routes: [
      { tone: 'gold', width: 4, points: [[42, 120], [77, 113], [119, 100], [171, 97], [225, 109], [270, 98], [289, 72], [274, 57]] },
      { tone: 'blue', dashed: true, points: [[153, 96], [175, 62], [209, 42], [248, 50]] },
    ],
    markers: [
      { at: [42, 120], tone: 'blue', cue: 'Вход из The Matlan Waterways', target: 'Продолжай вглубь до ритуала или дальнего края.', label: 'Вход' },
      { at: [137, 97], tone: 'green', cue: 'Flameskin Ritual', target: 'Если отстаёшь по уровню, зачисти плотные группы рядом. Ритуал даёт временные сопротивление огню и редкость добычи.', label: 'Ритуал?' },
      { at: [262, 52], tone: 'red', cue: 'Ignagduk, the Bog Witch', target: 'Проверь проходы от края внутрь. После боя используй Gemrot Skull для +30 постоянного Spirit.', label: 'Ignagduk?' },
    ],
    tip: 'Если откладывал Trial of Chaos, проверь, помогает ли новый запас Spirit и уровень. К испытанию можно вернуться по путевой точке.',
  },
  'drowned-city': {
    title: 'Мост и засада отделяют две части города',
    caption: 'Держись мощёной дороги. За мостом и засадой ищи Apex of Filth по дальнему краю второй части.',
    original: sourceUrl(maps, '11. The Drowned City'),
    sources: [
      source('Дорога, засада и варианты выхода — Odealo', maps, 'A group of Drowned Crawlers ambushes you'),
      source('Возможные положения The Molten Vault — Mobalytics', layouts, 'The Molten Vault can either be found'),
      source('Открытие перехода после осушения — данные квеста', quest, 'at the base of these stairs'),
    ],
    terrain: [
      [[15, 75], [47, 44], [103, 49], [140, 76], [132, 132], [76, 145], [27, 127]],
      [[181, 47], [213, 29], [274, 17], [303, 50], [285, 107], [245, 127], [188, 110]],
    ],
    tiles: [[132, 78, 52, 15], [233, 46, 28, 18], [236, 92, 25, 19]],
    routes: [
      { tone: 'gold', width: 4, points: [[41, 111], [83, 87], [125, 85], [173, 85], [199, 78], [222, 57], [267, 51], [282, 35]] },
      { tone: 'blue', dashed: true, points: [[198, 78], [219, 100], [260, 110], [277, 94]] },
      { tone: 'green', dashed: true, points: [[83, 87], [99, 111], [118, 127]] },
    ],
    markers: [
      { at: [41, 111], tone: 'blue', cue: '[[Alva]] у подножия зиккурата', target: 'После осушения спустись к ней из лагеря и войди в город. Здесь держись мостовой.', label: 'Вход' },
      { at: [164, 85], tone: 'red', cue: 'Мост и засада Drowned Crawlers', target: 'За узким проходом начинается вторая часть. Не задерживайся в движущихся бирюзовых сферах.', label: 'Засада' },
      { at: [122, 131], tone: 'green', cue: 'The Molten Vault', target: 'Если нужен Reforging Bench, проверь край первой части и внешнюю сторону второй. На схеме показан один вариант.', step: 'molten-vault', label: 'Кузница?' },
      { at: [293, 30], tone: 'gold', cue: 'Дальний край второй части', target: 'Ищи Apex of Filth с одного из краёв. Если первая сторона замкнулась, проверь вторую по пунктиру.', step: 'apex-filth', label: 'Выход?' },
    ],
  },
  'molten-vault': {
    title: 'Расплав ведёт к шлюзу и лифту',
    caption: 'Найди чан с расплавом и рычаг рядом. Дальше иди вдоль потока, обходя перекрытые участки по боковым комнатам.',
    sources: [
      source('Расплав, Sluice Gate Lever и лифт — PoE2DB', database, 'Pull the Sluice Gate Lever'),
      source('Hammer of Kamasa и Reforging Bench — PoE2 Forge', 'https://www.poe2forge.com/guides/path-of-exile-2-act-3-walkthrough/', 'pick up the Hammer of Kamasa'),
    ],
    tiles: [[10, 95, 57, 43], [87, 59, 127, 55], [126, 119, 51, 26], [228, 48, 34, 37], [274, 35, 35, 43]],
    rings: [[115, 78, 17]],
    routes: [
      { tone: 'red', arrow: false, width: 7, points: [[112, 77], [142, 74], [164, 88], [185, 91], [211, 73]] },
      { tone: 'gold', width: 4, points: [[36, 119], [77, 99], [121, 97], [191, 105], [230, 71], [253, 66], [281, 58]] },
      { tone: 'blue', dashed: true, points: [[119, 97], [136, 128], [168, 131], [191, 105]] },
    ],
    markers: [
      { at: [105, 82], tone: 'blue', cue: 'Чан с расплавленным золотом', target: 'Дёрни рычаг рядом и следуй вдоль расплава к дальней части кузницы.', label: 'Чан' },
      { at: [241, 66], tone: 'gold', cue: 'Sluice Gate Lever', target: 'Открой шлюз, затем спустись на лифте к Mektul.', label: 'Шлюз' },
      { at: [294, 57], tone: 'red', cue: 'Mektul, the Forgemaster', target: 'Расплав постепенно заполняет арену. Забери The Hammer of Kamasa после боя.', label: 'Mektul' },
    ],
    tip: 'Сдай молот [[Oswald]] для Reforging Bench. Если бой затягивается, вернись с большим уроном и продолжай сюжет через Apex of Filth.',
  },
  'apex-filth': {
    title: 'От книги через арку к двум дальним углам',
    caption: 'Найди площадку с книгой. За ней арка и контрольная точка, откуда боковой проход ведёт в большой двор.',
    original: sourceUrl(maps, '12. Apex of Filth'),
    sources: [
      source('Площадка, арка и два дальних угла — Odealo', maps, 'central platform containing a Lore Book'),
      source('Общий маршрут от контрольной точки — Mobalytics', layouts, 'From the Checkpoint tile'),
      source('Temple Door Idol и открытие храма — Odealo', maps, 'Collect the Temple Door Idol'),
    ],
    tiles: [[19, 99, 67, 42], [110, 90, 22, 37]],
    terrain: [[[139, 67], [161, 38], [208, 20], [289, 27], [306, 54], [296, 108], [258, 135], [176, 128]]],
    routes: [
      { tone: 'gold', width: 4, points: [[40, 122], [68, 118], [122, 110], [151, 104], [168, 75], [181, 49], [204, 38]] },
      { tone: 'blue', dashed: true, points: [[218, 37], [248, 38], [279, 49]] },
    ],
    markers: [
      { at: [58, 118], tone: 'blue', cue: 'Площадка с книгой', target: 'Продолжай в том же направлении через арку.', label: 'Книга' },
      { at: [122, 109], tone: 'green', cue: 'Контрольная точка за аркой', target: 'Возьми боковой проход в большой двор и держись его дальнего края.', label: 'Арка' },
      { at: [217, 36], tone: 'red', cue: 'Первый дальний угол', target: 'Ищи арену The Queen of Filth. Если пусто, иди вдоль стены к другому углу.', label: 'Арена?' },
      { at: [289, 54], tone: 'red', cue: 'Другой дальний угол', target: 'После победы забери Temple Door Idol. Вернись к [[Alva]] у подножия зиккурата и открой храм.', step: 'temple-kopec', label: 'Арена?' },
    ],
  },
  'temple-kopec': {
    title: 'Ищи лестницы по углам треугольных этажей',
    caption: 'На двух этажах проверяй углы по периметру. Когда видишь большой разлом, проверь путь за ним.',
    original: sourceUrl(maps, '13. Temple of Kopec'),
    sources: [
      source('Два этажа, разлом, тень и портал — Odealo', maps, 'Both exploration floors have broadly triangular layouts'),
      source('Лестницы по углам и разлом — Mobalytics', layouts, 'Temple of Kopec has a triangle layout'),
    ],
    terrain: [[[16, 128], [83, 26], [144, 128]], [[172, 128], [243, 26], [306, 128]]],
    tiles: [[259, 76, 23, 14]],
    routes: [
      { tone: 'gold', width: 4, points: [[24, 121], [57, 70], [82, 41], [105, 74], [131, 116]] },
      { tone: 'gold', width: 4, points: [[181, 120], [205, 82], [234, 104], [264, 106], [286, 118]] },
      { tone: 'blue', arrow: false, width: 5, points: [[211, 91], [233, 78], [245, 68], [262, 76]] },
    ],
    markers: [
      { at: [82, 42], tone: 'blue', cue: 'Первый этаж', target: 'Начни с доступного угла ближе к контрольной точке. Обойди остальные по краю вместо повторных пересечений центра.', label: '1-й этаж' },
      { at: [208, 81], tone: 'gold', cue: 'Разлом на втором этаже', target: 'Если встретишь, ищи лестницу по ту сторону. Без подходящего прыжка обойди разлом через внутренние проходы.', label: 'Разлом?' },
      { at: [293, 120], tone: 'red', cue: 'Ketzuli, High Priest of the Sun', target: 'После победы поговори с [[Alva]]. Вернись в лагерь и пройди через Gateway в прошлое.', step: 'utzaal', label: 'Ketzuli' },
    ],
    tip: 'Двигайся от тени к тени и не задерживайся на солнце в храме.',
  },
  utzaal: {
    title: 'Плоские каменные блоки ведут к Viper',
    caption: 'Держись мостовой до сужения дороги. За ареной проверь обе стороны, если первый путь оказался тупиком.',
    original: sourceUrl(maps, '14. Utzaal'),
    sources: [
      source('Каменные блоки, выходы и лестница — Mobalytics', layouts, 'distinctive, flat stone blocks'),
      source('Sacrificial Heart и Vaal Goliaths — Odealo', maps, 'Kill Vaal Goliaths along your route'),
      source('Солдаты и копья во время боя — Odealo', maps, 'highlighted spears'),
    ],
    tiles: [[18, 92, 70, 38], [118, 80, 16, 30], [139, 79, 16, 30], [160, 78, 16, 30], [264, 28, 42, 33], [259, 117, 44, 23]],
    rings: [[207, 92, 26]],
    routes: [
      { tone: 'gold', width: 4, points: [[35, 113], [83, 106], [135, 94], [207, 92], [247, 69], [269, 48]] },
      { tone: 'blue', dashed: true, points: [[207, 92], [247, 114], [279, 127]] },
    ],
    markers: [
      { at: [65, 109], tone: 'green', cue: 'Vaal Goliaths по дороге', target: 'Убивай их ради Sacrificial Heart. Если сердце не выпало, продолжай искать его в Aggorat.', label: 'Сердце?' },
      { at: [207, 92], tone: 'red', cue: 'Viper Napuatzi у сужения', target: 'Следи за подсвеченными копьями солдат и уворачивайся, когда они наносят удар.', label: 'Viper' },
      { at: [286, 45], tone: 'gold', cue: 'Лестница у контрольной точки', target: 'Она ведёт в Aggorat. Если дорога за ареной упёрлась в тупик, вернись к развилке и проверь другую.', step: 'aggorat', label: 'Aggorat?' },
    ],
  },
  aggorat: {
    title: 'Пение ведёт к площадке, за ней ищи алтарь',
    caption: 'На площадке с почитателями Atziri запомни общее направление. За аркой возьми открытый боковой проход и затем снова поверни в ту же сторону.',
    original: sourceUrl(maps, '15. Aggorat'),
    sources: [
      source('Пение, площадка, арка и обе цели — Odealo', maps, 'Their distinctive chanting'),
      source('Поворот после контрольной точки — Mobalytics', layouts, 'the incorrect direction being a dead end'),
      source('Sacrificial Heart и Sacrificial Dagger — PoE2DB', database, 'Sacrificial Dais: Interact with the altar'),
    ],
    tiles: [[12, 60, 89, 48], [110, 74, 23, 22], [155, 102, 49, 28], [233, 36, 32, 31], [266, 95, 42, 33]],
    rings: [[234, 116, 15]],
    routes: [
      { tone: 'gold', width: 4, points: [[28, 84], [83, 84], [125, 84], [150, 84], [158, 115], [209, 115], [240, 90], [253, 60]] },
      { tone: 'blue', dashed: true, points: [[139, 84], [150, 52], [180, 47], [205, 54]] },
      { tone: 'green', dashed: true, points: [[210, 115], [239, 116], [279, 112]] },
    ],
    markers: [
      { at: [57, 84], tone: 'blue', cue: 'Площадка с почитателями Atziri', target: 'Иди на звук. Пересеки площадку до арки и активируй контрольную точку за ней.', label: 'Пение' },
      { at: [158, 115], tone: 'gold', cue: 'Боковой проход за аркой', target: 'Выбери открытую сторону и после короткого обхода продолжай в направлении от входа.', label: 'Поворот' },
      { at: [289, 112], tone: 'green', cue: 'Sacrificial Dais', target: 'Положи Sacrificial Heart на алтарь, возьми и используй Sacrificial Dagger. Награда — +2 пассивных очка.', label: '+2 очка?' },
      { at: [253, 51], tone: 'gold', cue: 'Лестница в дальней части', target: 'Проверь, забрал ли очки у алтаря, затем иди в The Black Chambers.', step: 'black-chambers', label: 'Выход?' },
    ],
    tip: 'Если сердце не выпало в Utzaal, убивай Vaal Goliaths здесь. Отметь ближайшую контрольную точку для возврата к алтарю.',
  },
  'black-chambers': {
    title: 'После двух мостов держись центра',
    caption: 'Три группы комнат соединены мостами. От входа держи направление к противоположному концу подземелья.',
    original: sourceUrl(maps, '16. The Black Chambers'),
    sources: [
      source('Два моста, центральная линия и появляющиеся платформы — Odealo', maps, 'After crossing the second major bridge'),
      source('Три секции и направление к арене — Mobalytics', layouts, 'three major sections separated by bridges'),
      source('Разговоры после Doryani и Kingsmarch — Odealo', maps, 'remaining dialogue with Doryani and Alva'),
    ],
    tiles: [[10, 86, 58, 44], [65, 102, 31, 11], [92, 59, 66, 57], [155, 70, 30, 11], [179, 48, 55, 53], [230, 67, 17, 15], [245, 66, 14, 15]],
    rings: [[281, 72, 23]],
    routes: [{ tone: 'gold', width: 4, points: [[37, 107], [80, 107], [107, 107], [133, 77], [172, 76], [205, 75], [248, 74], [274, 74]] }],
    markers: [
      { at: [79, 107], tone: 'blue', cue: 'Первый большой мост', target: 'После моста продолжай в том же общем направлении через вторую группу комнат.', label: 'Мост 1' },
      { at: [169, 76], tone: 'gold', cue: 'Второй мост', target: 'За ним проверяй центр. Некоторые переходы становятся видны, когда подходишь ближе.', label: 'Мост 2' },
      { at: [281, 72], tone: 'red', cue: 'Doryani, Royal Thaumaturge', target: 'У последней контрольной точки проверь фласку. В бою оставляй место для уклонения от лучей и размашистых атак.', label: 'Doryani' },
    ],
    tip: 'После победы вернись в Ziggurat Encampment, закончи диалоги с [[Doryani]] и [[Alva]] и отправляйся в Kingsmarch.',
  },
};
