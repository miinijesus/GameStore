import React from "react";
import "./FeaturedGrid.css";
import games from "../../data/games";

function FeaturedGrid() {
  const featuredGames = [
    { ...games[8], layout: "main-left" },
    { ...games[3], layout: "top-center" },
    { ...games[9], layout: "bottom-left" },
    { ...games[11], layout: "bottom-wide" },
  ];


  return (
    <section className="featured-grid__section">
      <div className="featured-games__grid">
        {featuredGames.map((game) => (
          <article
            key={game.id}
            className={`featured-card featured-card__${game.layout}`}
          >
            <img
              src={game.image}
              alt={game.title}
              className="featured-card__image"
            />
            <div className="featured-card__overlay"></div>

            <div className="featured-card__content">
            <span className={`featured-card__badge badge--${game.badge.toLowerCase().replaceAll(" ", "")}`}>{game.badge}</span>
              <h2 className="featured-card__title">{game.title}</h2>
              <p className="featured-card__description">{game.description}</p>
              <p className="featured-card__meta">
                <strong>Genre: </strong>
                {game.genre}
              </p>
              <p className="featured-card__meta">
                <strong>Price: </strong>
                {game.price}
              </p>

              <button className="featured-card__button">GET IT NOW</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedGrid;
