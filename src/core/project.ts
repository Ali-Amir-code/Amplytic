import { ProjectDocument } from './types';

let idSeed = 0;
export const nextId = (prefix: string): string => `${prefix}_${++idSeed}`;

export function createEmptyProject(name = 'Untitled Circuit'): ProjectDocument {
  const now = new Date().toISOString();
  return {
    schemaVersion: 1,
    id: nextId('project'),
    name,
    createdAt: now,
    updatedAt: now,
    viewport: { x: 0, y: 0, zoom: 1 },
    components: [],
    connections: [],
    probes: [],
    simulation: { stepMs: 16, realtime: true, maxIterations: 64 },
  };
}
