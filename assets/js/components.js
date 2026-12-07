// Resolve against this module, not the current document or origin root.
export const siteRoot = new URL("../../", import.meta.url);

export async function loadFragment(id, filename) {
  const host = document.getElementById(id);
  if (!host) return;
  try {
    const response = await fetch(new URL("components/" + filename, siteRoot));
    if (!response.ok) throw new Error("HTTP " + response.status);
    const template = document.createElement("template");
    template.innerHTML = await response.text();
    for (const link of template.content.querySelectorAll("[data-site-href]")) {
      link.href = new URL(link.dataset.siteHref, siteRoot).href;
      if (link.dataset.nav === document.body.dataset.page) {
        link.setAttribute("aria-current", "page");
      }
    }
    if (!template.content.querySelector(".container")) throw new Error("Invalid fragment");
    host.replaceChildren(template.content);
  } catch (error) {
    // Keep the accessible static fallback if HTTP or JavaScript loading fails.
    console.warn("Shared component unavailable:", filename, error);
  }
}
