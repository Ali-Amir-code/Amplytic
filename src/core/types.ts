export type Domain = 'analog' | 'digital' | 'mixed' | 'utility';

export interface PinDefinition {
  id: string;
  name: string;
  kind: 'input' | 'output' | 'bidirectional' | 'power' | 'ground';
}

export interface ComponentSchema {
  type: string;
  displayName: string;
  description: string;
  domain: Domain;
  category: string;
  tags: string[];
  icon: string;
  pins: PinDefinition[];
  defaultProps: Record<string, number | string | boolean>;
  documentation: string;
  simulate?: (ctx: SimulationContext) => SimulationOutput;
}

export interface ComponentInstance {
  id: string;
  type: string;
  name: string;
  x: number;
  y: number;
  rotation: 0 | 90 | 180 | 270;
  flipped: boolean;
  locked: boolean;
  groupId?: string;
  props: Record<string, number | string | boolean>;
}

export interface Connection {
  id: string;
  fromComponentId: string;
  fromPinId: string;
  toComponentId: string;
  toPinId: string;
}

export interface Probe {
  id: string;
  kind: 'voltage' | 'current' | 'frequency' | 'logic' | 'power';
  connectionId: string;
  label?: string;
}

export interface SimulationSettings {
  stepMs: number;
  realtime: boolean;
  maxIterations: number;
}

export interface ProjectDocument {
  schemaVersion: 1;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  viewport: { x: number; y: number; zoom: number };
  components: ComponentInstance[];
  connections: Connection[];
  probes: Probe[];
  simulation: SimulationSettings;
}

export interface SimulationContext {
  component: ComponentInstance;
  getNodeValue: (componentId: string, pinId: string) => number | boolean | null;
  tick: number;
}

export interface SimulationOutput {
  pinValues?: Record<string, number | boolean>;
  warnings?: string[];
}

export interface SimulationSnapshot {
  tick: number;
  timestamp: number;
  nodeValues: Record<string, number | boolean>;
  warnings: string[];
  errors: string[];
}

export interface ValidationIssue {
  severity: 'error' | 'warning';
  message: string;
  componentId?: string;
  connectionId?: string;
}
