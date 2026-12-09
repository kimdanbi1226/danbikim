import { loadFragment } from "./components.js?v=home-04";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
