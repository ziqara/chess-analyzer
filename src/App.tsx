import { NavLink, Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";

function App() {
  return (
    <div>
      <nav>
        <NavLink to="/">Home</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route
          path="*"
          element={<span className="notFound">Not Found</span>}
        ></Route>
        <Route path="/player/:nick" element={<PlayerPage />}></Route>
      </Routes>
    </div>
  );
}

export default App;
