// Progressive enhancement: static articles remain readable without JS.
export function filterStories(cards, category) {
  return cards.filter(card => category === "all" || card.dataset.category === category);
}
export function initStories(root = document) {
  const form = root.getElementById("stories-filters");
  const list = root.getElementById("stories-list");
  const count = root.getElementById("stories-count");
  const empty = root.getElementById("stories-empty");
  if (!form || !list || !count || !empty) return;
  const cards = Array.from(list.querySelectorAll("article[data-category]"));
  const inputs = Array.from(form.querySelectorAll('input[name="category"]'));
  const categories = new Set(cards.map(card => card.dataset.category));
  for (const input of inputs) {
    const available = input.value === "all" || categories.has(input.value);
    input.disabled = !available;
    const label = input.closest("label");
    if (label) { label.hidden = !available; if (!available) label.style.display = "none"; }
    if (!available && input.checked) inputs.find(item => item.value === "all").checked = true;
  }
  const render = () => {
    const selected = inputs.find(input => input.checked)?.value || "all";
    const visible = new Set(filterStories(cards, selected));
    for (const card of cards) card.hidden = !visible.has(card);
    list.hidden = visible.size === 0;
    count.textContent = (selected === "all" ? "전체 " : "검색 결과 ") + visible.size + "개";
    empty.hidden = visible.size !== 0;
    empty.querySelector("p").textContent = selected === "all"
      ? "아직 공개된 이야기가 없습니다."
      : "이 카테고리에 공개된 이야기가 없습니다.";
  };
  form.addEventListener("change", render);
  form.addEventListener("submit", event => event.preventDefault());
  render();
  form.hidden = categories.size === 0;
}
if (typeof document !== "undefined") initStories();
