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
- **TODO:** Add and run store/component tests.

## 2026-12-28 — Cart persistence approach

- **Did:** Added Zustand's `persist` middleware and limited persisted state to cart items with `partialize`.
- **Options considered:** Zustand's persistence middleware vs custom synchronization with `localStorage`; weighed synchronization ownership, rehydration, testability, and reviewed the Zustand persistence guidance in `docs/state-management.md`.
- **Decision & justification:** Chose Zustand `persist` because the cart is simple and the middleware already handles synchronization; `partialize` persists only items, while store actions are recreated at startup. Restoration is now verified at store and user-flow levels.
- **Concepts explained:** `partialize` selects which store fields are serialized; actions are functions and are not part of the persisted cart data.
- **TODO:** Add and run remaining store/component tests.

## 2026-12-28 — Cart persistence testing strategy

- **Did:** Added a Vitest store test for rehydrating cart items and confirming store actions remain available, plus a Playwright reload journey. Updated the existing smoke-test heading to match the app; all E2E tests pass.
- **Options considered:** Store-level hydration test, user-visible E2E reload test, or both; weighed whether each checks store persistence mechanics or behavior from the user's perspective. For E2E networking, considered stubbing the API with `page.route` vs using the real service, weighing CI reproducibility and whether the test is meant to verify cart persistence or the external API. Reviewed `docs/README.md` → Vitest/RTL and Playwright.
- **Decision & justification:** Chose both because they test different application levels: Vitest checks Zustand save/restore behavior, while Playwright checks that the user's cart remains after reloading; this separates unit and E2E responsibilities.
- **Concepts explained:** Unit tests isolate store behavior; E2E tests exercise the running application through a user journey.
- **TODO:** Add and run remaining store/component tests.

## 2026-12-28 — E2E product API isolation

- **Did:** Stubbed the product API with Playwright `page.route` in the cart reload E2E journey; the test passes.
- **Options considered:** Stub products with Playwright `page.route` or call the real Fake Store API; weighed CI reliability against whether this scenario needs to test the external service. Reviewed `docs/README.md` → Playwright.
- **Decision & justification:** Chose a `page.route` mock because this scenario checks adding an item, persistence in `localStorage`, and restored UI—not the external API. A mock avoids false failures from network outages, slow responses, or changing server data.
- **Concepts explained:** A route mock makes E2E data deterministic and keeps the test focused on the application's user-visible behavior.
- **TODO:** None for this step.

## 2026-12-28 — Context for theme and Zustand for cart

- **Did:** Added the React Context-based theme provider and theme switch, while keeping cart state in Zustand.
- **Options considered:** React Context vs Zustand for theme and cart; weighed update frequency, selective subscriptions, and the components affected by state changes. Reviewed `docs/context-api.md` and `docs/TASK.md`.
- **Decision & justification:** Chose React Context for theme because it changes rarely and a theme change is expected to affect the whole interface; chose to keep Zustand for the cart because frequent quantity updates benefit from selectors and avoiding unrelated rerenders.
- **Concepts explained:** Context has no selective subscription: every consumer rerenders when the context value changes, which is not a major problem for infrequent, app-wide theme updates. Zustand selectors allow cart components to subscribe only to the relevant state.
- **TODO:** Add and run theme-context unit tests and Playwright theme-toggle coverage.

## 2026-12-28 — Theme tests

- **Did:** Added provider tests for the initial theme, toggling, and `document.documentElement` synchronization, plus a switch test for the accessible label and user interaction.
- **Options considered:** Test the provider through a context consumer, test the switch through React Testing Library, or cover both layers; considered whether each test verifies Context state/synchronization or user-visible button behavior. Reviewed the Vitest/RTL references in `docs/README.md`.
- **Decision & justification:** Chose both levels because the provider test checks the Context contract and document theme attribute, while the switch test checks accessible user interaction and changing button label.
- **Concepts explained:** Provider-level tests isolate Context behavior; component tests exercise accessible behavior from the user's perspective.
- **TODO:** Add Playwright theme-toggle coverage.

## 2026-12-28 — Product catalog and cart state ownership

- **Did:** Kept product fetching and request state in `useProducts()` and cart state/actions in the Zustand store.
- **Options considered:** Keep server-owned product data in the fetching hook while storing client-owned cart state in Zustand, or move both product data and cart into Zustand; weighed data ownership, request lifecycle, task criteria, and the need for selective cart subscriptions. Reviewed the Zustand path and store-shape considerations in `docs/state-management.md` alongside Feature 3 in `docs/TASK.md`.
- **Decision & justification:** Chose the existing separation because API products are server state, while the cart is app-owned client state; keeping each mechanism responsible for its own data avoids mixing request data with user changes and still uses Zustand for selective cart updates.
- **Concepts explained:** Server state originates outside the app and has a request lifecycle; client state is managed by the app. Props can pass fetched catalog data through components that need it.
- **TODO:** None for this decision.

## 2026-12-28 — Cart store behavior test scope

- **Did:** Added focused store tests for initial state, add/increment/append behavior, removal, quantity changes including non-positive values, missing IDs, and localStorage persistence/rehydration.
- **Options considered:** Test only persistence vs cover each store action and its branches; prioritized repeat addition, targeted removal, and quantity updates because they contain the core branching behavior. Reviewed the Vitest references in `docs/README.md` and the Zustand testing guidance in `docs/state-management.md`.
- **Decision & justification:** Chose the full listed behavior set because the cart store is central to the app and the tests should cover its important logic branches, not only persistence.
- **Concepts explained:** Store unit tests validate state transitions directly; persistence checks both serialized state and successful rehydration.
- **TODO:** None for cart store behavior tests.

## 2026-12-28 — Product API unit test scope

- **Did:** Added six unit tests for successful list and single-product requests, HTTP failures, a rejected fetch promise, and AbortSignal forwarding; all six targeted tests pass.
- **Options considered:** Cover only successful responses or cover the API boundary's success, HTTP/network failures, optional signal, and existing single-product helper; reviewed the Vitest testing reference in `docs/README.md`.
- **Decision & justification:** Chose the full listed set because `productsApi.ts` has low line coverage (22.22%) and error paths and request options are important behavior to verify.
- **Concepts explained:** Mocking `fetch` makes API helper tests deterministic and allows testing HTTP errors separately from network rejections.
- **TODO:** Re-run coverage, Oxlint, and Oxfmt when the terminal is available.

## 2026-12-28 — useProducts hook test scope

- **Did:** Added six hook tests for initial loading, successful and empty responses, HTTP/network errors, and abort-on-unmount behavior using React Testing Library `renderHook`; all 27 project tests pass.
- **Options considered:** Exercise the hook through a full page/component or isolate its lifecycle with `renderHook`; focus on the states and branches still missing from the reported 78.94% line coverage.
- **Decision & justification:** Chose `renderHook` and the full listed cases because they directly exercise the hook's loading, success, failure, and cancellation behavior while addressing uncovered lines and branches.
- **Concepts explained:** Hook tests can inspect its returned state without rendering unrelated page UI; abort signals allow cleanup to cancel pending work.
- **TODO:** `useProducts.ts` is at 100% line/branch coverage; total project coverage is 74.74% lines and 71.81% statements, below the configured 80% thresholds, with several UI components still uncovered.

## 2026-12-28 — Card and Cart component test scope

- **Did:** Added seven user-visible component tests for product details and add-to-cart behavior, plus cart empty/populated states, unit prices, quantities, quantity controls, and removal. The focused test run passed all seven tests.
- **Options considered:** Test only action calls/state methods or render the real components against Zustand and assert their visible results; chose the latter to validate behavior from the user's perspective.
- **Decision & justification:** Chose rendered component tests because assertions should verify the interface actually changes after cart actions, not merely that a callback was invoked.
- **Concepts explained:** Component tests can use the real Zustand store and React Testing Library interactions to cover integration between UI and state.
- **TODO:** Current `Cart.tsx` shows unit price and quantity but no line subtotal or cart total; total-related assertions are blocked until the student decides what total display to add. Coverage and style checks should be rerun when the terminal is available.

## 2026-12-28 — CardsList and ProductsPage test scope

- **Did:** Added CardsList mapping/empty-list tests and ProductsPage loading/error/catalog/empty-catalog tests; all six focused tests and all 40 project tests pass.
- **Options considered:** Exercise CardsList with real Card children to verify mapping and empty-list rendering; test ProductsPage through the real hook/network or mock the hook to isolate loading, error, and catalog rendering. Avoid repeating Card's product-detail assertions.
- **Decision & justification:** Chose list-level mapping assertions and a mocked hook for page states because these verify each component's responsibility directly without duplicating Card or hook behavior tests.
- **Concepts explained:** Component tests should focus on a component's contract; a mocked hook lets page tests deterministically cover UI states without involving the API lifecycle.
- **TODO:** Full coverage run passes configured thresholds; CardsList and ProductsPage each have 100% line coverage. Other unrelated coverage gaps remain in CartSummary, CartPage, ThemeContext, and type declarations.

## 2026-12-28 — E2E user journey plan

- **Did:** Planned E2E coverage in `cart.spec.ts`, `navigation.spec.ts`, and `theme.spec.ts`, organized around the four Feature 9 user journeys plus a separate reload check for Feature 7. The add-to-cart journey includes adding the same product twice and checking cart summary count and total.
- **Options considered:** Keep all scenarios in one spec or group them by cart actions/persistence, navigation, and theme; cover only navigation persistence or add an explicit reload journey; prioritize visible outcomes over repeating store-level unit checks. Network stubbing with `page.route` was previously chosen for deterministic Fake Store data.
- **Decision & justification:** Chose three responsibility-based spec files because that keeps cart behavior, route transitions, and theme interaction distinct and easier to maintain; added reload coverage because localStorage persistence is a separate task requirement.
- **Concepts explained:** E2E tests assert user-visible behavior across the built app; Playwright gives each test an isolated browser context, and reload tests must retain the cart data during the same journey.
- **TODO:** Implement the finalized scenarios recorded below; clear cart before each journey and preserve it through reload within the reload scenario.

## 2026-12-28 — Final E2E scenarios and shared helpers

- **Did:** Implemented three spec files: `cart.spec.ts` (add/re-add and quantity changes), `navigation.spec.ts` (cart survives route changes and reload), and `theme.spec.ts` (light → dark → light), using shared `mockProducts(page)` and `clearCart(page)` helpers. Playwright reports all seven E2E tests passing.
- **Options considered:** Keep all coverage in the earlier broad journey outline or make each scenario's interactions and visible assertions explicit; duplicate setup in each spec or share small helpers; persist theme through reload or limit the theme journey to the required toggle behavior.
- **Decision & justification:** Chose the explicit scenario steps and shared helpers to reduce setup duplication while keeping specs behavior-focused; clear storage before the first navigation, never between add and reload, and do not test theme persistence because it is not a task criterion.
- **Concepts explained:** `clearCart` must run before `page.goto('/')` so Zustand persistence cannot hydrate stale state; reload persistence is checked within one journey without clearing storage. Cart E2E checks UI summaries/totals rather than store internals.
- **TODO:** Add explicit Cart total assertions after quantity increases/decreases; current `cart.spec.ts` checks the displayed quantity but not the `19.98 €` / `9.99 €` totals. Oxlint reports 13 warnings and Oxfmt check reports four E2E files needing formatting.

## 2026-12-28 — Context for theme and Zustand for cart

- **Did:** Added the React Context-based theme provider and theme switch, while keeping cart state in Zustand.
- **Options considered:** Compared React Context and Zustand for managing theme and cart state, considering update frequency, selective subscriptions, and the components affected by state changes. Reviewed `docs/context-api.md` and `docs/TASK.md`.
- **Decision & justification:** Chose React Context for the theme because it changes infrequently and a theme change is expected to affect the entire interface. Kept Zustand for the cart because frequent quantity updates benefit from selectors, allowing components to subscribe only to the state they need and avoid unrelated rerenders.
- **Concepts explained:** Context does not provide built-in selective subscriptions: components consuming a changed context value are notified of the update. This is acceptable for infrequent, app-wide theme changes. Zustand selectors provide more granular subscriptions, which are useful for frequently updated cart state.
- **Testing:** Added and ran theme-context unit tests and Playwright coverage for theme toggling.
