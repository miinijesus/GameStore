import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth"
import {getFirestore} from "firebase/firestore"
import {getStorage} from "firebase/storage"


const firebaseConfig = {
    apiKey: "AIzaSyDnqHjR_CjNYOIDKFaLlaPqF0ntSZIT2n8",
    authDomain: "gamestore-c97b9.firebaseapp.com",
    projectId: "gamestore-c97b9",
    storageBucket: "gamestore-c97b9.firebasestorage.app",
    messagingSenderId: "962316327416",
    appId: "1:962316327416:web:b517d79f6d1a8d9b921e0d",
    measurementId: "G-CHHE2JPZX2",
};
export const app = initializeApp(firebaseConfig)

const auth = getAuth(app)

const db = getFirestore(app)

const storage = getStorage(app)

export {auth, db, storage}
