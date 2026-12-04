export const experienceSource = [
  'Порог опыта за отставание — замеры GuyThatDies',
  'https://mobalytics.gg/poe-2/profile/guythatdies/guides/how-to-campaign-exp#:~:text=EXP%20Penalty%20Threshold',
];

export function minimumLevelForExperience(monsterLevel) {
  if (!Number.isInteger(monsterLevel) || monsterLevel < 1) return null;

  let level = Math.max(1, monsterLevel - 3 - Math.floor(monsterLevel / 16));
  while (monsterLevel - level > 3 + Math.floor(level / 16)) level += 1;
  return level;
}
