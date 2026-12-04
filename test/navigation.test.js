import { test } from 'node:test';
import assert from 'node:assert/strict';
import { navigation } from '../site/data/navigation.js';

const insideDiagram = ([x, y]) => x >= 0 && x <= 320 && y >= 0 && y <= 160;

test('reviewed navigation diagrams show positions only in spatial schematics', () => {
  for (const [id, hint] of Object.entries(navigation)) {
    assert.ok(['map', 'landmarks', 'sequence'].includes(hint.view), id);
    if (hint.view === 'map') {
      assert.ok(hint.layoutNote, id);
      assert.ok(hint.routes.length > 0, id);
      assert.ok(hint.routes.every(({ points }) => points.length >= 2 && points.every(insideDiagram)), id);
      assert.ok(hint.markers.filter(({ at }) => at).length >= 2, id);
      assert.ok(hint.markers.every(({ at }) => !at || insideDiagram(at)), id);
    } else {
      for (const property of ['routes', 'labels', 'terrain', 'tiles', 'rings']) {
        assert.equal(hint[property], undefined, `${id}.${property}`);
      }
      assert.ok(hint.markers.every(({ at }) => !at), id);
    }
  }

  for (const id of ['grim-tangle', 'deshar']) {
    assert.equal(navigation[id].view, 'landmarks', id);
    assert.ok(navigation[id].layoutNote, id);
  }
});
