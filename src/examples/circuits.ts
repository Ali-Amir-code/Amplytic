import { ProjectDocument } from '../core/types';

export const exampleCircuits: ProjectDocument[] = [
  {
    schemaVersion: 1,
    id: 'example_rc',
    name: 'RC Filter Demo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    viewport: { x: 0, y: 0, zoom: 1 },
    components: [
      { id: 'vs1', type: 'voltage_source', name: 'V1', x: 120, y: 100, rotation: 0, flipped: false, locked: false, props: { voltage: 5 } },
      { id: 'r1', type: 'resistor', name: 'R1', x: 260, y: 100, rotation: 0, flipped: false, locked: false, props: { resistance: 1000 } },
      { id: 'c1', type: 'capacitor', name: 'C1', x: 380, y: 180, rotation: 0, flipped: false, locked: false, props: { capacitance: 0.000001 } },
      { id: 'gnd', type: 'ground', name: 'GND', x: 380, y: 260, rotation: 0, flipped: false, locked: false, props: {} }
    ],
    connections: [
      { id: 'w1', fromComponentId: 'vs1', fromPinId: 'b', toComponentId: 'r1', toPinId: 'a' },
      { id: 'w2', fromComponentId: 'r1', fromPinId: 'b', toComponentId: 'c1', toPinId: 'a' },
      { id: 'w3', fromComponentId: 'c1', fromPinId: 'b', toComponentId: 'gnd', toPinId: 'a' }
    ],
    probes: [{ id: 'p1', kind: 'voltage', connectionId: 'w2', label: 'Vout' }],
    simulation: { stepMs: 16, realtime: true, maxIterations: 64 }
  }
];
