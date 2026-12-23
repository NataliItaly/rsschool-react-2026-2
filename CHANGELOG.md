# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Router and data mode

- **Did:** Recorded the router and fetching-mode choices; implementation remains student-led.
- **Options considered:** React Router vs TanStack Router, comparing nested-route/URL APIs, data-loading model, learning cost, and fit with later state/query choices; then React Router Data mode (loaders/actions) vs Declarative mode (component-driven fetching), comparing app size, loading/error ownership, and testability. Reading: `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** Chose React Router in Declarative mode: “Приложение небольшое; backend отсутствует; нет сложных операций изменения данных или потребности в серверной маршрутизации; загрузку данных можно держать в custom hooks; главная учебная цель — nested routing, Outlet и URL-driven state.”
- **Concepts explained:** Declarative mode keeps route rendering/navigation in the router while data fetching can live outside router loaders/actions.
- **TODO:** Reconcile the existing `createBrowserRouter` setup with the chosen Declarative mode before extending routes; decide URL schema for pagination, search, and selected details.

## 2026-12-19 — Router mode decision revised

- **Did:** Updated the router-mode decision after comparing Declarative and Data modes; no implementation changed.
- **Options considered:** React Router Data mode (loaders/actions and route error boundaries) vs Declarative mode (component-driven fetching), comparing app complexity, centralized loading, error handling, testability, and learning goals. Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Chose React Router 7 Data mode because “Route Error Boundaries действительно полезны; Loaders позволяют централизовать загрузку данных; Это хорошая возможность изучить Data API React Router.”
- **Concepts explained:** In Data mode, route loaders can provide data to routes before rendering, and route error boundaries handle route-related failures.
- **TODO:** Decide URL schema for pagination, search, and selected details.

## 2026-12-22 — Details view and request states

- **Did:** Implemented opening character details from the list using the `details` URL query parameter and rendering the nested view through `Outlet`. The character list distinguishes successful results, an empty result (including handled 404 responses), and other request errors. Stale list requests are cancelled; cancellation is ignored as an error. The “Nothing was found” message appears only when loading has finished without an error and there are no results.
- **Options considered:** This entry records the implemented behavior; no new implementation alternatives were compared in this step.
- **Decision & justification:** The user reported implementing these scenarios independently. No new design decision or justification was requested for this changelog entry.
- **Concepts explained:** A handled 404 represents an empty result; an aborted request is cleanup for stale work, not a user-facing request failure.
- **TODO:** None for the scenarios recorded here.

## 2026-12-22 — Stale request behavior test

- **Did:** Added a test verifying that changing the search aborts the first request and starts a second request; the second response displays Morty, and a later resolution of the first request with Rick does not replace the current result.
- **Options considered:** No alternatives were discussed for this test in this step.
- **Decision & justification:** The user chose to test cancellation and stale-response protection with independently controlled request responses. No separate justification was provided.
- **Concepts explained:** Aborting an old request prevents its late response from overriding data belonging to the current search.
- **TODO:** None for this test scenario.

## 2026-12-22 — Pagination component and tests

- **Did:** Added a pagination component showing the current page, disabling Prev on page 1 and Next when there is no next page, and invoking the supplied page callbacks. Added tests for page display, boundary disabled states, and both click callbacks.
- **Options considered:** No alternative pagination designs were discussed in this step.
- **Decision & justification:** The user chose to add and test a standalone pagination component; no separate design justification was provided.
- **Concepts explained:** Pagination boundary state is represented through disabled controls, while page changes are delegated through callbacks.
- **TODO:** None for the component behavior covered by these tests.

## 2026-12-23 — Test coverage snapshot

- **Did:** Recorded the current test inventory: 13 Vitest/RTL test files (66 test cases) cover routing and 404 behavior, API outcomes and cancellation, search, cards, pagination, list loading/error/empty states, URL updates, request cancellation and stale responses, item details, and the About page. Playwright currently has one smoke test checking the app heading; it does not yet cover pagination, search, opening/closing details, or 404 journeys. This is a source review only; tests and coverage were not run.
- **Options considered:** No test strategy alternatives were compared; this entry documents the existing coverage.
- **Decision & justification:** The student requested that test coverage be recorded. Unresolved (not the student's call) — E2E scope and test organization have not yet been discussed.
- **Concepts explained:** Unit/component tests and E2E tests currently cover different levels; the existing E2E smoke test does not yet verify the task's key user journeys.
- **TODO:** Decide and implement the Playwright journeys required by the task; verify the configured coverage thresholds by running the test suite with coverage.

## 2026-12-23 — Playwright journey specs

- **Did:** The student added Playwright specs for pagination, browser back/forward navigation, search and URL/history behavior, opening and closing character details, and an unknown-route 404 with return navigation. The earlier test inventory is superseded for E2E coverage; the specs were reviewed but not run in this step.
- **Options considered:** The student implemented these journeys directly; alternatives for spec organization (shared helpers vs inline setup) were not discussed.
- **Decision & justification:** The student chose to add these E2E journeys; a rationale for the scope and organization was not stated in this update.
- **Concepts explained:** E2E tests check integrated, user-visible behavior across navigation and data loading; browser history assertions verify that URL-driven state is restored during back/forward navigation.
- **TODO:** Run the Playwright suite against the built app and address any failures; consider removing the duplicated search-reload test in `navigation.spec.ts`.
