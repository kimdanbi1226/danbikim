// Optional desktop cursor. Native interaction remains available on unsupported devices.
export function initCursor() {
  if (!window.CSS?.supports("mix-blend-mode", "difference") || !window.matchMedia) return;
  const query = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  const root = document.documentElement;
  const cursor = document.createElement("div");
  cursor.className = "site-cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);
  let x = 0, y = 0, tx = 0, ty = 0, frame = 0, active = false;
  function hide() {
    active = false;
    root.classList.remove("custom-cursor-active");
    cursor.classList.remove("is-visible", "is-link", "is-pressed");
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }
  function tick() {
    frame = 0;
    if (!active) return;
    x += (tx - x) * .55;
    y += (ty - y) * .55;
    cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    if (Math.abs(tx-x) + Math.abs(ty-y) > .15) frame = requestAnimationFrame(tick);
  }
  function move(e) {
    if (!query.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) { hide(); return; }
    const target = e.target;
    const interactive = target.closest("a[href],button:not([disabled]),[role=button],label[for]");
    const media = target.closest("img,video,svg,object");
    const native = target.closest("input,textarea,select,[contenteditable],iframe,object,pre,code,[draggable=true]");
    // Keep the I-beam for selectable text outside links and native controls.
    const computed = getComputedStyle(target);
    const text = !interactive && !media && (computed.cursor === "text" || Array.from(target.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
    if (native || text || (e.buttons && !active)) { hide(); return; }
    tx = e.clientX; ty = e.clientY;
    if (!active) {
      x = tx; y = ty;
      cursor.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      active = true;
    }
    cursor.classList.toggle("is-link", Boolean(interactive && !media));
    cursor.classList.add("is-visible");
    root.classList.add("custom-cursor-active");
    if (!frame) frame = requestAnimationFrame(tick);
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
  if (query.addEventListener) query.addEventListener("change", hide);
  else query.addListener?.(hide);
}
