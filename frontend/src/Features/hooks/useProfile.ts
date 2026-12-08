import { useQuery } from "@tanstack/react-query";
import { getProfilePage } from "../api/getProfilePage";

export function useProfile(id: string) {
  return useQuery({
    queryKey: ["profile", id],
    queryFn: () => getProfilePage(id),
    enabled: Boolean(id),
  });
}
