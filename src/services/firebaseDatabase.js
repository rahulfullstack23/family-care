import { getValidIdToken } from "./firebaseAuth";

const DATABASE_URL = import.meta.env.VITE_FIREBASE_DATABASE_URL;

async function databaseRequest(path, method = "GET", data = null) {
  if (!DATABASE_URL) {
    throw new Error("Firebase database URL is missing. Check your .env file.");
  }

  const idToken = await getValidIdToken();
  const url = `${DATABASE_URL.replace(/\/$/, "")}/${path}.json?auth=${encodeURIComponent(idToken)}`;
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };

  if (data !== null) options.body = JSON.stringify(data);

  const response = await fetch(url, options);
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(result?.error || "Could not connect to Firebase Database.");
  }

  return result;
}

export async function getFamilyData(userId) {
  const result = await databaseRequest(`familycare/users/${userId}`);

  return {
    members: result?.members || [],
    medicines: result?.medicines || [],
    appointments: result?.appointments || []
  };
}

export function saveFamilyData(userId, data) {
  return databaseRequest(`familycare/users/${userId}`, "PUT", data);
}
