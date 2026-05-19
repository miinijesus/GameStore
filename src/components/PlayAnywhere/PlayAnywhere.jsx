import "./PlayAnywhere.css"
import logo from "../../assets/images/logos.png"
import { Link } from "react-router-dom"
export default function PlayAnywhere(){
    return(
        <div className="play-banner">
            <div className="play-banner__content">
                <h2>Xbox Play Anywhere</h2>

                <p>Anywhere is a great place to play. Games that are part of Xbox Play 
                    Anywhere play on console and PC for no additional cost.
                </p>

                <Link to={''} className="play-banner__link">Explore Xbox Anywhere {`>`}</Link>
            </div>

            <div className="badge">
                <img src={logo} alt="Game Store Logo" />
            </div>
        </div>
    )
}