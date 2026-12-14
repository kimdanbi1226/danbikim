// Site root is independent of the current HTML document depth.
export const siteRoot = new URL("../../", import.meta.url);
// Use one release identifier for documents, modules and shared fragments.
export const release = "quiet-capabilities-01";
const fragments = {
  "site-header": { file: "header.html", selector: ".shell-header", navCount: 7 },
  "site-footer": { file: "footer.html", selector: ".shell-footer" }
};

export async function loadFragment(id) {
  const host = document.getElementById(id);
  const spec = fragments[id];
  if (!host || !spec) return false;
  try {
    const fragmentURL = new URL("components/" + spec.file, siteRoot);
    fragmentURL.searchParams.set("v", release);
    const response = await fetch(fragmentURL, {cache: "no-cache"});
    if (!response.ok) throw new Error("HTTP " + response.status);
    const template = document.createElement("template");
    template.innerHTML = await response.text();
    if (!template.content.querySelector(spec.selector)) throw new Error("Invalid shell");
    const links = template.content.querySelectorAll("[data-site-href]");
    for (const link of links) {
      const url = new URL(link.dataset.siteHref, siteRoot);
      if (url.origin !== siteRoot.origin || !url.pathname.startsWith(siteRoot.pathname)) {
        throw new Error("Invalid internal URL");
      }
      url.searchParams.set("v", release);
      link.href = url.href;
    }
    const nav = template.content.querySelectorAll("[data-nav]");
    if (spec.navCount && nav.length !== spec.navCount) throw new Error("Invalid navigation");
    for (const link of nav) {
      link.removeAttribute("aria-current");
      if (link.dataset.nav === document.body.dataset.page) {
        const current = new URL(location.href);
        const target = new URL(link.href);
        const isHomeRoot = link.dataset.nav === "home" && current.pathname === siteRoot.pathname;
        link.setAttribute("aria-current", isHomeRoot || current.pathname === target.pathname ? "page" : "location");
      }
    }
    // Avoid replacing a navigation element while a keyboard user is focused on it.
    const focused = document.activeElement;
    const focusKey = host.contains(focused) ? focused.getAttribute("data-site-href") : null;
    const focusNav = focusKey ? focused.getAttribute("data-nav") : null;
    const focusClass = focusKey ? focused.classList.contains("brand") : false;
    host.replaceChildren(template.content);
    if (focusKey) {
      const replacement = Array.from(host.querySelectorAll("[data-site-href]")).find(link => link.dataset.siteHref === focusKey &&
        link.getAttribute("data-nav") === focusNav && link.classList.contains("brand") === focusClass);
      replacement?.focus({preventScroll: true});
    }
    host.dataset.componentState = "loaded";
    return true;
  } catch (error) {
    // Static markup has the same geometry and working relative links.
    host.dataset.componentState = "fallback";
    console.warn("Shared component unavailable:", spec.file, error);
    return false;
  }
}
