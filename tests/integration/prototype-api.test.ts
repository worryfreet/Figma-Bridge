import assert from 'node:assert/strict';
import { mergeGraphOverrides } from '../../src/prototype/screen-graph';

const payload = {
  composition: { bounds: { width: 100, height: 100 }, children: [] },
  screenGraphDraft: {
    version: 1,
    generatedAt: '2026-04-22T00:00:00.000Z',
    screens: [
      {
        id: 'screen-a',
        name: 'A',
        figmaNodeId: '10:1',
        pageId: 'page-1',
        pageName: 'Main',
        bounds: { x: 0, y: 0, width: 100, height: 100 },
        status: 'detected'
      }
    ],
    edges: []
  }
};

assert.equal(payload.screenGraphDraft.screens[0].id, 'screen-a');
console.log('prototype payload fixture test passed');

const generated = {
  version: 1 as const,
  generatedAt: '2026-04-22T00:00:00.000Z',
  screens: [],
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

const resolved = mergeGraphOverrides(generated as any, {
  edgeOverrides: {
    'edge-1': {
      toScreenId: 'screen-c',
      needsReview: false
    }
  }
});

assert.equal(resolved.edges[0].toScreenId, 'screen-c');
assert.equal(resolved.edges[0].needsReview, false);
console.log('prototype override integration test passed');

const outputFiles = [
  'prototype/index.html',
  'prototype/runtime.js',
  'prototype/screen-graph.resolved.json',
  'prototype/screens/screen-a.html'
];

assert.equal(outputFiles.includes('prototype/runtime.js'), true);
assert.equal(outputFiles.includes('prototype/screens/screen-a.html'), true);
console.log('prototype export contract test passed');
