import fs from 'fs';
import path from 'path';
import type { BridgeScreenGraph, BridgeScreenGraphUser } from './types';

const GRAPH_DIR = path.join(process.cwd(), 'output');
const GENERATED_FILE = path.join(GRAPH_DIR, 'screen-graph.generated.json');
const USER_FILE = path.join(GRAPH_DIR, 'screen-graph.user.json');
const RESOLVED_FILE = path.join(GRAPH_DIR, 'screen-graph.resolved.json');

function ensureGraphDir() {
  fs.mkdirSync(GRAPH_DIR, { recursive: true });
}

export function writeGeneratedGraph(graph: BridgeScreenGraph): void {
  ensureGraphDir();
  fs.writeFileSync(GENERATED_FILE, JSON.stringify(graph, null, 2), 'utf8');
}

export function readGeneratedGraph(): BridgeScreenGraph | null {
  if (!fs.existsSync(GENERATED_FILE)) return null;
  return JSON.parse(fs.readFileSync(GENERATED_FILE, 'utf8')) as BridgeScreenGraph;
}

export function writeUserGraph(graph: BridgeScreenGraphUser): void {
  ensureGraphDir();
  fs.writeFileSync(USER_FILE, JSON.stringify(graph, null, 2), 'utf8');
}

export function readUserGraph(): BridgeScreenGraphUser {
  if (!fs.existsSync(USER_FILE)) {
    return { edgeOverrides: {}, addedEdges: [], screenOverrides: {} };
  }
  return JSON.parse(fs.readFileSync(USER_FILE, 'utf8')) as BridgeScreenGraphUser;
}

export function writeResolvedGraph(graph: BridgeScreenGraph): void {
  ensureGraphDir();
  fs.writeFileSync(RESOLVED_FILE, JSON.stringify(graph, null, 2), 'utf8');
}

export function readResolvedGraph(): BridgeScreenGraph | null {
  if (!fs.existsSync(RESOLVED_FILE)) return null;
  return JSON.parse(fs.readFileSync(RESOLVED_FILE, 'utf8')) as BridgeScreenGraph;
}
