import { createContext, useContext, useEffect, useRef, useState } from "react";
import type {
  AuthContextType,
  LoginForm,
  RegistrationForm,
  User,
} from "../types/Auth.types";
import {
  ApiClient,
  RefreshClient,
  setAuthHandler,
} from "../Features/api/app.api";
import { logout } from "../Features/auth/logout";
import { registration } from "../Features/auth/registration";
import { login } from "../Features/auth/login";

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

  useEffect(() => {
    if (!accessToken) {
      setUser(null);
      setIsLoading(false);
      console.log(accessToken);
      return;
    }

    async function getUser() {
      try {
        setIsLoading(true);

        const response = await ApiClient.get("/user/me");

        setUser(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    getUser();
  }, [accessToken]);

  async function logoutHandle() {
    await logout();
    setAccessToken(null);
    setIsLogged(false);
  }
  async function registrationHandle(data: RegistrationForm) {
    const response = await registration(data);
    updateAccessToken(response);
    setIsLoading(true);

    if (response.data !== null) {
      setIsLogged(true);
      return true;
    } else {
      throw new Error("Что-то пошло не так");
    }
  }

  async function loginHandle(data: LoginForm) {
    const response = await login(data);
    updateAccessToken(response);
    console.log(response.data);
    setIsLoading(true);
    if (response.data !== null) {
      setIsLogged(true);
      return true;
    } else {
      throw new Error("Что-то пошло не так");
    }
  }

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
        logoutHandle,
        registrationHandle,
        loginHandle,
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
