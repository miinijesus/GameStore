import "./GamePass.css"

export default function GamePassSection(){
    return(
        <section className="gamepass-section">
            <div className="gamepass-content">
                
                <h1 className="gamepass-title">Game Store Pass</h1>

                <button className="gamepass-button">JOIN OUR COMMUNITY NOW</button>
                <p className="gamepass-subtitle">Play hundreds games and watch hundreds movies</p>

                <div className="gamepass-tabs">
                    <button>Console Games</button>
                    <button>PC Games</button>
                </div>
            </div>
        </section>
    )
}