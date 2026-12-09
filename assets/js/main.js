import { loadFragment } from "./components.js?v=home-08";
import { initCursor } from "./cursor.js?v=home-08";
initCursor();
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
