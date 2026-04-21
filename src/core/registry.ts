import { ComponentSchema } from './types';

export class ComponentRegistry {
  private readonly schemas = new Map<string, ComponentSchema>();

  register(schema: ComponentSchema): void {
    if (this.schemas.has(schema.type)) {
      throw new Error(`Component type already registered: ${schema.type}`);
    }
    this.schemas.set(schema.type, schema);
  }

  registerMany(schemas: ComponentSchema[]): void {
    for (const schema of schemas) {
      this.register(schema);
    }
  }

  get(type: string): ComponentSchema {
    const schema = this.schemas.get(type);
    if (!schema) throw new Error(`Unknown component type: ${type}`);
    return schema;
  }

  list(): ComponentSchema[] {
    return [...this.schemas.values()].sort((a, b) => a.displayName.localeCompare(b.displayName));
  }

  search(query: string): ComponentSchema[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.list();
    return this.list().filter((s) => [s.displayName, s.category, ...s.tags].join(' ').toLowerCase().includes(q));
  }
}

export const registry = new ComponentRegistry();
