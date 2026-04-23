import type { BridgeScreenGraph, BridgeScreenGraphUser, BridgeTransitionType } from './types';

type DraftScreen = {
  id: string;
  name: string;
  figmaNodeId: string;
  bounds: { x: number; y: number; width: number; height: number };
  relativeBounds?: { x: number; y: number; width: number; height: number };
};

type DraftEdge = {
  sourceNodeId: string;
  fromScreenId: string;
  toScreenId: string;
  triggerType: 'click' | 'drag' | 'key' | 'auto';
  transition?: { type?: string; durationMs?: number };
};

export function buildScreenGraphDraft(input: {
  pageId: string;
  pageName: string;
  screens: DraftScreen[];
  prototypeEdges: DraftEdge[];
}): BridgeScreenGraph {
  return {
    version: 1,
    generatedAt: new Date(0).toISOString(),
    screens: input.screens.map((screen) => ({
      ...screen,
      pageId: input.pageId,
      pageName: input.pageName,
      status: 'detected'
    })),
    edges: input.prototypeEdges.map((edge, index) => ({
      id: `edge-${index + 1}`,
      fromScreenId: edge.fromScreenId,
      toScreenId: edge.toScreenId,
      triggerNodeId: edge.sourceNodeId,
      triggerType: edge.triggerType,
      transition: {
        type: normalizeTransitionType(edge.transition?.type),
        durationMs: edge.transition?.durationMs ?? 0,
        source: 'figma'
      },
      source: 'figma',
      confidence: 0.5,
      needsReview: true
    }))
  };
}

export function mergeGraphOverrides(generated: BridgeScreenGraph, user?: Partial<BridgeScreenGraphUser> | null): BridgeScreenGraph {
  const edgeOverrides = user?.edgeOverrides || {};
  const addedEdges = Array.isArray(user?.addedEdges) ? user.addedEdges : [];
  return {
    ...generated,
    edges: [
      ...generated.edges.map((edge) => {
        const override = edgeOverrides[edge.id];
        if (!override) return edge;
        return {
          ...edge,
          ...override,
          transition: {
            ...edge.transition,
            ...(override.transition || {})
          }
        };
      }),
      ...addedEdges
    ]
  };
}

function normalizeTransitionType(type?: string): BridgeTransitionType {
  switch (type) {
    case 'dissolve':
    case 'slide-left':
    case 'slide-right':
    case 'slide-up':
    case 'slide-down':
    case 'instant':
      return type;
    default:
      return 'instant';
  }
}
