// Category and status filters intersect; no SPA routing or external dependencies.
export function filterLab(cards, category, status) {
  return cards.filter(card =>
    (category === "all" || card.dataset.category === category) &&
    (status === "all" || card.dataset.status === status)
  );
}
export function initLab(root = document) {
  const form = root.getElementById("lab-filters");
  const list = root.getElementById("lab-list");
  const count = root.getElementById("lab-count");
  const empty = root.getElementById("lab-empty");
  const status = root.getElementById("lab-status");
  const message = empty?.querySelector("p");
  if (!form || !list || !count || !empty || !status || !message) return;
  const cards = Array.from(list.querySelectorAll("article[data-category][data-status]"));
  const inputs = Array.from(form.querySelectorAll('input[name="category"]'));
  const render = () => {
    const category = inputs.find(input => input.checked)?.value || "all";
    const all = category === "all" && status.value === "all";
    const visible = new Set(filterLab(cards, category, status.value));
    for (const card of cards) card.hidden = !visible.has(card);
    list.hidden = visible.size === 0;
    count.textContent = (all ? "전체 " : "검색 결과 ") + visible.size + "개";
    empty.hidden = visible.size !== 0;
    message.textContent = all ? "아직 공개된 개인 프로젝트가 없습니다." : "선택한 조건에 해당하는 공개 프로젝트가 없습니다.";
  };
  form.addEventListener("change", render);
  form.addEventListener("submit", event => event.preventDefault());
  render();
  form.hidden = false;
}
if (typeof document !== "undefined") initLab();
