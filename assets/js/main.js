import { loadFragment } from "./components.js?v=home-07";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
