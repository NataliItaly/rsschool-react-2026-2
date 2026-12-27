/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import { Main } from './components/Main/Main';
import Cart from './components/Cart/Cart';

export function App() {
  return (
    <>
      <header>
        <h1>Fake Store</h1>
      </header>
      <Cart />
      <Main />
    </>
  );
}
