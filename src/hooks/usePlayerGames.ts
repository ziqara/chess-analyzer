import { useQuery } from "@tanstack/react-query";
import { getLastMonthGames } from "../api/chessCom";

export function usePlayerGames(nick: string) {
  return useQuery({
    queryKey: ["games", nick],
    queryFn: () => getLastMonthGames(nick),
  });
}
