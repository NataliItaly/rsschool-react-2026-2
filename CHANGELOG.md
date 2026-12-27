# Decision log — Mini-shop (Task 3)

## 2026-12-28 — Product loading and card components

- **Did:** Implemented product loading from Fake Store API with loading and error states, and split product display into focused components for cards, ratings, and stars.
- **Options considered:** Fake Store API vs local JSON for product data; the task allows either. Considered data control and predictability against practicing external asynchronous requests and keeping data retrieval separate from app state. For testing, mock data can keep tests deterministic. Considered component reuse and separation of responsibilities when organizing the display.
- **Decision & justification:** Chose Fake Store API to practice fetching external data asynchronously and handling loading and errors, while keeping data retrieval separate from app state. Chose separate display components because both reuse and separation of responsibilities matter.
- **Concepts explained:** External API use creates a network/service dependency; mock data makes tests more predictable.
- **TODO:** None for this step.
