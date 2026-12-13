import { loadFragment } from "./components.js?v=quiet-08-20261214";
import { initCursor } from "./cursor.js?v=quiet-08-20261214";
initCursor();
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
