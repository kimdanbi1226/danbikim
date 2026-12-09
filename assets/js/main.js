import { loadFragment } from "./components.js?v=home-02";
await Promise.all([loadFragment("site-header"), loadFragment("site-footer")]);
