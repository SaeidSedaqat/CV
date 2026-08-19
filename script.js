/* =========================================================
   GAMES DATA
   -> Add a new game by adding a new object to this array.
   -> "image" can be any image URL.
   -> "gameUrl" is the URL that will be loaded inside the iframe.
   ========================================================= */
const games = [
  {
    name: "Game One",
    image: "https://via.placeholder.com/400x300?text=Game+One",
    gameUrl: "https://example.com/game-one/"
  },
  {
    name: "Game Two",
    image: "https://via.placeholder.com/400x300?text=Game+Two",
    gameUrl: "https://example.com/game-two/"
  },
  // Add more games here, e.g:
  // {
  //   name: "My New Game",
  //   image: "https://example.com/my-new-game.jpg",
  //   gameUrl: "https://example.com/my-new-game/"
  // },
];

/* =========================================================
   RENDER GAME CARDS
   ========================================================= */
const gamesGrid = document.getElementById("games-grid");
const gameView = document.getElementById("game-view");
const gameViewTitle = document.getElementById("game-view-title");
const gameIframe = document.getElementById("game-iframe");
const closeGameBtn = document.getElementById("close-game-btn");

function renderGames() {
  gamesGrid.innerHTML = "";

  games.forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";

    card.innerHTML = `
      <img src="${game.image}" alt="${game.name}">
      <div class="game-name">${game.name}</div>
    `;

    card.addEventListener("click", () => openGame(game));

    gamesGrid.appendChild(card);
  });
}

/* =========================================================
   OPEN / CLOSE GAME VIEW
   ========================================================= */
function openGame(game) {
  gameViewTitle.textContent = game.name;
  gameIframe.src = game.gameUrl;
  gameView.classList.remove("hidden");

  // Scroll to the game view so the user sees it immediately
  gameView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeGame() {
  gameView.classList.add("hidden");
  gameIframe.src = ""; // stop the game from running in the background
}

closeGameBtn.addEventListener("click", closeGame);

/* =========================================================
   INIT
   ========================================================= */
renderGames();
