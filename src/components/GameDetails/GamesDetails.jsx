import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getGamesById } from "../../services/getGameById";

import "./GameDetails.css";
import UploadGameImage from "../UploadGameImage/UploadGameImage";

function GameDetails() {
  const { id } = useParams();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGame() {
      const data = await getGamesById(id);
      console.log("id da rota", id);
      console.log("jogo encontrado", data);
      setGame(data);
      setLoading(false);
    }
    loadGame();
  }, []);
  if (loading) return <p>loading game...</p>;
  if (!game) {
    return <h1>Game not found</h1>;
  }

  return (
    <section className="game-detail__section">
      <div className="game-details">
        <div className="game-details__details">
          <div className="game-details__image">
            <img src={game.image} alt={game.title} />
          </div>
          <div className="game-details__descr">
            <h1>{game.title}</h1>
            <p>{game.genre}</p>
          </div>
        </div>
        <div className="game-details__btns">
          <button className="game-details__btnPrice">
            <strong>
              Price <br />
            </strong>
            {game.price}
          </button>
          <select className="game-details__btn btn-select">
            <option value="V1">Versao 1</option>
            <option value="v2">Versao 2</option>
          </select>
          <button className="game-details__btn btn-plus">Like</button>
          <button className="game-details__btn btn-plus">chart</button>
          <button className="game-details__btn btn-plus">...</button>
        </div>
      </div>
      <div className="game-publish">
        <div className="game-productor">
          <h1>PEG1</h1>
        </div>
        <div className="game-productor__info">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididu</p>
          <p>publishsers .....</p>
          <p>publishsers .....</p>
        </div>
      </div>
      <UploadGameImage key={game.firestoreId} game={game} />
    </section>
  );
}

export default GameDetails;
