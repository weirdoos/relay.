import { createContext, useContext, useEffect, useState } from "react";
import type { AuthContextType, User } from "../types/Auth.types";
import { setAuthHandler } from "../Features/api/app.api";

const AuthContex = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setAuthHandler(() => accessToken, setAccessToken);
    setIsLoading(false);
  }, [accessToken]);

  return (
    <AuthContex.Provider
      value={{
        accessToken,
        setAccessToken,
        user,
        setUser,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </AuthContex.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContex);

  if (!ctx) throw new Error("хук должен быть внутри провайдера: authContext");

  return ctx;
}
