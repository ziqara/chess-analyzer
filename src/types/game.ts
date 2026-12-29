type Player = {
  username: string;
  result: string;
};

export interface Game {
  white: Player;
  black: Player;
  eco?: string;
  url?: string;
  time_class: string;
  end_time: number;
}

export interface Games {
  games: Game[];
}

export type GameResult = "win" | "draw" | "loss";
