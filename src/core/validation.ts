import { ComponentRegistry } from './registry';
import { ProjectDocument, ValidationIssue } from './types';

export function validateProject(project: ProjectDocument, registry: ComponentRegistry): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  for (const component of project.components) {
    try {
      registry.get(component.type);
    } catch {
      issues.push({ severity: 'error', componentId: component.id, message: `Unknown component type: ${component.type}` });
    }
  }

  for (const connection of project.connections) {
    const fromExists = project.components.some((c) => c.id === connection.fromComponentId);
    const toExists = project.components.some((c) => c.id === connection.toComponentId);
    if (!fromExists || !toExists) {
      issues.push({ severity: 'error', connectionId: connection.id, message: 'Connection references missing component.' });
    }
  }

  if (!project.components.some((c) => c.type === 'ground')) {
    issues.push({ severity: 'warning', message: 'Circuit has no ground reference.' });
  }

  return issues;
}
