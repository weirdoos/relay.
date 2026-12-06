import type { RegistrationForm } from "../../types/Auth.types";
import { AuthApiClient } from "../api/auth.api";
import axios from "axios";

export async function registration(data: RegistrationForm) {
  try {
    const response = await AuthApiClient.post("/auth/register", data);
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
