// Quiet Ring: exact pointer tracking; native behavior for reading and controls.
export function initCursor() {
  if (!window.matchMedia) return;
  const query = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  const root = document.documentElement;
  const cursor = document.createElement("div");
  cursor.className = "site-cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);
  let active = false;
  function hide() {
    active = false;
    root.classList.remove("custom-cursor-active");
    cursor.classList.remove("is-visible", "is-link", "is-pressed");
  }
  function move(e) {
    if (!query.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) { hide(); return; }
    const target = e.target;
    const interactive = target.closest("a[href],button:not([disabled]),[role=button],label[for]");
    const media = target.closest("img,video,svg");
    const native = target.closest("input,textarea,select,[contenteditable],iframe,object,pre,code,[draggable=true],button:disabled,.home-contact, .story-paragraph-group, .detail-body.reading");
    const text = !interactive && !media && (getComputedStyle(target).cursor === "text" || Array.from(target.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
    if (document.body.dataset.page === "contact" || native || text || !getSelection()?.isCollapsed || (e.buttons && !active)) { hide(); return; }
    cursor.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    cursor.classList.toggle("is-link", Boolean(interactive));
    cursor.classList.add("is-visible");
    root.classList.add("custom-cursor-active");
    active = true;
  }
  document.addEventListener("pointermove", move, {passive:true});
  document.addEventListener("pointerdown", e => {
    if (active && e.pointerType === "mouse") cursor.classList.add("is-pressed");
  }, {passive:true});
  window.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"), {passive:true});
  document.addEventListener("pointercancel", hide);
  document.documentElement.addEventListener("pointerleave", hide);
  window.addEventListener("blur", hide);
  window.addEventListener("pagehide", hide);
  document.addEventListener("visibilitychange", hide);
  document.addEventListener("keydown", hide);
  document.addEventListener("selectionchange", () => { if (!getSelection()?.isCollapsed) hide(); });
  window.addEventListener("scroll", hide, {passive:true});
  if (query.addEventListener) query.addEventListener("change", hide);
  else query.addListener?.(hide);
}
