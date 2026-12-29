import { useQuery } from "@tanstack/react-query";
import { getLastGames } from "../api/chessCom";

export function usePlayerGames(nick: string) {
  return useQuery({
    queryKey: ["games", nick],
    queryFn: () => getLastGames(nick),
    staleTime: 5 * 60 * 1000, // 5 минут
  });
}
