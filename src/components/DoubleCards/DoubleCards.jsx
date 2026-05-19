import { Link } from "react-router-dom";
import "./DoubleCards.css"

import optmised from "../../assets/images/optmised.jpg"
import allgames from "../../assets/images/allgames.jpg"
export default function DoubleCard(){
    return(
        <section className="double-card__section">
            <div className="first-card">
                <img src={optmised} alt="" />
                <h3 className="card-title">Optimise for Xbox Series S</h3>
                <p className="card-description">Games featured the Optimision for Xbox Series icon</p>
                <Link className="first-card__link">SEE ALL OPTMISED GAMES </Link>
            </div>
            <div className="first-card">
                <img src={allgames} alt="" />
                <h3 className="card-title">Optimise for Xbox Series S</h3>
                <p className="card-description">Games featured the Optimision for Xbox Series icon</p>
                <Link className="first-card__link">SEE ALL OPTMISED GAMES </Link>
            </div>
        </section>
    )
}