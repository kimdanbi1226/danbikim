// Filter the archive by content type. Articles do not need a project status.
export function filterLab(cards, category, status = "all") {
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
  const message = empty?.querySelector("p");
  if (!form || !list || !count || !empty || !message) return;
  const cards = Array.from(list.querySelectorAll("article[data-category]"));
  const inputs = Array.from(form.querySelectorAll('input[name="category"]'));
  const labels = { all: "전체", article: "탐구 기록", project: "개인 프로젝트" };
  const emptyMessages = {
    all: "아직 공개된 콘텐츠가 없습니다.",
    article: "아직 공개된 탐구 기록이 없습니다.",
    project: "아직 공개된 개인 프로젝트가 없습니다."
  };
  const render = () => {
    const category = inputs.find(input => input.checked)?.value || "all";
    const visible = new Set(filterLab(cards, category));
    for (const card of cards) card.hidden = !visible.has(card);
    list.hidden = visible.size === 0;
    count.textContent = (labels[category] || "검색 결과") + " " + visible.size + "개";
    empty.hidden = visible.size !== 0;
    message.textContent = emptyMessages[category] || emptyMessages.all;
  };
  form.addEventListener("change", render);
  form.addEventListener("submit", event => event.preventDefault());
  render();
  form.hidden = false;
}
if (typeof document !== "undefined") initLab();
