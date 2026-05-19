import GameCard from "../components/GameCard/GameCard"
import games from "../data/games" 
import featuredGames from "../data/FeaturedGames"
import HeroCarousel from "../components/HeroCarousel"
import NewReleases from "../components/NewReleases/NewReleases"
import BestSellers from "../components/BestSeller/BestSeller"
import FeaturedGrid from "../components/FeaturedGrid/FeaturedGrid"
import GamePassSection from "../components/GamePassSection/GamePass"
import Community from "../components/GameStorePass/GameStorePAss"

import { onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase"
import GameStorePass from "../components/GameStorePass/GameStorePAss"
 
 function Home(){
    onAuthStateChanged(auth, (user) => {
        if(user) {
            console.log("Usuario logado:", user.email)
        } else {
            console.log(("nenhum usuario logado"))
        }
    })
    return (
        <div className="home-page">
            <HeroCarousel />
            <NewReleases />
            <BestSellers />
            <FeaturedGrid />
            <GamePassSection />
            <GameStorePass />
            


           
        </div>
    )
 }

 export default Home
