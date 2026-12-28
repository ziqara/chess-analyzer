type GameResult = "win" | "draw" | "loss";

const drawResults = [
  "agreed",
  "repetition",
  "stalemate",
  "insufficient",
  "50move",
  "timevsinsufficient",
];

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

export function getColor(game: Game, nick: string): "white" | "black" {
  if (nick.toLowerCase() === game.black.username.toLowerCase()) {
    return "black";
  }
  return "white";
}

export function getResult(game: Game, nick: string): GameResult {
  const color = getColor(game, nick);
  const result = game[color].result;
  if (result === "win") {
    return "win";
  }
  if (drawResults.includes(result)) {
    return "draw";
  }
  return "loss";
}
