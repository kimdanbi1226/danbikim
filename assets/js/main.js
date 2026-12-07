import { loadFragment } from "./components.js?v=s20-01";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
