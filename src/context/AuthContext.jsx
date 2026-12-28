import { createContext, useContext, useState } from "react";
import { createAccount, signIn, clearSession, getSavedSession } from "../services/firebaseAuth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const session = getSavedSession();
    return session ? { uid: session.localId, email: session.email } : null;
  });

  async function signup(email, password) {
    const session = await createAccount(email, password);
    setUser({ uid: session.localId, email: session.email });
  }

  async function login(email, password) {
    const session = await signIn(email, password);
    setUser({ uid: session.localId, email: session.email });
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
