import { loadFragment } from "./components.js?v=hierarchy-03";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
