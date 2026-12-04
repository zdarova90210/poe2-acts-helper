import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guideParts, guideText } from '../site/guide-text.js';

test('guide copy highlights named items alongside NPCs', () => {
  assert.equal(guideText('Возьми Final Letter и сдай [[Shambrin]].'),
    'Возьми <b class="objective-item">Final Letter</b> и сдай <b class="npc-name">Shambrin</b>.');
  assert.equal(guideText('Забери Essence of Water, Medium Soul Cores и Verisium Spikes.'),
    'Забери <b class="objective-item">Essence of Water</b>, <b class="objective-item">Medium Soul Cores</b> и <b class="objective-item">Verisium Spikes</b>.');
});

test('guide copy preserves apostrophes and leaves container names intact', () => {
  assert.equal(guideText('Una’s Lute и Una\'s Lute'),
    '<b class="objective-item">Una’s Lute</b> и <b class="objective-item">Una&#39;s Lute</b>');
  assert.equal(guideText('Открой Una\'s Lute Box & проверь <сундук>.'),
    'Открой Una&#39;s Lute Box &amp; проверь &lt;сундук&gt;.');
});

test('boss aliases respect full names, nearby quest items and NPC context', () => {
  assert.equal(guideText('Победи Balbala, the Traitor и забери Balbala’s Barya.'),
    'Победи <b class="boss-name">Balbala, the Traitor</b> и забери <b class="objective-item">Balbala’s Barya</b>.');
  assert.equal(guideText('К Doryani, Royal Thaumaturge. После боя поговори с [[Doryani]].'),
    'К <b class="boss-name">Doryani, Royal Thaumaturge</b>. После боя поговори с <b class="npc-name">Doryani</b>.');
  assert.equal(guideText('У [[Halani]] оканчивается путь через The Halani Gates.'),
    'У <b class="npc-name">Halani</b> оканчивается путь через The Halani Gates.');
});

test('reward and rarity tags work in both guide text and map labels', () => {
  assert.equal(guideText('[[magic:Синие]] монстры. Награда — [[reward:+2 очка]].'),
    '<b data-rarity="magic">Синие</b> монстры. Награда — <b class="reward-effect">+2 очка</b>.');
  assert.deepEqual([...guideParts('Дом [[Una]]')], [{ text: 'Дом ' }, { text: 'Una', kind: 'npc' }]);
  assert.deepEqual([...guideParts('Draven?')], [{ text: 'Draven', kind: 'boss' }, { text: '?' }]);
});
