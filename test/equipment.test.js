import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acts } from '../site/data/campaign.js';
import { equipmentReminders } from '../site/data/equipment.js';

test('equipment reminders appear on the first suitable route step', () => {
  const reminders = equipmentReminders(acts);

  assert.equal(reminders.has('riverbank'), false);
  assert.deepEqual(reminders.get('grelwood'), { flask: 4 });
  assert.equal(reminders.has('grelwood-seals'), false);
  assert.deepEqual(reminders.get('hunting-grounds'), { flask: 10 });
  assert.deepEqual(reminders.get('vastiri-outskirts'), { flask: 16, boots: 16 });
  assert.deepEqual(reminders.get('kedge-bay'), { boots: 46 });
  assert.equal(reminders.has('journeys-end'), false);
  assert.equal(reminders.has('plunders-point'), false);
  assert.deepEqual(reminders.get('arastas'), { flask: 50 });
});
