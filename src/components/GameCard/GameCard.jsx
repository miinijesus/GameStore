import { Link } from "react-router-dom";
import "./GameCard.css";

function GameCard({ game }) {
  return (
    <Link to={`/games/${game.firestoreId}`} className="game-card__link">
      <div className="card">
        <img src={game.image} alt={game.title} width="200" />

        <div className="card-content">
          <h3>{game.title}</h3>
          <p className="genre">{game.genre}</p>
          <div className="price-section">
            {game.oldPrice > game.price && (
              <span className="old-price">£{game.oldPrice}  </span>
            )}
            <span className="price"> £{game.price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default GameCard;
