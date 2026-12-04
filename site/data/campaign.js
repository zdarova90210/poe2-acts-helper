import { actOne } from './act-1.js';
import { actTwo } from './act-2.js';
import { actThree } from './act-3.js';
import { actFour } from './act-4.js';

export const campaign = {
  previewPatch: '0.5.5h',
  targetPatch: '1.0',
  reviewedOn: '4 декабря 2026',
  releaseSource: 'https://store.steampowered.com/news/app/2694490/view/698779962638862661?l=english',
};

export const acts = [actOne, actTwo, actThree, actFour];
export const startingStep = acts[0].steps[0].id;
export const stepIndex = new Map(acts.flatMap((act) => act.steps.map((step, index) => [
  step.id, { act, step, index },
])));

export function summaryId(act) {
  return `act-${act.number}-summary`;
}

export function findPosition(id) {
  const position = stepIndex.get(id);
  if (position) return position;
  const act = acts.find((item) => summaryId(item) === id);
  return act ? { act, step: null, index: act.steps.length } : null;
}

export function nextPosition({ act, index }) {
  return act.steps[index + 1]?.id || summaryId(act);
}
