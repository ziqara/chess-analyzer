interface LastElo {
  last: { rating: number };
}
export interface PlayerStats {
  chess_rapid?: LastElo;
  chess_bullet?: LastElo;
  chess_blitz?: LastElo;
}
