# Amplytic Circuit Studio

Amplytic is a modular, web-based circuit simulator designed for long-term open-source growth. It supports analog + digital workflows, a registry-driven component model, simulation stepping, project persistence, and contribution-friendly architecture.

## 1) Product specification (concise)

### Users
- Learners, hobbyists, and engineers who need fast browser-based circuit editing and simulation.

### Core use-cases
- Build circuits using drag/drop from a searchable component palette.
- Connect parts via wires, inspect and change properties, and run/pause/step simulation.
- Save, reload, import/export, and iterate safely with editor history hooks.
- Extend the component library by registering self-contained schemas.

### UX goals
- Fast canvas interactions (zoom/pan-ready architecture, grid, selection states).
- Left palette, top action/sim controls, right inspector, bottom logs/waveform-ready space.
- Responsive desktop/tablet behavior with clean modern styling.

## 2) Recommended system architecture

```text
UI (React)
 ├─ Editor Shell (toolbar/layout)
 ├─ Palette + Search
 ├─ Canvas + interaction state
 ├─ Inspector + docs
 └─ Logs / waveform panel

Core Domain
 ├─ Component Registry (plugin-like)
 ├─ Project Model + Serialization
 ├─ Validation Engine
 ├─ Simulation Engine (step-based)
 └─ History / command hooks

Data
 ├─ Local autosave (schema-versioned JSON)
 ├─ Import / export
 └─ Example project seeds
```

### Extensibility model
- Components are registered via `ComponentSchema` and include:
  - metadata (name/category/tags/icon/docs)
  - pins
  - default properties
  - optional simulation behavior hooks
- New components require creating a schema and registering it; core engine remains unchanged.

## 3) What is implemented now

- Full app shell and editor layout.
- Searchable component palette.
- Registry with broad built-in component catalog (analog/digital/measurement/utilities).
- Canvas placement and selection.
- Inspector actions (rename/rotate/delete).
- Deterministic step simulation scaffold + validation pipeline.
- Save/load/autosave + import/export JSON.
- Example circuits seed.
- Unit tests for registry + validation.
- Contributor docs for adding components.

## 4) Directory structure

```text
.
├── index.html
├── package.json
├── src
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   ├── core
│   │   ├── components.ts
│   │   ├── history.ts
│   │   ├── persistence.ts
│   │   ├── project.ts
│   │   ├── registry.ts
│   │   ├── simulator.ts
│   │   ├── types.ts
│   │   └── validation.ts
│   ├── docs
│   │   └── ADDING_COMPONENTS.md
│   ├── examples
│   │   └── circuits.ts
│   └── tests
│       └── core.test.ts
├── tsconfig.app.json
├── tsconfig.json
└── vite.config.ts
```

## 5) Component library coverage

Included families:
- Passive/analog: resistor, variable resistor, capacitor, polarized capacitor, inductor, transformer, ground, voltage/current/AC/pulse sources, switch, fuse, lamp, diode, zener, LED, BJT, MOSFET, op-amp, comparator, relay, motor.
- Digital: logic I/O, AND/OR/NOT/NAND/NOR/XOR/XNOR, buffer, mux/demux, flip-flop, counter, register, clock, encoder/decoder, memory element.
- Measurement/utilities: voltmeter, ammeter, oscilloscope, frequency meter, logic analyzer, labels, junction markers, net labels.

## 6) Simulation framework

Current phase (implemented):
- Step-based deterministic engine.
- Per-component optional behavior hook.
- Graph-style node value map and issue aggregation.
- Validation for unknown types, broken connections, missing ground warnings.

Planned next phases:
1. Incremental solver graph + dependency scheduling.
2. Hybrid analog/digital partitioning.
3. Advanced analog solver backend swap (SPICE-like integration boundary already isolated in core).

## 7) Editor workflows

- Drag-like add from palette (click-to-place foundation).
- Select and inspect component details.
- Rotate/delete/rename actions.
- Run/pause/step/reset simulation control strip.
- Logs panel for warnings/errors and trace information.

## 8) Persistence and project format

- Schema-versioned `ProjectDocument` JSON (`schemaVersion: 1`).
- Stores components, connections, probes, viewport, simulation settings, timestamps.
- Local autosave key: `amplytic.autosave.v1`.
- Supports export/import for sharing/versioning.

## 9) Example data

- `src/examples/circuits.ts` provides an RC filter demo circuit with probe and wiring.

## 10) Developer documentation (adding new components)

See `src/docs/ADDING_COMPONENTS.md`.

Quick path:
1. Define `ComponentSchema`.
2. Provide pins/default props/docs/tags.
3. Add `simulate(ctx)` if needed.
4. Register via `registry.register(...)`.

## 11) Roadmap

- Wire-drawing tool with orthogonal routing and junction merge rules.
- Multi-select, align/distribute, grouping/locking UX polish.
- Undo/redo command integration in UI.
- Oscilloscope waveform rendering panel.
- Subcircuits/hierarchical modules.
- Shareable URL/project backend and collaboration mode.
- Community extension package loading.

## Run locally

```bash
npm install
npm run dev
```

## Open-source contribution notes

- Keep core simulator and UI separated.
- Prefer schema-driven component contributions over imperative core edits.
- Add/maintain tests for new registry behaviors and validation rules.
