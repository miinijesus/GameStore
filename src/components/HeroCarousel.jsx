import { useState } from "react";
import { Link } from "react-router-dom";
import featuredGames from "../data/FeaturedGames";

function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentGame = featuredGames[currentIndex];

  function handleNext() {
    if (currentIndex === featuredGames.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handlePrevious() {
    if (currentIndex === 0) {
      setCurrentIndex(featuredGames.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  }

  function handleSelectGames(index) {
    setCurrentIndex(index);
  }

  return (
    <section className="hero-carousel">
      <div className="hero-main">
        <img
          src={currentGame.banner}
          alt={currentGame.title}
          className="hero-main-image"
        />
        <button className="hero-nav hero-nav-left" onClick={handlePrevious}>
          &#8249;
        </button>
        <button className="hero-nav hero-nav-right" onClick={handleNext}>
          &#8250;
        </button>

        <div className="hero-overlay">
          <span className="hero-badge">{currentGame.subtitle}</span>
          <h1>{currentGame.title}</h1>
          <p>{currentGame.description}</p>

          <div className="hero-actions">
            <Link
              to={`/games/${currentGame.id}`}
              className="hero-button primary"
            >
              View Game
            </Link>

            <button className="hero-button secondary">
              {currentGame.price}
            </button>
          </div>
        </div>
      </div>

      <div className="hero-thumbnails">
        {featuredGames.map((game, index) => (
          <div
            key={game.id}
            className={`hero-thumb-card ${index === currentIndex ? "active" : ""}`}
            onClick={() => handleSelectGames(index)}
          >
            <img src={game.thumbnail} alt={game.title} />
            <div className="hero-thumb-info">
              <h3>{game.title}</h3>
              <span>{game.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroCarousel;
