//import games from "../../data/games"; old data
import { Link } from "react-router-dom";
import "./BestSeller.css";
import {useEffect, useState } from "react";

import { getGames } from "../../services/getGames";

function BestSellers(game) {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadGames() {
      try {
        const data = await getGames()
        setGames(data)
      } catch (error) {
        console.log("failed to load games", error)
      }
      finally{
        setLoading(false)
      }
    }
    loadGames()
  }, [])


  const bestSellers = [...games].sort((a, b) => b.sales - a.sales).slice(0, 8);
  const itemsPerPage = 4;
  const [startIndex, setStartIndex] = useState(0);

  const visibleGames = bestSellers.slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    const maxStartIndex = bestSellers.length - itemsPerPage;

    if (startIndex < maxStartIndex) {
      const nextIndex = startIndex + itemsPerPage;
      setStartIndex(Math.min(nextIndex, maxStartIndex));
    } else {
      setStartIndex(0);
    }
  };

  const handlePrev = () => {
    const maxStartIndex = bestSellers.length - itemsPerPage;

    if (startIndex > 0) {
      const prevIndex = startIndex - itemsPerPage;
      setStartIndex(Math.max(prevIndex, 0));
    } else {
      setStartIndex(maxStartIndex);
    }
  };

  return (
    <section className="best-sellers">
      <div className="best-sellers__header">
        <h2 className="best-sellers__title">Best Sellers</h2>
        <Link to={"/games"} className="best-sellers__shop-link">
          SHOP ALL &#8250;{" "}
        </Link>
      </div>
      <button onClick={handlePrev} className="best-nav best-nav-left">
        &#8249;
      </button>
      <button onClick={handleNext} className="best-nav best-nav-right">
        &#8250;
      </button>

      <div className="best-sellers__grid">
        {visibleGames.map((game) => (
          <Link to={`/games/${game.firestoreId}`} className="best-sellers__link">
            <article className="best-sellers__card" key={game.id}>
              <div className="best-sellers__image-wrapper">
                <img
                  src={game.image}
                  alt={game.title}
                  className="best-sellers__image"
                />
              </div>
              <div className="best-sellers__info">
                <h3 className="best-sellers__game-title">{game.title}</h3>
                <p className="best-sellers__platforms">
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

export default BestSellers;
