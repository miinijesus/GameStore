import React, { useEffect, useState } from "react";
import "./NewReleases.css";
import games from "../../data/games";
import { Link } from "react-router-dom";
import { getGames } from "../../services/getGames";

function NewReleases() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadGames() {
      try {
        const data = await getGames();
        setGames(data);
      } catch (error) {
        console.log("Failed to load games", error);
      } finally {
        setLoading(false);
      }
    }
    loadGames();
  }, []);
  const today = new Date();
  const newReleases = [...games]
    .filter((game) => new Date(game.releaseDate) <= today)
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
    .slice(0, 12);

  const itemsPerPage = 4;
  const [startIndex, setStartIndex] = useState(0);

  const visibleGames = newReleases.slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    const maxStartIndex = newReleases.length - itemsPerPage;

    if (startIndex < maxStartIndex) {
      const nextIndex = startIndex + itemsPerPage;
      setStartIndex(Math.min(nextIndex, maxStartIndex));
    } else {
      setStartIndex(0);
    }
  };

  const handlePrev = () => {
    const maxStartIndex = newReleases.length - itemsPerPage;

    if (startIndex > 0) {
      const prevIndex = startIndex - itemsPerPage;
      setStartIndex(Math.max(prevIndex, 0));
    } else {
      setStartIndex(maxStartIndex);
    }
  };
  return (
    <section className="new-releases">
      <div className="new-releases__header">
        <h2 className="new-releases__title">New Releases</h2>
        <Link to={"/games"} className="new-releases__shop-btn">
          SHOP ALL
        </Link>
      </div>

      <button onClick={handlePrev} className="release-nav release-nav-left">
        &#8249;
      </button>
      <button onClick={handleNext} className="release-nav release-nav-right">
        &#8250;
      </button>
      <div className="new-releases__grid">
        {visibleGames.map((game) => (
          <Link
            to={`/games/${game.firestoreId}`}
            className="new-releases__link"
          >
            <article className="new-releases__card" key={game.id}>
              <div className="new-releases__image-wrapper">
                <img
                  src={game.image}
                  alt={game.title}
                  className="new-releases__image"
                />
              </div>
              <div className="new-releases__info">
                <h3 className="new-releases__game-title">{game.title}</h3>
                <p className="new-releases__platforms">
                  {game.platform.join(" . ")}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default NewReleases;
