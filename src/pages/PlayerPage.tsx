import { useParams } from "react-router";

export function PlayerPage() {
  const { nick } = useParams();
  return <h1>{nick}</h1>;
}
