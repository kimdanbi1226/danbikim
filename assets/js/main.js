import { loadFragment } from "./components.js";
await Promise.all([
  loadFragment("site-header", "header.html"),
  loadFragment("site-footer", "footer.html")
]);
