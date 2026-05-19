import {collection, addDoc} from "firebase/firestore"
import { db } from "../firebase"
import games from "../data/games"

export async function uploadGamestoFirestore() {
    try{
        for (const game of games) {
            const gameData = {
                ...game,
                title_lower: game.title.toLowerCase()
            }

            await addDoc(collection(db, "games"), gameData)
        }
        console.log("All games were sent with success")
    } catch(error){
        console.error("Erro when sent game", error)
    }
}