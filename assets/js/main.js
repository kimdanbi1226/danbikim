import { loadFragment } from "./components.js?v=footer-01";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
