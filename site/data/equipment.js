import { sourceUrl } from './source-link.js';

export const equipmentReview = { patch: '0.5.5h', date: '4 декабря 2026' };

export const equipment = {
  flask: {
    title: 'Фласки здоровья и маны',
    levelLabel: 'Ур. персонажа',
    valueLabel: 'База фласки',
    source: sourceUrl('https://poe2db.tw/us/Flasks', 'Flask /18'),
    tiers: [
      [1, 'Lesser'], [4, 'Medium'], [10, 'Greater'], [16, 'Grand'],
      [23, 'Giant'], [30, 'Colossal'], [40, 'Gargantuan'],
      [50, 'Transcendent'], [60, 'Ultimate'],
    ],
  },
  boots: {
    title: 'Скорость бега на ботинках',
    levelLabel: 'Ур. предмета',
    valueLabel: 'Скорость бега',
    source: sourceUrl('https://poe2db.tw/us/Movement_speed', "Runner's"),
    tiers: [[1, '+10%'], [16, '+15%'], [33, '+20%'], [46, '+25%'], [65, '+30%'], [82, '+35%']],
  },
};

export function equipmentReminders(acts) {
  const reminders = new Map();
  let previousLevel = 1;

  for (const { steps } of acts) {
    for (const step of steps) {
      const level = step.areaLevel ?? step.baseAreaLevel ?? step.areaLevelRange?.[0];
      if (!level || level <= previousLevel || ['optional', 'conditional'].includes(step.kind)) continue;

      const upgrades = {};
      for (const [id, { tiers }] of Object.entries(equipment)) {
        const tier = tiers.findLast(([required]) => required > previousLevel && required <= level);
        if (tier) upgrades[id] = tier[0];
      }
      if (Object.keys(upgrades).length) reminders.set(step.id, upgrades);
      previousLevel = level;
    }
  }
  return reminders;
}
