import { acts } from './data/campaign.js';

// Quest items mentioned only in prose or named as rewards, plus spellings used in the guide.
const additionalItems = [
  'Head of the Winter Wolf', 'Gembloom Skull', 'Djinn Barya', 'Book of Specialisation',
  'Venom Draught', 'The Flame Core', 'Gemrot Skull', 'The Hammer of Kamasa', 'Sacrificial Dagger',
  'Verisium Spikes', 'Mist-shrouded Tome', 'Humming Pearl', 'Tattoo of Hinekora',
  'Kaom’s Lesson', 'Rakiata’s Lesson', 'Medium Soul Cores', 'Torn Map Pieces',
];
const additionalBossNames = [
  'Beira', 'Silverfist', 'Viper', 'Yama', 'The Blind Beast', 'Watchful Twins', 'Rattlecage, the Earthbreaker',
  'Tavakai, the Fallen', 'Tavakai, the Consumed',
];
const objectives = acts.flatMap(({ steps, rewards }) => steps.flatMap((step) =>
  (step.objectives ?? []).map(({ name, kind, item, reward }) => ({
    name: name ?? rewards.find(({ id }) => id === reward)?.name, kind, item,
  }))));
const objectiveItems = objectives.flatMap(({ item, kind, name }) => [item, kind === 'item' ? name : null]).filter(Boolean);
const objectiveBosses = objectives.filter(({ kind, name }) => kind === 'boss' && name).flatMap(({ name }) => name.split(' и '));
const bossNames = [...objectiveBosses, ...additionalBossNames];

function namePattern(names) {
  const shortNames = names.filter((name) => name.startsWith('The ')).map((name) => name.slice(4));
  return [...new Set([...names, ...shortNames])].sort((a, b) => b.length - a.length).map((name) => name
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/['’]/g, "['’]")).join('|');
}

const itemPattern = namePattern([...objectiveItems, ...additionalItems]);
const bossPattern = namePattern([...bossNames, ...bossNames.map((name) => name.split(',')[0])]);
const word = '[\\p{L}\\p{N}_]';
const rarityKinds = ['normal', 'magic', 'rare'];
const inlineClasses = { npc: 'npc-name', item: 'objective-item', boss: 'boss-name', reward: 'reward-effect' };

// Untyped brackets mark NPCs. Tags record the intended meaning of inline bonuses and rarities.
// Match item names before boss aliases such as Balbala, and keep the full name of Una’s Lute Box intact.
const guideTokens = new RegExp(
  `\\[\\[(?:(?<style>reward|normal|magic|rare):)?(?<label>[^\\r\\n]+?)\\]\\]|(?<!${word})(?:(?<item>${itemPattern})(?!${word}| Box\\b)|(?<boss>${bossPattern})(?!${word}|['’]s\\b))`, 'gu',
);

export const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

export function* guideParts(text) {
  const value = String(text);
  let start = 0;
  for (const match of value.matchAll(guideTokens)) {
    if (match.index > start) yield { text: value.slice(start, match.index) };
    const { style, label, item, boss } = match.groups;
    if (label) yield { text: label, kind: style ?? 'npc' };
    else if (item) yield { text: item, kind: 'item' };
    else yield { text: boss, kind: 'boss' };
    start = match.index + match[0].length;
  }
  if (start < value.length) yield { text: value.slice(start) };
}

export function guideText(text) {
  return Array.from(guideParts(text), ({ text, kind }) => {
    const safeText = escape(text);
    if (rarityKinds.includes(kind)) return `<b data-rarity="${kind}">${safeText}</b>`;
    return kind ? `<b class="${inlineClasses[kind]}">${safeText}</b>` : safeText;
  }).join('');
}
