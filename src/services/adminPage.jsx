import { uploadGamestoFirestore } from "./uploadGames";

export default function AdminPage() {
    return(
        <button onClick={uploadGamestoFirestore}>
            Upload games
        </button>
    )
}