import { ApiClient } from "./app.api";

export async function getProfilePage(id: string | undefined) {
  try {
    const response = await ApiClient.get(`/user/profile/${id}`);
    if (response.status === 404) return "404";
    const data = response.data;
    return data;
  } catch (error) {
    throw new Error("ошибка в запросе");
  }
}
