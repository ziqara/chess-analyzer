import { useQuery } from "@tanstack/react-query";
import { getLastGames } from "@/api/chessCom";
import axios from "axios";

export function usePlayerGames(nick: string) {
  return useQuery({
    queryKey: ["games", nick],
    queryFn: () => getLastGames(nick),
    staleTime: 5 * 60 * 1000, // 5 минут
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404)
        return false;
      return failureCount < 3;
    },
  });
}
