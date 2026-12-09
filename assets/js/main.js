import { loadFragment } from "./components.js?v=home-06";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
