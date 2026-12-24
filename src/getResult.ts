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
}

const game: Game = {
  white: { username: "erik", result: "win" },
  black: { username: "Bartek", result: "timeout" },
};

function getColor(game: Game, nick: string): "white" | "black" {
  if (nick.toLowerCase() === game.black.username.toLowerCase()) {
    return "black";
  }
  return "white";
}

function getResult(game: Game, nick: string): GameResult {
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
