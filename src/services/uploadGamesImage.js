import { getDownloadURL, ref, uploadBytes } from "firebase/storage"
import { db, storage } from "../firebase"
import { arrayUnion, doc, updateDoc } from "firebase/firestore"

export async function uploadGameImage(gameId, file) {
    try {
        // creating a unique name
        const fileName = `${Date.now()}-${file.name}`

        //path to storage
        const storageRef = ref(storage, `games/${gameId}/${fileName}`)

        //uploading image
        await uploadBytes(storageRef, file)

        //get URL
        const url = await getDownloadURL(storageRef)

        //document reference
        const gameRef = doc(db, "games", gameId)

        //salving on Firestore(gallery)
        await updateDoc(gameRef, {
            gallery: arrayUnion(url)
        })

        return url
    } catch (error) {
        console.error("Error tryng to make upload", error)
        throw error
    }
}