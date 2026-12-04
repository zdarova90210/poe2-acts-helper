import { acts, findPosition, startingStep, summaryId } from './data/campaign.js';

export const storageKey = 'wraeclast-campaign-progress';
const version = 1;
const stepIds = new Set(acts.flatMap((act) => act.steps.map(({ id }) => id)));
const rewardIds = new Set(acts.flatMap((act) => act.rewards.map(({ id }) => id)));

export function newRun() {
  return { version, current: startingStep, completed: [], claimed: [] };
}

function knownIds(ids, allowed) {
  return Array.isArray(ids) ? [...new Set(ids.filter((id) => allowed.has(id)))] : [];
}

export function readProgress(storage) {
  try {
    const raw = storage.getItem(storageKey);
    if (raw === null) return { run: newRun(), available: true };
    const saved = JSON.parse(raw);
    if (saved?.version !== version) return { run: newRun(), available: false };

    const completed = knownIds(saved.completed, stepIds);
    const currentAct = findPosition(saved.current)?.act || acts.find(({ number }) => number === saved.act);
    const current = findPosition(saved.current)
      ? saved.current
      : currentAct?.steps.find(({ id }) => !completed.includes(id))?.id
        || (currentAct ? summaryId(currentAct) : startingStep);
    return {
      run: { version, current, completed, claimed: knownIds(saved.claimed, rewardIds) },
      available: true,
    };
  } catch {
    return { run: newRun(), available: false };
  }
}

export function writeProgress(storage, run) {
  try {
    const act = findPosition(run.current)?.act.number;
    storage.setItem(storageKey, JSON.stringify({ ...run, act }));
    return true;
  } catch {
    return false;
  }
}

export function setActCompleted(run, act, checked) {
  const ids = new Set(act.steps.map(({ id }) => id));
  const otherActs = run.completed.filter((id) => !ids.has(id));
  return { ...run, completed: checked ? [...otherActs, ...ids] : otherActs };
}

export function completeStep(run, id, next) {
  return { ...run, current: next, completed: [...new Set([...run.completed, id])] };
}

export function setReward(run, id, checked) {
  const claimed = run.claimed.filter((item) => item !== id);
  return { ...run, claimed: checked ? [...claimed, id] : claimed };
}

export function rewardTotals(act, claimed) {
  return act.rewards.reduce((totals, reward) => {
    if (reward.kind === 'passives' || reward.kind === 'spirit') {
      totals[reward.kind].total += reward.value;
      if (claimed.includes(reward.id)) totals[reward.kind].collected += reward.value;
    }
    return totals;
  }, {
    passives: { collected: 0, total: 0 },
    spirit: { collected: 0, total: 0 },
  });
}
