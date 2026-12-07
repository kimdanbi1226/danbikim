import { loadFragment } from "./components.js";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
