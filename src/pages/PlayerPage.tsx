import { useParams } from "react-router";
import { getLastMonthGames } from "../api/chessCom";
getLastMonthGames("ziqara").then((games) => console.log(games));
export function PlayerPage() {
  const { nick } = useParams();
  return <h1>{nick}</h1>;
}
