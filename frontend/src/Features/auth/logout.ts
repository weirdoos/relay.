import axios from "axios";
import { AuthApiClient } from "../api/auth.api";

export async function logout() {
  try {
    const response = await AuthApiClient.post("/auth/logout");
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
