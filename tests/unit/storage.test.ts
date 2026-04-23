import assert from 'node:assert/strict';
import { mergeGraphOverrides } from '../../src/prototype/screen-graph';

const generated = {
  version: 1 as const,
  generatedAt: '2026-04-22T00:00:00.000Z',
  screens: [
    { id: 'screen-a' },
    { id: 'screen-b' }
  ],
  edges: [
    {
      id: 'edge-1',
      fromScreenId: 'screen-a',
      toScreenId: 'screen-b',
      triggerNodeId: 'btn-a',
      triggerType: 'click' as const,
      transition: { type: 'dissolve' as const, durationMs: 300, source: 'figma' as const },
      source: 'figma' as const,
      confidence: 0.5,
      needsReview: true
    }
  ]
};

const user = {
  edgeOverrides: {
    'edge-1': {
      needsReview: false,
      transition: { type: 'slide-left' as const, durationMs: 240, source: 'user' as const }
    }
  },
  addedEdges: [
    {
      id: 'edge-2',
      fromScreenId: 'screen-b',
      toScreenId: 'screen-a',
      triggerNodeId: 'manual-screen-b',
      triggerType: 'click' as const,
      transition: { type: 'instant' as const, durationMs: 0, source: 'user' as const },
      source: 'user' as const,
      confidence: 1,
      needsReview: false
    }
  ]
};

const resolved = mergeGraphOverrides(generated as any, user);
assert.equal(resolved.edges[0].needsReview, false);
assert.equal(resolved.edges[0].transition.type, 'slide-left');
assert.equal(resolved.edges.length, 2);
assert.equal(resolved.edges[1].id, 'edge-2');
console.log('screen-graph merge test passed');
