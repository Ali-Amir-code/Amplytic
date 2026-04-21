You are a senior product engineer, architect, and UI/UX designer. Build an end-to-end web-based circuit simulator as a modern open-source application. The product must be designed for long-term scalability, community contribution, and extensibility, so new components can be added easily by other collaborators without touching the core simulator logic.

Your task is to design and implement the full application, including the architecture, component system, simulation engine, UI, editor workflows, persistence, and developer extensibility model. The result should feel like a polished modern circuit design tool, not a toy demo.

Core product vision:
- A browser-based circuit simulator where users can drag and drop components onto a canvas, wire them together visually, and run simulations immediately.
- The app should support both analog and digital circuit design in a flexible way.
- The system should be open source and modular, with a plugin-like architecture for adding components.
- The app must be scalable enough to support a large and growing library of components.
- The interface should be intuitive for beginners but powerful enough for advanced users.
- The app should have a modern, clean, responsive, convenient UI with excellent usability.

Primary goals:
1. Circuit creation must be easy through drag-and-drop interaction.
2. Adding new components must be simple for developers.
3. The simulator must already include a strong set of basic and advanced components.
4. The architecture must be maintainable, extensible, and community-friendly.
5. The UI must feel modern, fast, and professional.
6. The app must include the essential features of a modern circuit simulator.

Functional requirements:
- Visual circuit canvas with drag-and-drop component placement.
- Wire routing between terminals/pins.
- Zoom, pan, snap-to-grid, align, and multi-select.
- Component palette searchable by name, category, and tags.
- Property inspector for selected component(s).
- Rotate, flip, duplicate, delete, lock, group, and rename components.
- Undo/redo history.
- Save, load, autosave, and version history.
- Export/import of circuit projects.
- Shareable project links if feasible.
- Simulation start, pause, stop, step-through, and reset controls.
- Real-time updates of node values where possible.
- Probe/measurement tools for voltage, current, frequency, logic state, and power.
- Graphing/oscilloscope-style waveform display.
- Error detection and circuit validation with helpful messages.
- Support for subcircuits/modules if feasible.
- Keyboard shortcuts for frequent actions.
- Dark mode and light mode.
- Fully responsive layout for desktop and tablet, with graceful fallback on smaller screens.

Component library requirements:
Include a comprehensive basic library from the start. At minimum support:

Analog/passive:
- Resistor
- Variable resistor/potentiometer
- Capacitor
- Polarized capacitor
- Inductor
- Transformer
- Ground
- Voltage source
- Current source
- AC source
- Pulse source
- Switches
- Fuse
- Lamp/bulb
- Diode
- Zener diode
- LED
- BJT transistors
- MOSFETs
- Op-amp
- Comparator
- Relay
- Potentiometer
- Motor

Digital:
- Logic input/output
- AND, OR, NOT, NAND, NOR, XOR, XNOR gates
- Buffer
- MUX/DEMUX
- Flip-flops
- Counters
- Registers
- Clocks
- Encoders/decoders
- Basic memory elements if possible

Measurement and utilities:
- Voltmeter
- Ammeter
- Oscilloscope/probe
- Frequency meter
- Logic analyzer
- Labels/annotations
- Junction markers
- Net labels

The component system must be extensible:
- Define a clear component schema with metadata, pins, default properties, symbols, simulation behavior, and UI behavior.
- Each component should be modular and easy to register.
- New components should be addable by creating a small self-contained definition, not by modifying the core engine.
- Support custom components contributed by the community.
- Support categories, tags, icons, searchable metadata, and documentation for each component.
- Consider a registry-based architecture or plugin model.
- Provide clear developer docs on how to add a new component.

Simulation requirements:
- The simulator should support at least a practical subset of circuit behavior with stable results.
- For digital circuits, simulation should be accurate and responsive.
- For analog circuits, support a meaningful approximation or solver approach suitable for browser execution.
- Handle common cases such as series/parallel networks, logic propagation, switches, and simple source-driven circuits.
- Detect invalid circuits, floating nodes, short circuits, contradictory sources, and open connections.
- Provide informative warnings and errors rather than failing silently.
- Make simulation deterministic and debuggable.
- If full SPICE-level accuracy is too large, implement a robust phased approach:
  1. A reliable core simulation engine for basic analog/digital components.
  2. A more advanced solver-ready architecture.
  3. Clean abstraction boundaries so the engine can be upgraded later.

UX and UI requirements:
- Modern industrial design aesthetic.
- Clean canvas with subtle grid, nice spacing, and clear selection states.
- Left sidebar for component library.
- Top toolbar for file/actions/simulation controls.
- Right sidebar for properties, inspector, and component documentation.
- Optional bottom panel for logs, errors, and waveforms.
- Polished interactions with hover states, drag previews, and smooth transitions.
- Accessible color contrast and keyboard navigation.
- Keep the workspace uncluttered and efficient.
- Use clear iconography and sensible defaults.
- Make the app feel fast even with many components on the canvas.

Open-source and collaboration requirements:
- The codebase must be structured for contribution by others.
- Use a clean folder structure with separation of concerns.
- Create a component registration system that is documented and discoverable.
- Include contribution-friendly patterns and code organization.
- Make sure the simulator core, UI, and component definitions are isolated enough that contributors can work independently.
- Add placeholder architecture for community packages/extensions.
- Include documentation pages or in-app documentation for contributors and users.

Data and persistence requirements:
- Define a project format for saving circuits.
- Store component instances, connections, properties, layout, viewport state, and simulation settings.
- Support import/export in a stable format.
- Keep schema versioning in mind.
- Include migration strategy for future changes.
- Prefer human-readable serialization where reasonable.

Performance requirements:
- The canvas must remain responsive with many components.
- Avoid unnecessary re-renders.
- Use efficient state management.
- Support incremental simulation updates where possible.
- Optimize for large circuits and frequent interactions.
- Ensure the architecture can scale to a large component catalog and large projects.

Quality requirements:
- Production-ready code quality.
- Clean modular code.
- Good naming and reusable abstractions.
- Reasonable test coverage for core logic.
- Include tests for component registry, simulation basics, wiring, serialization, and editor actions.
- Provide seed/example circuits for demonstration.
- Include a short roadmap for future enhancements.

Deliverables:
1. First, produce a concise but complete product specification.
2. Then provide the recommended system architecture.
3. Then produce the full application implementation.
4. Include the directory/file structure.
5. Include the core component registry and example components.
6. Include the simulation engine or simulation framework.
7. Include the UI layout and interactive editor.
8. Include persistence, import/export, undo/redo, and error handling.
9. Include example circuits and sample data.
10. Include concise developer documentation explaining how to add new components.
11. Include a README suitable for an open-source repository.

Implementation guidance:
- Prefer a modular, component-based architecture.
- Keep the simulator engine isolated from the UI.
- Treat components as data-driven objects with metadata and behavior hooks.
- Make the code easy to extend rather than over-optimizing prematurely.
- Use sensible defaults and only add complexity where it creates real value.
- Build the app in a way that can later support more advanced physics/solver capabilities, hierarchical designs, and community plugins.

Important constraints:
- Do not create a minimal toy demo.
- Do not hardcode the component set in a way that makes future extension painful.
- Do not make the UI visually bland or outdated.
- Do not omit the extensibility model.
- Do not omit the component registry architecture.
- Do not omit undo/redo, save/load, and error handling.
- Do not omit the modern simulator essentials.
- Keep the system maintainable for an open-source community.

When making design decisions, prioritize:
1. extensibility
2. usability
3. correctness
4. maintainability
5. performance

If something is too large to implement fully in one pass, still produce the best possible foundation and clearly separate what is implemented now versus what is architected for later. Build the most complete and practical version possible.