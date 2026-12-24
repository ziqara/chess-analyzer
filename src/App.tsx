import { useState } from "react";
import { NavLink, Routes, Route, useNavigate, useParams } from "react-router";

function SearchPlayer() {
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

function PlayerPage() {
  const { nick } = useParams();
  return <h1>{nick}</h1>;
}

function App() {
  return (
    <div>
      <nav>
        <NavLink to="/">Найти</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<SearchPlayer />}></Route>
        <Route path="*" element={<h1>Не найдено</h1>}></Route>
        <Route path="/player/:nick" element={<PlayerPage />}></Route>
      </Routes>
    </div>
  );
}

export default App;
