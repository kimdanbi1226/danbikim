// Progressive enhancement: static project cards are readable without JavaScript.
export function filterWorks(cards, type) {
  return cards.filter(card => type === "all" || card.dataset.type === type);
}
export function initWorks(root = document) {
  const form = root.getElementById("works-filters");
  const list = root.getElementById("works-list");
  const count = root.getElementById("works-count");
  const empty = root.getElementById("works-empty");
  const message = empty?.querySelector("p");
  if (!form || !list || !count || !empty || !message) return;
  const cards = Array.from(list.querySelectorAll("article[data-type]"));
  const inputs = Array.from(form.querySelectorAll('input[name="type"]'));
  const render = () => {
    const selected = inputs.find(input => input.checked)?.value || "all";
    const visible = new Set(filterWorks(cards, selected));
    for (const card of cards) card.hidden = !visible.has(card);
    list.hidden = visible.size === 0;
    count.textContent = (selected === "all" ? "전체 " : "검색 결과 ") + visible.size + "개";
    empty.hidden = visible.size !== 0;
    message.textContent = selected === "all" ? "아직 공개된 프로젝트가 없습니다." : "이 유형에 공개된 프로젝트가 없습니다.";
  };
  form.addEventListener("change", render);
  form.addEventListener("submit", event => event.preventDefault());
  render();
  form.hidden = false;
}
if (typeof document !== "undefined") initWorks();
