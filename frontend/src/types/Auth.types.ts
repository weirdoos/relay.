export type RegistrationForm = {
  username: string;
  email: string;
  password: string;
};

export type LoginForm = {
  email: string;
  password: string;
};

export interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  isLogged: boolean | null;
  logoutHandle: () => Promise<void>;
  registrationHandle: (data: RegistrationForm) => Promise<boolean | null>;
  loginHandle: (data: LoginForm) => Promise<boolean | null>;
}

export interface User {
  id: string;
  email: string;
  username: string;
  bio: string;
  avatarUrl: string;
  created_At: string;
  updated_At: string;
}
