import { getFunctions, httpsCallable } from "firebase/functions";
import { app } from "../firebase";

const functions = getFunctions(app, "us-central1");

export const setAdmin = async (email) => {
  const setAdminFunction = httpsCallable(functions, "setAdmin");

  const result = await setAdminFunction({
    email: email,
  });

  return result.data;
};