import { useEffect, useState, useMemo } from "react";
import GameCard from "../../components/GameCard/GameCard";
import { getGames } from "../../services/getGames";
import "./Games.css";
import games from "../../data/games";

import { setAdmin } from "../../services/adminServices";
import { auth } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { checkIfUserIsAdmin } from "../../services/authService";

function Games() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    genre: "",
    maxPrice: "",
    platform: "",
    multiplayer: false,
  });

  const handleCheckAdmin = async () => {
    const isAdmin = await checkIfUserIsAdmin();

    console.log("Eh admin", isAdmin);

    if (isAdmin) {
      alert("Voce e admin");
    } else {
      alert("Voce nao e admin");
    }
  };

  const handleSetAdmin = async () => {
    const user = auth.currentUser;

    console.log("Usuário atual:", user?.email);

    if (!user) {
      alert("Usuário não carregado no Firebase Auth.");
      return;
    }

    try {
      await user.getIdToken(true);

      const response = await setAdmin("vinicius.vert@hotmail.com");

      alert(response.message);
    } catch (error) {
      console.log("ERRO COMPLETO:", error);
      alert(`${error.code}: ${error.message}`);
    }
  };

  useEffect(() => {
    async function loadGames() {
      try {
        const data = await getGames();
        setGames(data);
      } catch (error) {
        console.log("Failed to load games:", error);
      } finally {
        setLoading(false);
      }
    }
    loadGames();
  }, []);
  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      if (filters.genre && game.genre !== filters.genre) {
        return false;
      }

      if (filters.maxPrice && Number(game.price) > Number(filters.maxPrice)) {
        return false;
      }

      if (
        filters.platform &&
        (!game.platform || !game.platform.includes(filters.platform))
      ) {
        return false;
      }

      if (
        filters.multiplayer &&
        (!game.tags || !game.tags.includes("Multiplayer"))
      ) {
        return false;
      }

      return true;
    });
  }, [games, filters]);

  if (loading) {
    return <p>Loading games...</p>;
  }
  return (
    <div className="games-page">
      <div className="filters-sidebar">
        <h3>Filters</h3>
        <select
          className="filter-select"
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
        >
          <option value="">All genres</option>
          <option value="Action-Adventure">Action-Adventure</option>
          <option value="Action RPG">Action RPG</option>
          <option value="RPG">RPG</option>
          <option value="Third-Person Shooter">Third-Person Shooter</option>
          <option value="FPS">FPS</option>
          <option value="Turn-Based RPG">Turn-Based RPG</option>
          <option value="Action Roguelike">Action Roguelike</option>
          <option value="Life Simulation">Life Simulation</option>
        </select>

        <select
          className="filter-select"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
        >
          <option value="">Any Price</option>
          <option value="20">Up to £20</option>
          <option value="40">Up to £40</option>
          <option value="60">Up to £60</option>
          <option value="100">Over £60</option>
        </select>

        <select
          className="filter-select"
          value={filters.platform}
          onChange={(e) => setFilters({ ...filters, platform: e.target.value })}
        >
          <option value="">All Plataforms</option>
          <option value="PC">PC</option>
          <option value="PS5">PS5</option>
          <option value="PS4">PS4</option>
          <option value="Xbox Series X|S">Xbox Series X|S</option>
          <option value="Xbox One">Xbox One</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={filters.multiplayer}
            onChange={(e) =>
              setFilters({ ...filters, multiplayer: e.target.checked })
            }
          />
          Multiplayer
        </label>
      </div>

      <div className="games-container">
        {filteredGames.map((game) => (
          <GameCard key={game.firestoreId} game={game} />
        ))}
      </div>
    </div>
  );
}

export default Games;
