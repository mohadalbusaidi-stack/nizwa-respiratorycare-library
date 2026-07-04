const grid = document.getElementById("posterGrid");
const searchInput = document.getElementById("searchInput");
const posterCount = document.getElementById("posterCount");
const totalPostersHero = document.getElementById("totalPostersHero");
const emptyState = document.getElementById("emptyState");
const sortButtons = document.querySelectorAll(".sort-btn");

let currentSort = "default";

function sortedItems(items) {
  let arr = [...items];

  if (currentSort === "az") {
    arr.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
  }

  if (currentSort === "newest") {
    arr.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }

  return arr;
}

function cardTemplate(poster) {
  const image = poster.image && poster.image.trim()
    ? `<img src="${poster.image}" alt="${poster.title}">`
    : `<span>Poster Image</span>`;

  return `
    <article class="poster-card">
      <div class="poster-thumb">${image}</div>
      <div class="poster-body">
        <h3 class="poster-title">${poster.title || "Poster Title"}</h3>
        <div class="poster-meta">${poster.category || "General"} • ${poster.date || ""}</div>
        <a class="open-btn" href="${poster.pdf || "#"}" target="_blank">📄 Open Poster</a>
      </div>
    </article>
  `;
}

function render() {
  const q = searchInput.value.trim().toLowerCase();

  let items = posters.filter(p => {
    const text = `${p.title || ""} ${p.category || ""} ${p.keywords || ""}`.toLowerCase();
    return text.includes(q);
  });

  items = sortedItems(items);

  grid.innerHTML = items.map(cardTemplate).join("");
  posterCount.textContent = items.length;
  totalPostersHero.textContent = posters.length;
  emptyState.hidden = items.length !== 0;
}

searchInput.addEventListener("input", render);

sortButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sortButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentSort = btn.dataset.sort;
    render();
  });
});

render();