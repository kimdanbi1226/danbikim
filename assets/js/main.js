import { loadFragment } from "./components.js?v=quiet-capabilities-01";
import { initCursor } from "./cursor.js?v=quiet-ring-01";
import { initEditorialReveal } from "./editorial-reveal.js?v=quiet-capabilities-01";
initCursor();
initEditorialReveal();
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
