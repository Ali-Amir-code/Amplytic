import { ProjectDocument } from './types';

const STORAGE_KEY = 'amplytic.autosave.v1';

export const Persistence = {
  save(project: ProjectDocument): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
  },
  load(): ProjectDocument | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ProjectDocument;
    return parsed.schemaVersion === 1 ? parsed : null;
  },
  export(project: ProjectDocument): string {
    return JSON.stringify(project, null, 2);
  },
  import(raw: string): ProjectDocument {
    const parsed = JSON.parse(raw) as ProjectDocument;
    if (parsed.schemaVersion !== 1) throw new Error('Unsupported schema version');
    return parsed;
  },
};
