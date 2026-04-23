export type BridgeTransitionType =
  | 'instant'
  | 'dissolve'
  | 'slide-left'
  | 'slide-right'
  | 'slide-up'
  | 'slide-down';

export type BridgeScreen = {
  id: string;
  name: string;
  figmaNodeId: string;
  pageId: string;
  pageName: string;
  bounds: { x: number; y: number; width: number; height: number };
  relativeBounds?: { x: number; y: number; width: number; height: number };
  status: 'detected' | 'confirmed' | 'ignored';
};

export type BridgeTransition = {
  type: BridgeTransitionType;
  durationMs: number;
  easing?: string;
  source: 'figma' | 'user' | 'default';
};

export type BridgeEdge = {
  id: string;
  fromScreenId: string;
  toScreenId: string;
  triggerNodeId: string;
  triggerType: 'click' | 'drag' | 'key' | 'auto';
  transition: BridgeTransition;
  source: 'figma' | 'user' | 'mixed';
  confidence: number;
  needsReview: boolean;
};

export type BridgeScreenGraph = {
  version: 1;
  generatedAt: string;
  screens: BridgeScreen[];
  edges: BridgeEdge[];
};

export type BridgeScreenGraphUser = {
  edgeOverrides: Record<
    string,
    Partial<Omit<BridgeEdge, 'transition'>> & {
      transition?: Partial<BridgeTransition>;
    }
  >;
  addedEdges: BridgeEdge[];
  screenOverrides: Record<string, Record<string, unknown>>;
};
