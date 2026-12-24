import { useState } from "react";
import { useNavigate } from "react-router";

export function HomePage() {
  const [nick, setNick] = useState<string>("");
  const navigate = useNavigate();
  function handleSearch(e: React.SubmitEvent) {
    e.preventDefault();
    if (nick.trim() === "") return;
    navigate(`/player/${nick.trim()}`);
  }
  return (
    <form onSubmit={handleSearch}>
      <input
        id="searchPlayer"
        placeholder="search..."
        value={nick}
        onChange={(e) => setNick(e.target.value)}
      />
      <button>search</button>
    </form>
  );
}
