import { loadFragment } from "./components.js?v=cursor-01";
import { initCursor } from "./cursor.js?v=cursor-01";
initCursor();
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
