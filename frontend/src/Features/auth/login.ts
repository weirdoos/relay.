import axios from "axios";
import type { LoginForm } from "../../types/Auth.types";
import { AuthApiClient } from "../api/auth.api";

export async function login(data: LoginForm) {
  try {
    const response = await AuthApiClient.post("/auth/login", data);
    console.log(response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log("URL:", error.config?.baseURL);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);
      console.log("Message:", error.message);
    }

    throw error;
  }
}
