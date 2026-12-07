import { loadFragment } from "./components.js?v=s26-01";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
