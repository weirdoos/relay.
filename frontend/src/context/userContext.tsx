import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { AuthContextType, User } from "../types/Auth.types";
import { RefreshClient, setAuthHandler } from "../Features/api/app.api";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLogged, setIsLogged] = useState<boolean | null>(null);

  const accessTokenRef = useRef<string | null>(null);

  function updateAccessToken(token: string | null) {
    accessTokenRef.current = token;
    setAccessToken(token);
  }

  setAuthHandler(() => accessTokenRef.current, updateAccessToken);

  useEffect(() => {
    async function init() {
      try {
        const response = await RefreshClient.post<string | null>(
          "/auth/refresh",
        );
        updateAccessToken(response.data);
        setIsLogged(response.data !== null);
      } catch {
        updateAccessToken(null);
        setIsLogged(false);
      } finally {
        setIsLoading(false);
      }
    }

    init();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        setAccessToken: updateAccessToken,
        user,
        setUser,
        isLoading,
        setIsLoading,
        isLogged,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) throw new Error("хук должен быть внутри провайдера: authContext");

  return ctx;
}
