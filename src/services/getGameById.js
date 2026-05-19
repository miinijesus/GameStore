import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function getGamesById(firestoreId){
    try {
        const docRef = doc(db, "games", firestoreId)
        const snapshot = await getDoc(docRef)

        if(!snapshot.exists()){
            return null
        }

        return{
            firestoreId: snapshot.id,
            ...snapshot.data()
        }
    } catch (error) {
        console.error("Error while find a game", error)
        return null
    }
}