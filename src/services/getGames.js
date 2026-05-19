import {collection, getDoc, getDocs} from "firebase/firestore"
import {db} from "../firebase"

export async function getGames() {
    try {
       const querySnapshot = await getDocs(collection(db, "games"))

       const games = querySnapshot.docs.map((doc) => ({
        firestoreId:doc.id,
        ...doc.data(),
       }))

       return games
    } catch (error) {
        console.error("Error to find games:", error)
        return [];
    }
}