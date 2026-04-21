import { describe, expect, it } from 'vitest';
import { ComponentRegistry } from '../core/registry';
import { builtInComponents } from '../core/components';
import { createEmptyProject } from '../core/project';
import { validateProject } from '../core/validation';

describe('registry', () => {
  it('registers components', () => {
    const registry = new ComponentRegistry();
    registry.registerMany(builtInComponents);
    expect(registry.list().length).toBeGreaterThan(10);
  });
});

describe('validation', () => {
  it('warns when no ground exists', () => {
    const registry = new ComponentRegistry();
    registry.registerMany(builtInComponents);
    const project = createEmptyProject();
    const issues = validateProject(project, registry);
    expect(issues.some((i) => i.severity === 'warning')).toBeTruthy();
  });
});
