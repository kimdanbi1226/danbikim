import { loadFragment } from "./components.js?v=home-05";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
