import { ComponentRegistry } from './registry';
import { ProjectDocument, SimulationSnapshot } from './types';
import { validateProject } from './validation';

export class SimulatorEngine {
  constructor(private readonly registry: ComponentRegistry) {}

  runStep(project: ProjectDocument, tick: number): SimulationSnapshot {
    const issues = validateProject(project, this.registry);
    const errors = issues.filter((i) => i.severity === 'error').map((i) => i.message);
    const warnings = issues.filter((i) => i.severity === 'warning').map((i) => i.message);
    const nodeValues: Record<string, number | boolean> = {};

    for (const component of project.components) {
      const schema = this.registry.get(component.type);
      const output = schema.simulate?.({
        component,
        tick,
        getNodeValue: (componentId, pinId) => nodeValues[`${componentId}:${pinId}`] ?? null,
      });

      if (output?.pinValues) {
        for (const [pinId, value] of Object.entries(output.pinValues)) {
          nodeValues[`${component.id}:${pinId}`] = value;
        }
      }
      if (output?.warnings) warnings.push(...output.warnings);
    }

    return { tick, timestamp: Date.now(), nodeValues, warnings, errors };
  }
}
