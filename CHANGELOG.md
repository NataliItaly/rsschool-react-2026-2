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
