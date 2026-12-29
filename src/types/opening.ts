export interface OpeningCounts {
  games: number;
  wins: number;
  draws: number;
  losses: number;
}

export interface OpeningStats extends OpeningCounts {
  name: string;
  winrate: number;
}
