import axios from "axios";

export const ApiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const RefreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

let getAccessToken = () => null as string | null;
let updateAccessToken = (_token: string | null) => {};

export const setAuthHandler = (
  getter: () => string | null,
  setter: (token: string | null) => void,
) => {
  getAccessToken = getter;
  updateAccessToken = setter;
};

ApiClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

ApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const response = await RefreshClient.post("/auth/refresh");

        const newAccessToken = response.data.accessToken;

        updateAccessToken(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return ApiClient(originalRequest);
      } catch (error) {
        updateAccessToken(null);

        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
