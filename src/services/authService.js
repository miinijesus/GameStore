import { auth } from "../firebase";

export const checkIfUserIsAdmin = async () => {
    const user = auth.currentUser


    if(!user){
        return false
    }

    const tokenResult = await user.getIdTokenResult(true)

    return tokenResult.claims.admin === true
}