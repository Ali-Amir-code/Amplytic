# Adding a new component

1. Create a self-contained `ComponentSchema` object.
2. Add metadata (`type`, `category`, `tags`, `documentation`) for discoverability.
3. Define pins and default properties.
4. Optionally provide a `simulate(ctx)` function.
5. Register through `registry.register(...)` (or package-level plugin registration).

This architecture supports future community packages by exposing `ComponentRegistry` as stable API.
