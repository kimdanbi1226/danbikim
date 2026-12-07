import { loadFragment } from "./components.js?v=s21-01";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
