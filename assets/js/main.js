import { loadFragment } from "./components.js?v=home-01";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
