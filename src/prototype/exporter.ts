import fs from 'fs';
import path from 'path';
import type { BridgeScreenGraph } from './types';

export function exportPrototypeBundle(input: {
  graph: BridgeScreenGraph;
  screens: Array<{ id: string; html: string }>;
}): string {
  const root = path.join(process.cwd(), 'output', 'prototype');
  const screensDir = path.join(root, 'screens');

  fs.mkdirSync(screensDir, { recursive: true });
  fs.writeFileSync(path.join(root, 'screen-graph.resolved.json'), JSON.stringify(input.graph, null, 2), 'utf8');

  for (const screen of input.screens) {
    fs.writeFileSync(path.join(screensDir, `${screen.id}.html`), screen.html, 'utf8');
  }

  fs.writeFileSync(path.join(root, 'runtime.js'), buildRuntimeScript(), 'utf8');
  fs.writeFileSync(path.join(root, 'index.html'), buildIndexHtml(), 'utf8');
  return root;
}

function buildIndexHtml(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Prototype Player</title>
    <style>
      html, body { margin: 0; padding: 0; width: 100%; height: 100%; }
      body { font-family: Arial, sans-serif; background: #111; color: #fff; }
      #screen-host { width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <main id="screen-host"></main>
    <script src="./runtime.js"></script>
  </body>
</html>`;
}

function buildRuntimeScript(): string {
  return `const state = { currentScreenId: null, graph: null };

async function loadGraph() {
  const response = await fetch('./screen-graph.resolved.json');
  state.graph = await response.json();
}

async function renderScreen(screenId) {
  const host = document.getElementById('screen-host');
  if (!host || !screenId) return;
  const response = await fetch('./screens/' + screenId + '.html');
  host.innerHTML = await response.text();
  state.currentScreenId = screenId;
}

async function navigateTo(edgeId) {
  if (!state.graph) return;
  const edge = (state.graph.edges || []).find((item) => item.id === edgeId);
  if (!edge) return;
  await renderScreen(edge.toScreenId);
}

document.addEventListener('click', async (event) => {
  const trigger = event.target && event.target.closest ? event.target.closest('[data-prototype-edge-id]') : null;
  if (!trigger) return;
  const edgeId = trigger.getAttribute('data-prototype-edge-id');
  if (edgeId) await navigateTo(edgeId);
});

(async function boot() {
  await loadGraph();
  const startScreenId = state.graph.startScreenId || (state.graph.screens && state.graph.screens[0] ? state.graph.screens[0].id : null);
  if (startScreenId) await renderScreen(startScreenId);
})();`;
}
