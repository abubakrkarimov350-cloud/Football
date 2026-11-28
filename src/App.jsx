
import { useState } from "react";
import "./index.css";

export default function App() {
  const [games, setGames] = useState([
    { id: 1, name: "FC Mobile", top: true },
    { id: 2, name: "Minecraft", top: false },
    { id: 3, name: "GTA V", top: true },
  ]);

  const [name, setName] = useState("");
  const [onlyTop, setOnlyTop] = useState(false);

  function addGame() {
    const newName = name.trim();

    if (!newName) {
      alert("O'yin nomini kiriting!");
      return;
    }

    setGames([
      ...games,
      {
        id: Date.now(),
        name: newName,
        top: false,
      },
    ]);

    setName("");
  }

  function editGame(id) {
    const game = games.find((g) => g.id === id);
    const yangi = prompt("Yangi nom:", game.name);

    if (yangi === null) return;

    if (!yangi.trim()) {
      alert("Nom bo'sh bo'lmasin!");
      return;
    }

    setGames(
      games.map((g) =>
        g.id === id
          ? { ...g, name: yangi.trim() }
          : g
      )
    );
  }

  function toggleTop(id) {
    setGames(
      games.map((g) =>
        g.id === id
          ? { ...g, top: !g.top }
          : g
      )
    );
  }

  function deleteGame(id) {
    setGames(games.filter((g) => g.id !== id));
  }

  const visibleGames = onlyTop
    ? games.filter((g) => g.top)
    : games;

  return (
    <div className="page">
      <div className="container">
        <h1>🎮 Mening o'yinlarim</h1>

        <div className="add-form">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="O'yin nomini kiriting..."
          />

          <button className="add-btn" onClick={addGame}>
            + Qo'shish
          </button>
        </div>

        <button
          className={`filter-btn ${onlyTop ? "active" : ""}`}
          onClick={() => setOnlyTop(!onlyTop)}
        >
          {onlyTop ? "Barcha o'yinlar" : "⭐ Faqat Top"}
        </button>

        {games.length === 0 ? (
          <h2 className="empty">Hali o'yin yo'q</h2>
        ) : visibleGames.length === 0 ? (
          <h2 className="empty">Top o'yin yo'q</h2>
        ) : (
          <div className="game-list">
            {visibleGames.map((g) => (
              <div className="game-card" key={g.id}>
                <span className="game-name">
                  {g.top && "⭐ "}
                  {g.name}
                </span>

                <div className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => editGame(g.id)}
                  >
                    ✏️
                  </button>

                  <button
                    className="star-btn"
                    onClick={() => toggleTop(g.id)}
                  >
                    {g.top ? "★" : "☆"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteGame(g.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="count">
          Jami o'yinlar: {games.length}
        </p>
      </div>
    </div>
  );
}
