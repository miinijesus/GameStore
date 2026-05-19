const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");

admin.initializeApp();

const SUPER_ADMIN_EMAIL = "vinicius.vert@hotmail.com";

exports.setAdmin = onCall(async (request) => {
  const auth = request.auth;
  const data = request.data;

  if (!auth) {
    throw new HttpsError(
      "unauthenticated",
      "You need to be logged in."
    );
  }

  const callerEmail = auth.token.email;
  const isAdmin = auth.token.admin === true;

  if (!isAdmin && callerEmail !== SUPER_ADMIN_EMAIL) {
    throw new HttpsError(
      "permission-denied",
      "Only admins can create new admins."
    );
  }

  const { email } = data;

  if (!email) {
    throw new HttpsError(
      "invalid-argument",
      "The email of the new admin is required."
    );
  }

  try {
    const user = await admin.auth().getUserByEmail(email);

    await admin.auth().setCustomUserClaims(user.uid, {
      admin: true,
    });

    return {
      message: `${email} is now an admin.`,
    };
  } catch (error) {
    console.error("Error setting admin:", error);

    throw new HttpsError(
      "internal",
      error.message || "Error setting admin."
    );
  }
});
