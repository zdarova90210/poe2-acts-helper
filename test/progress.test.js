import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acts, findPosition, nextPosition, startingStep, summaryId } from '../site/data/campaign.js';
import { minimumLevelForExperience } from '../site/data/experience.js';
import { navigation } from '../site/data/navigation.js';
import { tips } from '../site/data/tips.js';
import {
  completeStep, newRun, readProgress, rewardTotals, setActCompleted,
  setReward, storageKey, writeProgress,
} from '../site/progress.js';

function memoryStorage(initial) {
  const records = new Map(initial === undefined ? [] : [[storageKey, initial]]);
  return {
    getItem: (key) => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
  };
}

test('every step and reward has a unique ID and each reference resolves', () => {
  const ids = new Set();
  const usedMaps = new Set();
  for (const act of acts) {
    const positions = [...act.steps.map(({ id }) => id), summaryId(act)];
    for (const [index, step] of act.steps.entries()) {
      assert.ok(!ids.has(step.id));
      ids.add(step.id);
      assert.equal(nextPosition(findPosition(step.id)), positions[index + 1]);
      if (step.tip) assert.ok(tips[step.tip]);
      assert.ok(step.task || step.objectives?.length, step.id);
      const objectiveRewards = new Set();
      for (const objective of step.objectives ?? []) {
        assert.ok(['boss', 'item', 'interaction'].includes(objective.kind), step.id);
        assert.ok(objective.name || objective.reward, step.id);
        assert.ok([objective.reward, objective.item, objective.result].filter(Boolean).length <= 1, step.id);
        if (objective.reward) {
          const reward = act.rewards.find(({ id }) => id === objective.reward);
          assert.equal(reward?.step, step.id);
          assert.ok(!objectiveRewards.has(objective.reward));
          objectiveRewards.add(objective.reward);
        }
      }
      if (act.number <= 4) assert.ok(step.navigation, `${step.name} is missing navigation guidance`);
      if (step.navigation) {
        const hint = navigation[step.navigation];
        assert.ok(hint?.sources.length);
        for (const marker of hint.markers) {
          if (marker.step) assert.equal(findPosition(marker.step)?.act, act);
        }
        usedMaps.add(step.navigation);
      }
    }
    for (const reward of act.rewards) {
      assert.ok(!ids.has(reward.id));
      ids.add(reward.id);
      assert.equal(findPosition(reward.step)?.act, act);
      assert.ok(findPosition(reward.step).step.objectives?.some((objective) => objective.reward === reward.id), reward.id);
    }
  }
  assert.deepEqual([...usedMaps].sort(), Object.keys(navigation).sort());
});

test('the campaign experience floor uses the player level at each 16-level boundary', () => {
  const cases = [[1, 1], [4, 1], [18, 15], [19, 16], [20, 16], [21, 17], [28, 24],
    [35, 31], [36, 32], [37, 32], [52, 47], [53, 48], [54, 48]];

  for (const [monsterLevel, playerLevel] of cases) {
    assert.equal(minimumLevelForExperience(monsterLevel), playerLevel, `zone level ${monsterLevel}`);
  }
  assert.equal(minimumLevelForExperience(undefined), null);
});

test('step and reward marks are restored on a later visit', () => {
  const storage = memoryStorage();
  const next = nextPosition(findPosition(startingStep));
  const run = setReward(completeStep(newRun(), startingStep, next), 'freythorn-spirit', true);
  assert.equal(writeProgress(storage, run), true);
  assert.deepEqual(readProgress(storage), { run, available: true });
  assert.deepEqual(rewardTotals(acts[0], run.claimed).spirit, { collected: 30, total: 30 });
});

test('bulk marking and clearing affect only steps of the selected act', () => {
  const current = acts[1].steps[0].id;
  const run = { ...newRun(), completed: [current], current, claimed: ['crowbell-passives'] };
  const marked = setActCompleted(run, acts[0], true);
  assert.equal(marked.completed.length, acts[0].steps.length + 1);
  assert.deepEqual(setActCompleted(marked, acts[0], false), run);
});

test('if the saved step was removed, other persistent marks survive', () => {
  const storage = memoryStorage(JSON.stringify({
    version: 1, act: 1, current: 'removed-step',
    completed: [startingStep, 'removed-step'], claimed: ['freythorn-spirit'],
  }));
  const { run } = readProgress(storage);
  assert.equal(run.current, nextPosition(findPosition(startingStep)));
  assert.deepEqual(run.completed, [startingStep]);
  assert.deepEqual(run.claimed, ['freythorn-spirit']);
});

test('unavailable or newer storage is reported without rewriting it', () => {
  const saved = JSON.stringify({ version: 2 });
  const newer = memoryStorage(saved);
  assert.equal(readProgress(newer).available, false);
  assert.equal(newer.getItem(storageKey), saved);
  const denied = { getItem() { throw new Error('Disabled'); } };
  assert.deepEqual(readProgress(denied), { run: newRun(), available: false });
});
