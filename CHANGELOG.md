# Decision log — Mini-shop (Task 3)

## 2026-12-28 — Product loading and card components

- **Did:** Implemented product loading from Fake Store API with loading and error states, and split product display into focused components for cards, ratings, and stars.
- **Options considered:** Fake Store API vs local JSON for product data; the task allows either. Considered data control and predictability against practicing external asynchronous requests and keeping data retrieval separate from app state. For testing, mock data can keep tests deterministic. Considered component reuse and separation of responsibilities when organizing the display.
- **Decision & justification:** Chose Fake Store API to practice fetching external data asynchronously and handling loading and errors, while keeping data retrieval separate from app state. Chose separate display components because both reuse and separation of responsibilities matter.
- **Concepts explained:** External API use creates a network/service dependency; mock data makes tests more predictable.
- **TODO:** None for this step.

## 2026-12-28 — Cart UI and Zustand store

- **Did:** Added a cart component and Zustand store actions to add items, remove items, and change quantities. Updating an item to quantity zero or less removes it from the cart.
- **Options considered:** Redux Toolkit vs Zustand, weighing structure, setup, selective subscriptions, middleware, testing, and the Task 4 query-library pairing; reviewed `docs/state-management.md` → Theory and Questions to weigh. For cart entries, considered storing the full product with quantity vs only `id` and `quantity`.
- **Decision & justification:** Chose Zustand because it provides the needed cart functionality with less setup and boilerplate, while supporting selectors, middleware, and isolated store testing. Chose to store the full product with quantity so the cart can directly display product details and calculate its cost without looking products up separately.
- **Concepts explained:** Zustand selectors let components subscribe to specific state; storing product fields in each cart item makes those fields immediately available to the cart UI.
- **TODO:** Decide and implement cart persistence across reloads; add and run store/component tests.
