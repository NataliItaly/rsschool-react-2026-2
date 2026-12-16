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

## 2026-12-15 — Extract weather search hook

- **Did:** Recorded the student's rationale for extracting search state and request lifecycle from `App` into `useWeatherSearch`.
- **Options considered:** Keep the fetch/state logic inline in `App` versus extract it into a custom hook. Criteria: separation between data logic and UI composition, independent testability, and likely reuse. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** The student chose `useWeatherSearch` because separating search logic from interface composition makes it easier to test, maintain, and support independently; reuse is a possible secondary benefit.
- **Concepts explained:** Custom hooks can encapsulate stateful behavior while leaving a component focused on rendering.
- **TODO:** Decide whether Feature 4's saved-locations collection should use `useState` or `useReducer` before implementation.

## 2026-12-15 — Saved-locations state management

- **Did:** Recorded the student's choice of `useReducer` for the saved-locations collection and per-location fetch lifecycle.
- **Options considered:** `useState` with immutable updates in handlers versus `useReducer` with explicit add, remove, and fetch lifecycle actions. Criteria: keeping collection changes consistent, modeling each location's `idle → loading → success/error` state, and testing update logic independently. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`); `docs/TASK.md` → Feature 4.
- **Decision & justification:** The student chose `useReducer` because the list has related operations and each location's lifecycle should update consistently; a pure reducer centralizes transitions and is independently testable.
- **Concepts explained:** Reducers describe state transitions as pure functions of current state and an action; actions can target an item by ID so its lifecycle changes without altering others.
- **TODO:** Sketch the saved-locations UI and how users add the current search result, remove an item, and trigger that item's refetch before implementation.

## 2026-12-15 — Saved-location behavior model

- **Did:** Recorded the student's behavior model for saving the current result, removing one location, and refreshing one location independently.
- **Options considered:** Save by reusing the search result versus issuing another request; identify duplicates by coordinates versus another stable key; on refresh failure, discard old weather versus retain it. Criteria: avoid unnecessary requests and duplicate locations, isolate per-item changes, and preserve useful cached data. Reading: `docs/TASK.md` → Feature 4 and Feature 6.
- **Decision & justification:** The student chose to save the already-fetched result without another request, prevent duplicate cities using coordinates, remove only the matching ID, and preserve prior weather if a refresh fails, because each operation should affect only the targeted record and stale-but-useful data should not be lost.
- **Concepts explained:** Per-location request lifecycle can be updated by ID; a failed refresh can set status/error while retaining cached weather.
- **TODO:** Decide the duplicate UX (disable Save or show “Already saved”) and confirm how the API's current weather fields map into Feature 4's required cached shape (`tempC`, `code`, `fetchedAt`) before implementation.

## 2026-12-15 — Saved-location duplicate UX and cache shape

- **Did:** Recorded the student's choices for duplicate-save feedback and cached weather fields.
- **Options considered:** Disable Save and label it “Already saved” versus allowing a click with a separate message; keep the task's minimum cache (`tempC`, `code`, `fetchedAt`) versus also persist `windSpeed`. Criteria: immediate and unobtrusive duplicate feedback, display completeness without another request, and alignment with the task's minimum required shape.
- **Decision & justification:** The student chose a disabled “Already saved” button, checked by coordinates, and an extended cache including `windSpeed`, because saved cards should display weather as completely as the search result.
- **Concepts explained:** The task's stated cache fields are a minimum shape; adding a field is compatible when it supports required UI without undermining the contract.
- **TODO:** Define whether per-location refresh should query by the saved city name or stored coordinates, and specify whether `fetchedAt` represents request start or successful response time. Top-level coordinates are required by Feature 4.

## 2026-12-15 — Saved-location refresh semantics

- **Did:** Recorded the student's choices for refreshing a saved location and setting its successful-fetch timestamp.
- **Options considered:** Refresh using the saved city name (with geocoding) versus its stored coordinates; set `fetchedAt` at request start versus after successful weather retrieval. Criteria: avoid unnecessary API calls, preserve the saved point's identity, and make the timestamp accurately describe fresh cached data.
- **Decision & justification:** The student chose direct coordinate-based weather refresh via `fetchWeatherByCoordinates` because the coordinates already identify the saved location and avoid another geocoding request; `fetchedAt` will be set only after new weather data is successfully received.
- **Concepts explained:** Updating by coordinates can skip geocoding; on a failed refresh, the previous cached weather and its prior successful timestamp remain valid.
- **TODO:** Define reducer state/actions and the effect lifecycle for individual refreshes before implementing Feature 4.

## 2026-12-15 — Saved-locations reducer draft

- **Did:** Reviewed the student's reducer and tests for `ADD`, `REMOVE`, `FETCH_START`, `FETCH_SUCCESS`, and `FETCH_ERROR` transitions.
- **Options considered:** N/A — implementation follows the previously recorded `useReducer` decision and saved-location behavior model.
- **Decision & justification:** Existing choices remain: reducer-based state transitions, per-location updates by ID, and preservation of cached weather on refresh failure.
- **Concepts explained:** The reducer uses immutable updates and limits fetch lifecycle changes to the matching ID; reducer tests check that other array entries and the source fixtures stay unchanged.
- **TODO:** Consider guarding against duplicate coordinates in the reducer as well as the Save UI; run the focused reducer tests once project-local dependencies are available. The attempted local test command could not resolve the project Vitest/Vite installation.

## 2026-12-15 — Duplicate check ownership

- **Did:** Recorded the student's decision to keep duplicate-coordinate checking in the add-location flow rather than add it to the reducer.
- **Options considered:** Enforce coordinate uniqueness in the add flow versus enforce it centrally in the reducer. Criteria: whether duplicate prevention belongs to the add interaction or is a state invariant that every dispatch must guarantee.
- **Decision & justification:** The student chose the add flow because the reducer should perform state changes while the add logic handles interaction rules; the reducer remains focused on explicit action transitions.
- **Concepts explained:** Duplicate detection can be implemented at either boundary; guarding only the add flow is sufficient when all additions go through that flow, while reducer-level validation provides stronger protection if other dispatch paths are introduced.
- **TODO:** Keep the reducer generic for now; revisit centralized uniqueness only if other code paths can dispatch `ADD`. The focused reducer test command now exits successfully in the project terminal.

## 2026-12-16 — Persist saved locations

- **Did:** Recorded the student's decision and connected `useSavedLocations` to `useLocalStorageReducer` with the `savedLocations_v1` key.
- **Options considered:** A dedicated `useLocalStorageReducer` alongside `useLocalStorageState`, versus one generalized hook supporting both state-management mechanisms. Criteria: API simplicity, duplication, and testability of initialization and persistence. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Feature 5.
- **Decision & justification:** The student chose two specialized hooks because the current search state and saved-location collection use different React state mechanisms; retaining the existing state hook avoids unnecessary abstraction and preserves clear responsibility boundaries.
- **Concepts explained:** The reducer hook can hydrate its initial state from storage and persist each subsequent reducer state, without changing the pure reducer.
- **TODO:** Add focused persistence-hook tests after deciding the test strategy; no persistence-specific test exists yet.

## 2026-12-16 — Refresh request lifecycle

- **Did:** Recorded the student's plan to move saved-location refresh requests into a `useEffect`, using request state, `AbortController` cleanup, and reducer actions for loading/success/error.
- **Options considered:** Call the API directly from `refreshLocation()` versus represent refresh intent as state consumed by an effect. Criteria: effect-managed side effects, cancellation, stale-response protection, and keeping cancellation errors out of the UI. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); `docs/TASK.md` → Feature 6.
- **Decision & justification:** The student chose request state plus an effect because it gives the request a clear lifecycle and lets cleanup cancel an older request before its result can update the UI.
- **Concepts explained:** The request identity can distinguish successive attempts, and an effect cleanup can abort the prior attempt.
- **TODO:** Implement one independently cancellable effect per refresh request and prevent duplicate requests for the same location.

## 2026-12-16 — Concurrent saved-location refreshes

- **Did:** Recorded the student's decision to allow independent, concurrent refreshes for different saved locations while preventing a second in-flight refresh for the same location.
- **Options considered:** A single active request versus independent request lifecycles per location. Criteria: avoid surprising cancellation across unrelated cities, support simultaneous user actions, and prevent duplicate work for one location. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); `docs/TASK.md` → Feature 6.
- **Decision & justification:** The student chose parallel refreshes with independent cancellation because requesting an update for one city should not cancel an unrelated city's update; the Refetch control can be disabled while that city is loading.
- **Concepts explained:** Each request needs its own effect cleanup/controller; keyed request components can isolate cleanup so adding or completing another request does not cancel in-flight work.
- **TODO:** Add focused tests for concurrent refreshes, cancellation, and failure handling after the test strategy is selected.

## 2026-12-16 — Independent refresh effects

- **Did:** Replaced direct API calls in `useSavedLocations` with keyed `RefreshLocationRequest` effect components. Each request gets an `AbortController`; its cleanup aborts only that request. Added a per-location in-flight guard, cancellation when a saved location is removed, stale-result protection, and disabled the Refetch button while its location is loading.
- **Options considered:** Followed the previously logged choices: independent parallel refreshes by location, no concurrent duplicate for the same location, and effect-driven request lifecycles with cancellation. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); `docs/TASK.md` → Features 4 and 6.
- **Decision & justification:** The implementation follows the student's choice that unrelated city refreshes should not cancel each other, while one location's request is isolated and cancellable.
- **Concepts explained:** Keyed child components give each request its own effect lifecycle; `AbortController` plus an active flag prevents canceled or stale responses from dispatching updates.
- **TODO:** Add focused tests for concurrent refreshes, cancellation, and failure handling after the testing strategy decision is recorded.
