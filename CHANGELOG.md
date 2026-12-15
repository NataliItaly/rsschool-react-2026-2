# Decision log — Weather Dashboard (Task 1)

## Session 1 — 2026-12-14

### What was done

- Initialized the project repository from the starter template and installed dependencies using `pnpm install`.
- Verified the Feature 1 setup: confirmed Vite + React + TypeScript configuration (`tsconfig.json`, `vite.config.ts`), Oxlint, Oxfmt, and Husky pre-commit hooks for linting and formatting.
- Set up GitHub Copilot in VS Code as the AI coaching assistant for the project.

### Decisions & Justifications

- **Project setup & tooling:** Kept the pre-configured template setup (`pnpm`, Oxlint, Oxfmt, Husky) as it already satisfies all Feature 1 requirements, including strict TypeScript rules (no `any` or `@ts-ignore`).

### Concepts discussed with AI

- Understood the AI-Native workflow for this task: using `CLAUDE.md` / `copilot-instructions.md` as coaching rules, maintaining an append-only `CHANGELOG.md`, and documenting architectural trade-offs before writing code.

## 2026-12-14 — Units selector controls

- **Did:** Presented the units-selector options and recorded the student's design choice.
- **Options considered:** Two radio inputs versus two `<button type="button">` controls using the existing `Button` component. Criteria: native keyboard semantics, reuse of shared UI, and testing active state through `aria-pressed`.
- **Decision & justification:** The student chose two buttons with `aria-pressed`, because this reuses the `Button` component and makes the active state convenient to verify with `getByRole` and `aria-pressed`.
- **Concepts explained:** Button controls require explicit active-state semantics and a controlled state value; `aria-pressed` communicates which option is selected.
- **TODO:** Implement `UnitSelector` and connect its controlled `metric` / `imperial` state to `SearchBar`. Revisit the exact shared `Button` props as the component is created.

## 2026-12-14 — Controlled SearchBar state

- **Did:** Presented the state-placement choice for the controlled search input and units selector.
- **Options considered:** Keeping query and units state in `App` versus keeping draft query and units in `SearchBar`. Criteria: render scope, whether the values are needed elsewhere, submission timing, and ability to validate or clear the query.
- **Decision & justification:** The student chose to keep the draft query and units locally in `SearchBar`, because this limits input rerenders to the search area and allows React to control validation and clearing. `SearchBar` passes the final `query` and `units` to `App` only through `onSearch(query, units)` on form submission.
- **Concepts explained:** Controlled inputs keep their value in state; local form state differs from submitted application state, and callback props transfer results to the parent without lifting every intermediate edit.
- **TODO:** Implement `SearchBar` as a form; define explicit `Units` and submission props; connect submit handling and unit changes. Revisit whether `units` belongs in the same local state after Feature 3 adds fetch behavior.

## 2026-12-14 — Empty-search validation message

- **Did:** The student selected the validation text shown when a search is submitted with blank or whitespace-only input.
- **Options considered:** A concise prompt such as “Enter city name” versus an explicit validation message. Criteria: clarity about why submission was rejected and consistency with the input label and placeholder.
- **Decision & justification:** The student chose “City name is required” because it serves as an explicit validation message, distinct from the placeholder’s instruction “Enter city name.”
- **Concepts explained:** Trimming input before validation treats whitespace-only input as empty and prevents an invalid search request.
- **TODO:** Resolve whether changing units should only affect the next submitted search or repeat the current search.

## 2026-12-15 — Canonical metric weather data

- **Did:** Recorded the student's decision to fetch and store weather in metric units and convert values for display.
- **Options considered:** Request the selected units from the API versus always request Celsius and km/h, then convert for display. Criteria: consistency of stored values and whether switching units should require another request. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** The student chose metric API data, because it gives a unified stored representation and separates fetching from display.
- **Concepts explained:** `units` can drive render-time conversion without being an effect dependency; an `AbortSignal` must be forwarded to every fetch in the request chain for cancellation to cover both API calls.
- **TODO:** Use fixed metric parameters in the API, forward the signal through geocoding and weather fetching, connect temperature and wind conversions to rendered weather, and verify repeated searches and cancellation behavior.
