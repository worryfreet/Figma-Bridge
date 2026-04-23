import assert from 'node:assert/strict';
import { buildScreenGraphDraft } from '../../src/prototype/screen-graph';

const draft = buildScreenGraphDraft({
  pageId: 'page-1',
  pageName: 'Main',
  screens: [
    { id: 'screen-a', name: 'Screen A', figmaNodeId: '10:1', bounds: { x: 0, y: 0, width: 375, height: 812 } },
    { id: 'screen-b', name: 'Screen B', figmaNodeId: '10:2', bounds: { x: 400, y: 0, width: 375, height: 812 } }
  ],
  prototypeEdges: [
    { sourceNodeId: 'btn-a', fromScreenId: 'screen-a', toScreenId: 'screen-b', triggerType: 'click', transition: { type: 'dissolve', durationMs: 300 } }
  ]
});

assert.equal(draft.screens.length, 2);
assert.equal(draft.edges.length, 1);
assert.equal(draft.edges[0].needsReview, true);
assert.equal(draft.edges[0].transition.type, 'dissolve');
assert.equal(draft.edges[0].fromScreenId, 'screen-a');
console.log('screen-graph contract test passed');
