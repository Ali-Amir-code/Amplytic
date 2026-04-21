import { useMemo, useState } from 'react';
import { builtInComponents } from './core/components';
import { createEmptyProject, nextId } from './core/project';
import { registry } from './core/registry';
import { SimulatorEngine } from './core/simulator';
import { Persistence } from './core/persistence';
import { exampleCircuits } from './examples/circuits';
import { ComponentInstance } from './core/types';

registry.registerMany(builtInComponents);

const simulator = new SimulatorEngine(registry);

export default function App() {
  const [project, setProject] = useState(() => Persistence.load() ?? exampleCircuits[0] ?? createEmptyProject());
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  const selected = project.components.find((c) => c.id === selectedId) ?? null;
  const palette = useMemo(() => registry.search(search), [search]);

  const addComponent = (type: string) => {
    const schema = registry.get(type);
    const item: ComponentInstance = {
      id: nextId('cmp'),
      type,
      name: `${schema.displayName}-${project.components.length + 1}`,
      x: 100 + project.components.length * 20,
      y: 100 + project.components.length * 14,
      rotation: 0,
      flipped: false,
      locked: false,
      props: { ...schema.defaultProps },
    };
    updateProject({ ...project, components: [...project.components, item] });
  };

  const updateProject = (next: typeof project) => {
    const updated = { ...next, updatedAt: new Date().toISOString() };
    setProject(updated);
    Persistence.save(updated);
  };

  const runStep = () => {
    const tick = Math.floor(Date.now() / Math.max(project.simulation.stepMs, 1));
    const snapshot = simulator.runStep(project, tick);
    setLog([
      `tick=${snapshot.tick} nodes=${Object.keys(snapshot.nodeValues).length}`,
      ...snapshot.errors.map((e) => `ERROR: ${e}`),
      ...snapshot.warnings.map((w) => `WARN: ${w}`),
      ...log,
    ].slice(0, 100));
  };

  return (
    <div className="app">
      <header className="topbar">
        <strong>Amplytic Circuit Studio</strong>
        <div className="toolbar">
          <button onClick={() => updateProject(createEmptyProject('Untitled Circuit'))}>New</button>
          <button onClick={() => updateProject(Persistence.load() ?? project)}>Load</button>
          <button onClick={() => Persistence.save(project)}>Save</button>
          <button onClick={() => navigator.clipboard.writeText(Persistence.export(project))}>Export JSON</button>
          <button onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Run'}</button>
          <button onClick={runStep}>Step</button>
          <button onClick={() => { setRunning(false); setLog([]); }}>Reset</button>
        </div>
      </header>

      <main className="layout">
        <aside className="panel left">
          <h3>Components</h3>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name/category/tags" />
          <ul>
            {palette.map((schema) => (
              <li key={schema.type}>
                <button onClick={() => addComponent(schema.type)}>{schema.icon} {schema.displayName}</button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="canvas">
          <div className="canvas-grid" />
          {project.components.map((c) => (
            <button
              key={c.id}
              className={`component ${selectedId === c.id ? 'selected' : ''}`}
              style={{ left: c.x, top: c.y }}
              onClick={() => setSelectedId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </section>

        <aside className="panel right">
          <h3>Inspector</h3>
          {selected ? (
            <>
              <label>
                Name
                <input
                  value={selected.name}
                  onChange={(e) => updateProject({
                    ...project,
                    components: project.components.map((c) => c.id === selected.id ? { ...c, name: e.target.value } : c),
                  })}
                />
              </label>
              <label>
                Rotate
                <button onClick={() => updateProject({
                  ...project,
                  components: project.components.map((c) => c.id === selected.id ? { ...c, rotation: ((c.rotation + 90) % 360) as 0 | 90 | 180 | 270 } : c),
                })}>Rotate 90°</button>
              </label>
              <button onClick={() => updateProject({ ...project, components: project.components.filter((c) => c.id !== selected.id) })}>Delete</button>
            </>
          ) : <p>Select a component to edit properties.</p>}

          <h3>Validation & Logs</h3>
          <pre>{log.join('\n') || 'No simulation output yet.'}</pre>
        </aside>
      </main>
    </div>
  );
}
