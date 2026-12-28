const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
const SESSION_KEY = "familycare_firebase_session";

function saveSession(response) {
  const session = {
    localId: response.localId || response.user_id,
    email: response.email,
    idToken: response.idToken || response.id_token,
    refreshToken: response.refreshToken || response.refresh_token,
    expiresAt: Date.now() + Number(response.expiresIn || response.expires_in) * 1000
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getSavedSession() {
  const savedSession = localStorage.getItem(SESSION_KEY);

  if (!savedSession) return null;

  try {
    return JSON.parse(savedSession);
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

async function sendAuthRequest(endpoint, email, password) {
  if (!API_KEY) {
    throw new Error("Firebase API key is missing. Check your .env file.");
  }

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:${endpoint}?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    const code = result.error?.message || "UNKNOWN_ERROR";
    throw new Error(getAuthErrorMessage(code));
  }

  return saveSession(result);
}

export function createAccount(email, password) {
  return sendAuthRequest("signUp", email, password);
}

export function signIn(email, password) {
  return sendAuthRequest("signInWithPassword", email, password);
}

function getAuthErrorMessage(code) {
  const messages = {
    EMAIL_EXISTS: "This email is already registered. Please log in.",
    INVALID_EMAIL: "Please enter a valid email address.",
    WEAK_PASSWORD: "Password should contain at least 6 characters.",
    EMAIL_NOT_FOUND: "No account found with this email.",
    INVALID_PASSWORD: "Incorrect password.",
    INVALID_LOGIN_CREDENTIALS: "Email or password is incorrect.",
    USER_DISABLED: "This account has been disabled."
  };

  return messages[code] || "Something went wrong. Please try again.";
}

// Firebase ID tokens expire, so refresh the token before a database request if needed.
export async function getValidIdToken() {
  const session = getSavedSession();

  if (!session) throw new Error("Please log in again.");
  if (session.expiresAt > Date.now() + 60000) return session.idToken;

  const response = await fetch(
    `https://securetoken.googleapis.com/v1/token?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: session.refreshToken
      })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    clearSession();
    throw new Error("Your session expired. Please log in again.");
  }

  const updatedSession = saveSession({
    user_id: result.user_id,
    email: session.email,
    id_token: result.id_token,
    refresh_token: result.refresh_token,
    expires_in: result.expires_in
  });

  return updatedSession.idToken;
}
