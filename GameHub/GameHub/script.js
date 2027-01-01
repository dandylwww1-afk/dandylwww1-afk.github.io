/*
  GAMEHUB GAME LIST
  Add one object for each HTML game you want to show.
  Put each game in its own folder inside /games/.
  Example: games/my-game/index.html
*/
const games = [
  {
    title: "My First Game",
    description: "Replace this card with one of your own browser games.",
    category: "Arcade",
    folder: "games/my-first-game/",
    emoji: "🎮",
    cover: "linear-gradient(135deg, #6047a8, #237c91)"
  },
  {
    title: "Puzzle Project",
    description: "A place for your next puzzle or brain-teaser game.",
    category: "Puzzle",
    folder: "games/puzzle-project/",
    emoji: "🧩",
    cover: "linear-gradient(135deg, #a34f88, #553e9c)"
  },
  {
    title: "Action Demo",
    description: "Showcase an action game made with HTML, CSS, and JavaScript.",
    category: "Action",
    folder: "games/action-demo/",
    emoji: "⚡",
    cover: "linear-gradient(135deg, #b65d37, #713c83)"
  }
];

const grid = document.getElementById("gameGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const gameCount = document.getElementById("gameCount");
let activeCategory = "All";

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleGames = games.filter(game => {
    const matchesCategory = activeCategory === "All" || game.category === activeCategory;
    const matchesSearch = `${game.title} ${game.description} ${game.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  gameCount.textContent = visibleGames.length;
  grid.innerHTML = visibleGames.map(game => `
    <article class="game-card">
      <div class="game-cover" style="--cover:${game.cover}">
        <span class="game-tag">${escapeHTML(game.category)}</span>
        <span class="cover-emoji">${escapeHTML(game.emoji)}</span>
      </div>
      <div class="game-info">
        <h3>${escapeHTML(game.title)}</h3>
        <p>${escapeHTML(game.description)}</p>
        <div class="game-bottom">
          <span class="game-type">BROWSER GAME</span>
          <a class="play-link" href="${safeFolder(game.folder)}">Play game <span>↗</span></a>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visibleGames.length !== 0;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safeFolder(folder) {
  // Keep links relative to this GitHub Pages site.
  return String(folder).replace(/\\/g, "").replace(/^\/+/, "");
}

searchInput.addEventListener("input", renderGames);
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderGames();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderGames();
