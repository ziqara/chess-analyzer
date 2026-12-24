// "eco": "https://www.chess.com/openings/Giuoco-Piano-Game-Four-Knights-Game-5.O-O"

const lastWordsOfEco = [
  "Defense",
  "Game",
  "Opening",
  "Gambit",
  "Attack",
  "System",
];

export function getOpeningName(openingUrl?: string): string {
  if (openingUrl === undefined) {
    return "Unknown opening";
  }
  const slug = openingUrl.split("/openings/")[1].split("...")[0];

  const words = slug.split("-");

  const result: string[] = [];

  for (const word of words) {
    result.push(word);
    if (lastWordsOfEco.includes(word)) {
      break;
    }
  }

  return result.join(" ");
}
