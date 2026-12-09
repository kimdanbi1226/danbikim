import { loadFragment } from "./components.js?v=home-03";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
