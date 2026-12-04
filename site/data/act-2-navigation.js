import { source, sourceUrl } from './source-link.js';

const walkthrough = 'https://mobalytics.gg/poe-2/profile/guythatdies/guides/how-to-complete-act-2';
const maps = 'https://odealo.com/articles/path-of-exile-2-campaign-guide-act-2-walkthrough';
const notes = 'https://note.com/poe2_tyayura/n/n47039e452d2b?hl=en';
const database = 'https://poe2db.tw/us/Act_2';
const patchNotes = 'https://www.pathofexile.com/forum/view-thread/3932540';

export const actTwoNavigation = {
  'vastiri-outskirts': {
    title: 'Копья указывают путь к Rathbreaker',
    caption: 'Начни со стороны путевой точки. Если видишь копья на песке, проверь направление, куда они указывают.',
    original: sourceUrl(maps, '1. Vastiri Outskirts'),
    sources: [
      source('Копья на земле — GuyThatDies', walkthrough, 'spears on the ground'),
      source('Изгиб каньона и лагеря — Odealo', maps, 'rounded right-angle bend'),
    ],
    terrain: [[[19, 118], [43, 70], [94, 55], [151, 56], [197, 30], [251, 18], [301, 36], [288, 91], [246, 106], [197, 130], [109, 144], [46, 142]]],
    rings: [[273, 59, 24]],
    routes: [
      { tone: 'gold', width: 4, points: [[41, 124], [73, 100], [133, 101], [187, 82], [209, 52], [248, 56]] },
      { tone: 'blue', dashed: true, points: [[73, 100], [76, 79], [96, 70]] },
    ],
    markers: [
      { at: [41, 124], tone: 'blue', cue: 'Старт и путевая точка', target: 'Начни поиск с этой стороны каньона.', label: 'Старт' },
      { at: [153, 96], tone: 'gold', cue: 'Копья на песке', target: 'Держи направление копий. Вход на арену встречается за узким изгибом каньона.', label: 'Копья' },
      { at: [273, 59], tone: 'red', cue: 'Raider’s Cliff', target: 'Победи Rathbreaker, затем вернись к [[Zarka]].', label: 'Rathbreaker' },
    ],
    tip: 'Если по пути встретишь разграбленный лагерь, забери камень поддержки. Положение лагеря может меняться.',
  },
  'ardura-caravan': {
    title: 'Как отправиться в Mawdun Quarry',
    caption: 'В караване перемещение между сюжетными зонами начинается с Desert Map.',
    sources: [
      source('Первый визит в караван — GuyThatDies', walkthrough, 'Your First Town Visit'),
      source('Порядок диалогов — Odealo', maps, 'board the Caravan'),
    ],
    tiles: [[23, 56, 69, 45], [122, 56, 69, 45], [222, 56, 73, 45]],
    routes: [{ tone: 'gold', points: [[58, 78], [156, 78], [240, 78]] }],
    markers: [
      { at: [58, 78], tone: 'blue', cue: '[[The Hooded One]]', target: 'Поговори с ним в караване.', label: 'The Hooded One' },
      { at: [156, 78], tone: 'green', cue: '[[Sekhema Asala]]', target: 'Продвинь сюжетный диалог.', label: 'Asala' },
      { at: [257, 78], tone: 'gold', cue: 'Desert Map', target: 'Выбери Mawdun Quarry, чтобы караван туда отправился.', label: 'Desert Map' },
    ],
  },
  'mawdun-quarry': {
    title: 'Пересекай открытые участки к мосту',
    caption: 'Когда тоннель открывается в широкую зону, двигайся к дальнему углу. Ищи контрольную точку у продолжения.',
    original: sourceUrl(maps, '2. Mawdun Quarry'),
    sources: [
      source('Открытые участки и мосты — Odealo', maps, 'alternates between narrow connecting corridors'),
      source('Контрольная точка перед мостом — GuyThatDies', walkthrough, 'Checkpoint before it'),
    ],
    terrain: [
      [[15, 124], [23, 75], [79, 53], [125, 69], [143, 106], [115, 142], [52, 151]],
      [[156, 64], [198, 27], [257, 13], [300, 46], [293, 92], [248, 113], [187, 108]],
    ],
    tiles: [[121, 77, 50, 13], [273, 24, 35, 12]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 130], [76, 113], [122, 84], [166, 84], [216, 65], [248, 42], [282, 30]] },
      { tone: 'blue', dashed: true, points: [[76, 113], [72, 84], [46, 84]] },
    ],
    markers: [
      { at: [34, 130], tone: 'blue', cue: 'Открытый участок', target: 'Пересекай его по диагонали от выхода из тоннеля.', label: 'Вход' },
      { at: [119, 85], tone: 'green', cue: 'Мост и контрольная точка', target: 'Проверь мост с контрольной точкой. Из короткого тупика возвращайся в открытую часть.', label: 'Мост' },
      { at: [294, 30], tone: 'gold', cue: 'Последний переход', target: 'Мост у контрольной точки ведёт в Mawdun Mine.', label: 'Шахта' },
    ],
    tip: 'Если встретишь Faridun War Cache, открой его ради Artificer’s Orb.',
  },
  'mawdun-mine': {
    title: 'Рельсы ведут к бункеру',
    caption: 'После лифта следуй по рельсам в дальнюю часть шахты. На развилках проверяй, где рельсы продолжаются.',
    original: sourceUrl(maps, '3. Mawdun Mine'),
    sources: [
      source('Рельсы и круглая площадка с обломками — Odealo', maps, 'wagon debris'),
      source('Лифт и Munitions Bunker — GuyThatDies', walkthrough, 'Munitions Bunker'),
      source('Обломки у подхода к боссу — заметки за ноябрь', notes, 'circular tile of junk'),
    ],
    terrain: [[[21, 126], [86, 56], [173, 16], [240, 21], [302, 61], [248, 131], [155, 151], [70, 139]]],
    tiles: [[18, 110, 44, 34], [248, 31, 50, 47]],
    rings: [[202, 61, 22]],
    routes: [
      { tone: 'gold', width: 5, points: [[39, 127], [79, 110], [112, 84], [161, 84], [198, 65], [238, 60], [260, 54]] },
      { tone: 'blue', dashed: true, points: [[113, 84], [100, 61], [95, 46]] },
    ],
    markers: [
      { at: [39, 127], tone: 'blue', cue: 'Лифт', target: 'Спустись и отыщи рельсы.', label: 'Лифт' },
      { at: [202, 61], tone: 'green', cue: 'Круглая площадка с обломками вагонеток', target: 'Ищи рядом контрольную точку и вход в Munitions Bunker.', label: 'Обломки' },
      { at: [274, 55], tone: 'red', cue: 'Rudja, the Dread Engineer', target: 'Победи её и освободи [[Risu]] из клетки. Затем возвращайся в караван.', label: 'Rudja' },
    ],
  },
  'caravan-after-risu': {
    title: 'После шахты открой Traitor’s Passage',
    caption: 'Вернись в караван, поговори с [[Risu]] и [[Asala]] и сразу выбери Traitor’s Passage на карте.',
    sources: [
      source('Прямой путь после освобождения Risu — Odealo', maps, 'There is no need to visit the Halani Gates separately'),
      source('Возвращение после шахты — GuyThatDies', walkthrough, 'Talk to Risu, then set off'),
      source('Диалоги у головной повозки — PoE2DB', database, 'both Risu & Sekhema Asala'),
    ],
    tiles: [[19, 50, 54, 59], [105, 50, 54, 59], [187, 50, 54, 59], [263, 50, 48, 59]],
    routes: [{ tone: 'gold', points: [[45, 80], [133, 80], [215, 80], [274, 80]] }],
    markers: [
      { at: [45, 80], tone: 'blue', cue: 'Караван', target: 'Возвращайся порталом после освобождения [[Risu]].', label: 'Возврат' },
      { at: [133, 80], tone: 'green', cue: '[[Risu]]', target: 'Поговори с ней в караване.', label: 'Risu' },
      { at: [215, 80], tone: 'green', cue: '[[Sekhema Asala]]', target: 'Поговори у головной повозки, если направление ещё закрыто.', label: 'Asala' },
      { at: [288, 80], tone: 'gold', cue: 'Desert Map', target: 'Выбери Traitor’s Passage.', label: 'Карта' },
    ],
  },
  'traitors-passage': {
    title: 'Свитки на стенах ведут к Balbala',
    caption: 'У лестницы со статуями ищи развилку. Ветка с бумажными печатями ведёт к Balbala, другая — к The Halani Gates.',
    original: sourceUrl(maps, '4. Traitor'),
    sources: [
      source('Лестница, указ и бумажные печати — Odealo', maps, 'Decree of Imprisonment near a junction'),
      source('След из бумаг и Balbala — GuyThatDies', walkthrough, 'follow the trail of papers'),
      source('Две ветки — заметки за ноябрь', notes, 'pillar with the lore book'),
    ],
    terrain: [[[19, 112], [60, 76], [135, 60], [188, 17], [265, 17], [296, 46], [269, 72], [207, 82], [286, 103], [303, 135], [199, 145], [129, 109], [63, 145]]],
    tiles: [[224, 22, 52, 36], [248, 99, 48, 35]],
    routes: [
      { tone: 'gold', width: 4, points: [[40, 124], [77, 109], [125, 79], [164, 88], [213, 104], [255, 116]] },
      { tone: 'blue', dashed: true, points: [[125, 79], [161, 61], [174, 43], [204, 37], [237, 39]] },
    ],
    markers: [
      { at: [125, 79], tone: 'gold', cue: 'Лестница и Decree of Imprisonment', target: 'Возле развилки проверь стены на бумажные печати.', label: 'Развилка' },
      { at: [252, 38], tone: 'blue', cue: 'Бумажные печати на стенах', target: 'Ведут к Balbala, the Traitor. Победи её за Balbala’s Barya, если хочешь раннее восхождение.', label: 'Balbala' },
      { at: [271, 116], tone: 'green', cue: 'Другая ветка', target: 'Здесь продолжится сюжет в The Halani Gates.', label: 'Halani Gates' },
    ],
    tip: 'Если откладываешь Balbala, позже можно взять Djinn Barya с Watchful Twins в Deshar.',
  },
  'halani-pursuit': {
    title: 'Двое ворот с [[Asala]], затем Jamanra',
    caption: 'Держись цепочки мостов. Призывай [[Asala]] у закрытых ворот и проходи, когда она откроет путь.',
    original: sourceUrl(maps, '5. The Halani Gates'),
    sources: [
      source('Ворота и выход к буре — GuyThatDies', walkthrough, 'The third gate is broken'),
      source('Цепочка мостов и Asala — Odealo', maps, 'narrow route across several massive gates'),
      source('Jamanra, буря и три ветви — PoE2DB', database, 'the sandstorm is impassable'),
    ],
    tiles: [[25, 46, 42, 64], [91, 59, 37, 64], [158, 41, 45, 67], [227, 39, 53, 67]],
    routes: [{ tone: 'gold', width: 4, points: [[22, 94], [50, 81], [108, 94], [181, 74], [252, 72], [282, 99], [298, 123]] }],
    markers: [
      { at: [50, 81], tone: 'blue', cue: 'Первые двое ворот', target: 'Призывай [[Asala]] по приглашению и дождись, пока она откроет путь.', label: 'Asala' },
      { at: [181, 74], tone: 'gold', cue: 'Третьи ворота', target: 'Ворота сломаны. Иди прямо на арену.', label: 'Сломаны' },
      { at: [252, 72], tone: 'red', cue: 'Jamanra, the Risen King', target: 'После его отступления спустись и дойди до песчаной бури.', label: 'Jamanra' },
      { at: [298, 123], tone: 'green', cue: 'Буря перекрыла путь', target: 'Возвращайся к [[Zarka]] и [[Asala]]. На Desert Map откроются три сюжетные ветви.', label: 'Буря' },
    ],
  },
  'mastodon-badlands': {
    title: 'Ищи выход по направлению на мировой карте',
    caption: 'Сравни положение зон на World Map. Проверь ближайшие стены в сторону The Bone Pits, затем оставшийся край.',
    original: sourceUrl(maps, '6. Mastodon Badlands'),
    sources: [
      source('Относительное положение The Bone Pits — Odealo', maps, 'relative position of the Bone Pits'),
      source('Bone Effigy и необязательный проход — Odealo', maps, 'Open the Bone Effigy'),
      source('Поиск вдоль стены — заметки за ноябрь', notes, 'Search along the walls for the Bone Pit'),
      source('Effigy и обход — GuyThatDies', walkthrough, 'support gem in this zone from an Effigy'),
    ],
    terrain: [[[19, 101], [48, 52], [95, 35], [174, 15], [254, 37], [303, 84], [284, 118], [228, 143], [117, 142], [51, 129]]],
    routes: [
      { tone: 'gold', width: 4, points: [[70, 119], [35, 96], [57, 61], [108, 43], [159, 27], [211, 34]] },
      { tone: 'gold', dashed: true, points: [[70, 119], [115, 130], [224, 130], [267, 105], [280, 78], [253, 52]] },
      { tone: 'blue', dashed: true, points: [[92, 47], [124, 67], [152, 83]] },
    ],
    markers: [
      { at: [70, 119], tone: 'blue', cue: 'Путевая точка', target: 'Начни с её стороны, если направление по карте неочевидно.', label: 'Старт' },
      { at: [223, 35], tone: 'gold', cue: 'Край в сторону The Bone Pits', target: 'Если выход с первой стороны не нашёлся, проверь противоположный край.', label: 'Bone Pits?' },
      { at: [165, 86], tone: 'green', cue: 'Fossilised Memorial, если по пути', target: 'Открой Bone Effigy за камень поддержки.', label: 'Мемориал?' },
    ],
    tip: 'Lightless Passage ведёт к The Well of Souls для раскрытия Desecrated-модификаторов. Если эта механика пока не нужна, продолжай в The Bone Pits.',
  },
  'bone-pits': {
    title: 'За костяной аркой держи направление',
    caption: 'Запомни, куда смотрит арка из черепа у входа. Обойди костяную яму по краю и проверь дальнюю стену.',
    original: sourceUrl(maps, '7. The Bone Pits'),
    sources: [
      source('Арка, костяная яма и дальняя стена — Odealo', maps, 'passage beneath a large mastodon skull'),
      source('Ориентация от костяной арки — заметки за ноябрь', notes, 'orientation of the arch'),
      source('Гиены и Blackrib Pit — GuyThatDies', walkthrough, 'Kill every hyena'),
    ],
    terrain: [[[23, 77], [73, 38], [137, 16], [241, 22], [304, 50], [298, 110], [230, 146], [123, 143], [57, 126]]],
    rings: [[152, 82, 29]],
    routes: [{ tone: 'gold', width: 4, points: [[34, 107], [74, 91], [106, 105], [151, 128], [202, 113], [231, 84], [265, 63]] }],
    markers: [
      { at: [74, 91], tone: 'blue', cue: 'Костяная арка', target: 'Возьми её направление за ориентир, когда огибаешь яму.', label: 'Арка' },
      { at: [152, 82], tone: 'green', cue: 'Гиены по пути', target: 'Убивай встреченных, пока не выпадет Sun Clan Relic для Ancient Vows.', label: 'Костяная яма' },
      { at: [279, 58], tone: 'red', cue: 'Blackrib Pit у дальнего края', target: 'По возможности сосредоточь урон на Iktab первым. После победы над обоими забери Mastodon Tusks и сдай [[Zarka]].', label: 'Blackrib Pit' },
    ],
    tip: 'Если арены прямо по оси не видно, пройдись вдоль дальней стены. Вход может быть сдвинут.',
  },
  keth: {
    title: 'Змеи ведут к ветке Kabala',
    caption: 'Двигайся вглубь от входа. Проверь ветку со змеями, пока идёшь к мощёному выходу.',
    original: sourceUrl(maps, '8. Keth'),
    sources: [
      source('Змеи, Kabala и реликвия — GuyThatDies', walkthrough, 'Head the way the entrance faces'),
      source('Venom Pit и каменная мостовая — Odealo', maps, 'V-shaped sandy roof'),
      source('Красный кирпич у выхода — заметки за ноябрь', notes, 'sand to red brick'),
    ],
    terrain: [[[23, 96], [59, 54], [130, 25], [227, 19], [295, 31], [309, 77], [280, 124], [213, 143], [101, 142]]],
    tiles: [[106, 46, 59, 31], [221, 37, 69, 24]],
    routes: [
      { tone: 'gold', width: 4, points: [[34, 112], [79, 105], [135, 104], [185, 86], [223, 64], [273, 48]] },
      { tone: 'green', dashed: true, points: [[79, 105], [97, 80], [125, 71]] },
    ],
    markers: [
      { at: [135, 62], tone: 'red', cue: 'Вход в Venom Pit', target: 'Ищи выступ стены с V-образной песчаной крышей. Победи Kabala, Constrictor Queen и используй Book of Specialisation.', label: 'Kabala' },
      { at: [188, 87], tone: 'green', cue: 'Змеи на маршруте', target: 'Забери Kabala Clan Relic для Ancient Vows. При необходимости продолжи поиск в The Lost City.', label: 'Змеи' },
      { at: [288, 45], tone: 'gold', cue: 'Песок сменился каменной мостовой', target: 'Проверь проход в The Lost City.', label: 'Lost City' },
    ],
    tip: 'Если сначала прошёл The Bone Pits, Keth может дать камень умения более высокого уровня.',
  },
  'lost-city': {
    title: 'Мост соединяет две части руин',
    caption: 'У дальней стены первого квартала проверь оба края. Подход к мосту на миникарте может напоминать воронку.',
    original: sourceUrl(maps, '9. The Lost City'),
    sources: [
      source('V-образный подход и варианты моста — Odealo', maps, 'Its approach resembles a shield'),
      source('Где повернуть у стены — заметки за ноябрь', notes, 'look for a bridge to either the left or right'),
      source('Выход и реликвия — PoE2DB', database, 'search for the Buried Shrines'),
    ],
    terrain: [
      [[15, 114], [20, 52], [67, 31], [123, 49], [141, 83], [124, 125], [72, 147]],
      [[175, 80], [194, 41], [254, 15], [296, 32], [308, 90], [280, 123], [202, 131]],
    ],
    routes: [
      { tone: 'gold', width: 4, points: [[39, 124], [66, 97], [102, 64], [134, 57], [161, 64], [191, 62], [231, 47], [273, 46]] },
      { tone: 'blue', dashed: true, points: [[115, 65], [113, 102], [141, 116], [155, 101], [177, 107], [205, 96]] },
    ],
    markers: [
      { at: [39, 124], tone: 'blue', cue: 'Первый квартал', target: 'Иди к дальней стене. Если мост не встретился, пройди стену до другого угла.', label: 'Вход' },
      { at: [157, 64], tone: 'green', cue: 'Мост между кварталами', target: 'Один возможный проход показан сплошной линией, другой — пунктиром.', label: 'Мост' },
      { at: [287, 43], tone: 'gold', cue: 'Второй квартал', target: 'Продолжай от моста к дальней внешней стене до Buried Shrines.', label: 'Выход' },
    ],
    tip: 'Если нужен ещё один камень духа и видишь Golden Tomb, открой её по пути.',
  },
  'buried-shrines': {
    title: 'За мостами ищи зал в форме короны',
    caption: 'Мосты связывают две части подземелья. От переправы проверяй дальний край второй части.',
    original: sourceUrl(maps, '10. Buried Shrines'),
    sources: [
      source('Мосты и зал в форме короны — Odealo', maps, 'crown-like outline'),
      source('Пачки на мостах и Heart of Keth — GuyThatDies', walkthrough, 'two bridges that have guaranteed magic packs'),
      source('Everburning Cinders и Essence of Water — PoE2DB', database, 'ignite the Goddess'),
    ],
    terrain: [
      [[18, 59], [49, 38], [109, 37], [132, 56], [129, 128], [91, 147], [30, 133]],
      [[173, 53], [213, 42], [269, 51], [296, 83], [270, 130], [207, 139], [167, 107]],
      [[246, 57], [246, 32], [257, 38], [269, 26], [281, 38], [292, 32], [292, 57]],
    ],
    tiles: [[126, 55, 52, 11], [125, 108, 48, 11]],
    routes: [
      { tone: 'gold', width: 4, points: [[41, 120], [71, 95], [115, 59], [182, 59], [220, 84], [267, 68], [280, 42]] },
      { tone: 'blue', dashed: true, points: [[74, 97], [116, 113], [172, 113], [221, 87]] },
      { tone: 'green', points: [[269, 43], [282, 27], [289, 20]] },
    ],
    markers: [
      { at: [153, 59], tone: 'blue', cue: 'Мосты между частями', target: 'Если отстаёшь по уровню, зачисти плотные группы синих монстров на мостах.', label: 'Мосты' },
      { at: [269, 49], tone: 'red', cue: 'Зал с контуром короны', target: 'Через него ищи Heart of Keth и арену Azarian, the Forsaken Son.', label: 'Azarian' },
      { at: [299, 15], tone: 'green', cue: 'После Azarian', target: 'Поговори с [[Halani]], примени Everburning Cinders и забери Essence of Water. Сдай [[Zarka]].' },
    ],
    tip: 'Если найдёшь Elemental Offering, Topaz Ring полезен против молнии Jamanra, а Ruby Ring — если тяжело даётся огонь Azarian.',
  },
  'valley-titans': {
    title: 'Головы титанов ведут к печатям',
    caption: 'Отмечай проходы возле гигантских голов. Три Ancient Seals открывают Clasped Entry.',
    original: sourceUrl(maps, '11. Valley of the Titans'),
    sources: [
      source('Три головы, возврат и Medallion — Odealo', maps, 'three giant buried Titan heads'),
      source('Печати у Clasped Entry — GuyThatDies', walkthrough, 'Activate all three Ancient Seals'),
      ['Две реликвии для Ancient Vows — данные квеста', 'https://poe2db.tw/us/Ancient_Vows'],
    ],
    terrain: [[[18, 116], [42, 42], [111, 21], [188, 21], [255, 38], [305, 87], [274, 129], [192, 143], [91, 139]]],
    rings: [[75, 43, 16], [157, 48, 16], [237, 59, 16]],
    routes: [
      { tone: 'gold', width: 4, points: [[44, 115], [92, 98], [170, 93], [238, 103], [278, 117]] },
      { tone: 'gold', points: [[92, 98], [78, 79], [76, 53]] },
      { tone: 'gold', points: [[170, 93], [160, 77], [157, 59]] },
      { tone: 'gold', points: [[238, 103], [230, 85], [235, 69]] },
      { tone: 'blue', dashed: true, points: [[170, 93], [159, 111], [151, 124]] },
    ],
    markers: [
      { at: [75, 43], tone: 'gold', cue: 'Проходы возле голов', target: 'В конце каждого ищи Ancient Seal. Повтори у всех трёх голов.', label: 'Печати' },
      { at: [151, 131], tone: 'blue', cue: 'Medallion рядом с путевой точкой', target: 'Вставь Sun Clan Relic и Kabala Clan Relic. Выбери бонус чармов.', label: 'Medallion' },
      { at: [290, 121], tone: 'green', cue: 'Clasped Entry', target: 'Активируй контрольную точку при первом визите. Вернись после трёх печатей и войди в The Titan Grotto.', label: 'В Грот' },
    ],
    labels: [
      { at: [157, 48], text: 'Печать', tone: 'gold' },
      { at: [237, 59], text: 'Печать', tone: 'gold' },
    ],
    tip: 'Ancient Vows даёт дополнительный слот чарма и выбранный бонус. Вернись к Medallion позднее, если одной реликвии пока нет.',
  },
  'titan-grotto': {
    title: 'Чередуй коридоры, пока не выйдешь к арене',
    caption: 'Грот вытянут от входа. Проверь дальнюю стену: в разных картах арена смещается к одному из углов.',
    original: sourceUrl(maps, '12. The Titan Grotto'),
    sources: [
      source('Дальний край и варианты арены — Odealo', maps, 'The final arena is along the far edge'),
      source('Dais of Reckoning и The Flame Ruby — GuyThatDies', walkthrough, 'Dais of Reckoning'),
      source('Возврат к Zarka с рубином — PoE2DB', database, 'After defeating Zalmarath'),
    ],
    terrain: [[[17, 126], [22, 71], [66, 59], [85, 27], [206, 21], [299, 41], [304, 126], [248, 143], [167, 128], [68, 141]]],
    tiles: [[245, 34, 54, 33], [245, 106, 54, 31]],
    routes: [
      { tone: 'gold', width: 4, points: [[35, 118], [85, 96], [109, 61], [175, 62], [215, 89], [238, 77], [257, 53]] },
      { tone: 'blue', dashed: true, points: [[238, 77], [246, 102], [257, 116]] },
    ],
    markers: [
      { at: [35, 118], tone: 'blue', cue: 'Старт коридоров', target: 'Начни со стороны контрольной точки и держись направления от входа.', label: 'Вход' },
      { at: [271, 51], tone: 'red', cue: 'Dais of Reckoning', target: 'Проверь оба дальних угла, если арены не видно. Победи Zalmarath, the Colossus.', label: 'Арена?' },
      { at: [271, 121], tone: 'blue', cue: 'Другой вариант', target: 'Если первый угол пустой, ищи у той же дальней стены с другой стороны.', label: 'Арена?' },
    ],
    tip: 'После победы забери The Flame Ruby и отнеси его [[Zarka]].',
  },
  'horn-vastiri': {
    title: 'Три предмета для рога',
    caption: 'Ветви можно пройти в любом порядке. Этот маршрут оставляет долину напоследок, чтобы принести обе реликвии к Medallion за один визит.',
    original: sourceUrl(maps, 'Choose the Right Order for the Three Quest Branches'),
    sources: [
      source('Порядок и сдача трёх предметов — Odealo', maps, 'Complete the three Desert Map branches'),
      source('Zarka, рог и песчаная буря — GuyThatDies', walkthrough, 'Give the Flame Ruby to Zarka'),
      source('Рог используется у головной повозки — PoE2DB', database, 'Sound the Horn to clear'),
    ],
    tiles: [[11, 12, 77, 40], [11, 60, 77, 40], [11, 108, 77, 40], [137, 53, 52, 54], [240, 53, 65, 54]],
    routes: [
      { tone: 'gold', points: [[75, 31], [112, 31], [124, 63], [148, 75]] },
      { tone: 'blue', points: [[75, 80], [109, 80], [148, 80]] },
      { tone: 'green', points: [[75, 129], [112, 129], [124, 97], [148, 85]] },
      { tone: 'gold', width: 4, points: [[173, 80], [215, 80], [259, 80]] },
    ],
    markers: [
      { at: [48, 33], tone: 'gold', cue: 'Mastodon Badlands', target: 'В The Bone Pits возьми Mastodon Tusks.', step: 'mastodon-badlands', label: 'Бивни' },
      { at: [48, 81], tone: 'blue', cue: 'Keth', target: 'Из Buried Shrines принеси Essence of Water.', step: 'keth', label: 'Эссенция' },
      { at: [48, 130], tone: 'green', cue: 'Valley of the Titans', target: 'Из The Titan Grotto принеси The Flame Ruby.', step: 'valley-titans', label: 'Рубин' },
      { at: [276, 80], tone: 'gold', cue: 'После сдачи [[Zarka]]', target: 'Возьми рог, выбери The Halani Gates и используй его у головной повозки. Затем поговори с [[Asala]] и выбери Deshar.', label: 'Рог' },
    ],
    labels: [{ at: [163, 65], text: 'Zarka', tone: 'gold' }],
  },
  deshar: {
    title: 'Письмо у башен, выход отмечен огнями',
    caption: 'С песчаного участка переходи к башням. Ищи Fallen Dekhara у основания построек.',
    original: sourceUrl(maps, '13. Deshar'),
    sources: [
      source('Башни, Fallen Dekhara и зелёные пятна — Odealo', maps, 'Check the bases of the towers'),
      source('Письмо и мощёная дорога — GuyThatDies', walkthrough, 'look out for a path with bricks'),
      source('Сдача Final Letter — PoE2DB', database, 'for the Fallen Dekhara'),
    ],
    terrain: [[[12, 104], [46, 59], [100, 52], [146, 25], [227, 17], [302, 39], [307, 110], [222, 135], [154, 141], [49, 138]]],
    tiles: [[127, 54, 26, 32], [177, 90, 24, 32], [223, 47, 27, 32], [268, 31, 31, 37]],
    routes: [
      { tone: 'gold', width: 4, points: [[32, 121], [79, 104], [125, 107], [156, 102], [199, 82], [236, 75], [270, 56]] },
      { tone: 'green', dashed: true, points: [[125, 107], [114, 80], [99, 70]] },
    ],
    markers: [
      { at: [32, 121], tone: 'blue', cue: 'Песчаная часть', target: 'Продолжай к высоким строениям. Здесь можно подобрать Artificer’s Orb у The Unremembered, если встретишь.', label: 'Песок' },
      { at: [97, 68], tone: 'green', cue: 'Зелёные пятна в начале руин', target: 'Если нужен ключ к испытанию, проверь Watchful Twins и забери Djinn Barya.', label: 'Watchful Twins' },
      { at: [184, 112], tone: 'gold', cue: 'Fallen Dekhara у основания башни', target: 'Возьми Final Letter, сдай [[Shambrin]] при следующем визите и используй книгу очков.', label: 'Письмо?' },
      { at: [287, 48], tone: 'gold', cue: 'Мощёная дорога и огни у входа', target: 'Ведут к Path of Mourning у дальнего края.', label: 'Выход' },
    ],
  },
  'path-mourning': {
    title: 'По мостам держись направления от входа',
    caption: 'Смотри, с какой стороны Spires находятся на World Map. Ищи мосты, которые ведут туда через сеть платформ.',
    original: sourceUrl(maps, '14. Path of Mourning'),
    sources: [
      source('Платформы и общий вектор маршрута — Odealo', maps, 'round platforms connected by narrow bridges'),
      source('Выход в Spires — PoE2DB', database, 'interconnected rooms and narrow fortified walkways'),
      source('Камень поддержки на пути — GuyThatDies', walkthrough, 'support gem in this zone'),
    ],
    rings: [[37, 105, 22], [105, 79, 23], [185, 41, 23], [160, 122, 22], [232, 104, 19], [279, 55, 25]],
    routes: [
      { tone: 'gold', width: 4, points: [[37, 105], [105, 79], [185, 41], [260, 53]] },
      { tone: 'blue', dashed: true, points: [[105, 79], [160, 122], [232, 104], [265, 70]] },
    ],
    markers: [
      { at: [37, 105], tone: 'blue', cue: 'Направление первого моста', target: 'Используй его как ориентир для движения от входа.', label: 'Вход' },
      { at: [185, 41], tone: 'green', cue: 'На дальней стороне тупик', target: 'Проверь мост в соседний дальний угол. Пунктир показывает обход, а не обязательный путь.', label: 'Край' },
      { at: [279, 55], tone: 'gold', cue: 'Дальние платформы', target: 'Здесь ищи переход в The Spires of Deshar.', label: 'Выход' },
    ],
    tip: 'Если на пути появится Hushed Urn, можешь пройти встречу ради камня поддержки.',
  },
  'spires-deshar': {
    title: 'Проверь внутренние башни ради сопротивления',
    caption: 'Иди от входа к дальнему краю за Tor Gul. По пути проверяй платформы ближе к оси маршрута, чтобы не пропустить Sisters of Garukhan.',
    original: sourceUrl(maps, '15. The Spires of Deshar'),
    sources: [
      source('Сеть башен и контрольная точка у памятника — Odealo', maps, 'can occupy a more central platform'),
      source('Развилка и пробуждение статуй — GuyThatDies', walkthrough, 'To find the Sisters of Garukhan'),
      source('Награда и переход на The Dreadnought — PoE2DB', database, 'locate the Sisters of Garukhan'),
    ],
    tiles: [[22, 101, 46, 39], [102, 91, 48, 37], [133, 43, 56, 35], [204, 91, 42, 30], [255, 27, 49, 44]],
    routes: [
      { tone: 'gold', width: 4, points: [[44, 122], [122, 108], [222, 107], [253, 79], [270, 56]] },
      { tone: 'blue', dashed: true, points: [[122, 108], [137, 85], [156, 67]] },
    ],
    markers: [
      { at: [44, 122], tone: 'blue', cue: 'От входа по мостам', target: 'Если на развилке видишь контрольную точку, проверь эту сторону.', label: 'Вход' },
      { at: [161, 58], tone: 'green', cue: 'Sisters of Garukhan', target: 'Активируй памятник ради +10% сопротивления молнии. После активации статуи оживут.', label: 'Sisters?' },
      { at: [280, 49], tone: 'red', cue: 'Арена Tor Gul, the Defiler', target: 'После победы вернись к [[Asala]] в караван и открой The Dreadnought.', label: 'Tor Gul' },
    ],
    tip: 'Если бой со статуями тормозит проход, активируй ближайшую контрольную точку и вернись к памятнику после Tor Gul.',
  },
  'trial-sekhemas': {
    title: 'Ключ, комнаты испытания, алтарь',
    caption: 'Испытание можно пройти перед финалом акта или вернуться позже. Перед входом проверь, даст ли твоя Barya очки восхождения.',
    sources: [
      source('Ключи, типы комнат и первый босс — Odealo', maps, 'The Trial of the Sekhemas can be completed'),
      source('Доступ к испытанию и Relic Altar — PoE2DB', 'https://poe2db.tw/us/Ascent_to_Power', 'Find a Relic Altar'),
      source('Первые два очка — прохождение 0.5.5', 'https://pathofexile.gg/campaign/', 'Ascendancy Trials During the Campaign'),
    ],
    tiles: [[13, 54, 42, 52], [88, 25, 59, 37], [88, 96, 59, 37], [177, 54, 45, 53], [266, 54, 42, 53]],
    routes: [
      { tone: 'gold', points: [[35, 82], [65, 81], [93, 43], [135, 43], [174, 80], [197, 80], [273, 80]] },
      { tone: 'blue', dashed: true, points: [[65, 81], [97, 113], [134, 113], [174, 83]] },
    ],
    markers: [
      { at: [35, 82], tone: 'blue', cue: 'Relic Altar у входа', target: 'Вставь Balbala’s Barya или подходящую Djinn Barya из Deshar.', label: 'Ключ' },
      { at: [117, 44], tone: 'gold', cue: 'Перед выбором комнаты', target: 'Сравни штрафы. В Ritual и Chalice сосредоточься на целях комнаты.', label: 'Комнаты' },
      { at: [200, 80], tone: 'red', cue: 'Rattlecage, the Earthbreaker', target: 'Избегай извержений и тяжёлых ударов, чтобы сохранить Honour.', label: 'Rattlecage' },
      { at: [286, 80], tone: 'green', cue: 'Алтарь после босса', target: 'Взаимодействуй с ним, чтобы выбрать восхождение и получить первые два очка.', label: 'Восхождение' },
    ],
    tip: 'Если испытание не открыто на Desert Map, вернись за Balbala’s Barya и поговори с [[Zarka]].',
  },
  dreadnought: {
    title: 'Мосты между платформами ведут к головному вагону',
    caption: 'Двигайся вдоль каравана. На каждой площадке ищи мост дальше от входа. Короткие петли можно пропускать.',
    original: sourceUrl(maps, '17. The Dreadnought'),
    sources: [
      source('Платформы, мосты и подготовка — Odealo', maps, 'long chain of linked platforms'),
      source('Святилище рядом с караваном — Odealo', maps, 'leave through the upper-left exit'),
      source('Переход к Sandswept Marsh — PoE2DB', database, 'Travel to the Sandswept Marsh'),
      source('Где находится босс начиная с 0.5 — патчноут GGG', patchNotes, 'Removed the second dreadnaught area'),
    ],
    tiles: [[14, 86, 48, 45], [88, 63, 57, 58], [175, 60, 56, 62], [264, 37, 49, 60]],
    routes: [
      { tone: 'gold', width: 4, points: [[38, 107], [83, 100], [120, 91], [164, 92], [202, 85], [242, 80], [279, 64]] },
      { tone: 'blue', dashed: true, points: [[121, 91], [108, 67], [139, 69], [141, 90]] },
    ],
    markers: [
      { at: [38, 107], tone: 'blue', cue: 'Первый вагон', target: 'Держись цепочки платформ и переходов в одном направлении.', label: 'Вход' },
      { at: [202, 85], tone: 'green', cue: 'Узкие мосты', target: 'Если группы блокируют путь или нужен опыт, зачисти площадку перед следующим мостом.', label: 'Мосты' },
      { at: [287, 64], tone: 'red', cue: 'Головной вагон', target: 'Здесь финальный Jamanra, the Abomination. Подготовь сопротивление молнии.', label: 'Jamanra' },
    ],
    tip: 'После разговора с [[Asala]] на арене вернись в караван. Ищи [[The Hooded One]] в святилище через выход вверху слева. Затем выбери у [[Asala]] переход в Sandswept Marsh.',
  },
};
