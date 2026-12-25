import { useQuery } from "@tanstack/react-query";
import { getPlayerStats } from "../api/chessCom";

export function usePlayerStats(nick: string) {
  return useQuery({
    queryKey: ["stats", nick],
    queryFn: () => getPlayerStats(nick),
  });
}
