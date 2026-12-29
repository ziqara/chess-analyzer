import { NavLink, Routes, Route, useLocation } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";
import { SearchForm } from "./components/SearchForm";
import { OpeningPage } from "./pages/OpeningPage";

function App() {
  const { pathname } = useLocation();
  return (
    <div>
      <nav className="navBar">
        <NavLink to="/">Home</NavLink>
        {pathname !== "/" && <SearchForm />}
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/player/:nick" element={<PlayerPage />}></Route>
        <Route
          path="/player/:nick/openings/:opening"
          element={<OpeningPage />}
        ></Route>

        <Route
          path="*"
          element={<span className="notFound">Not Found</span>}
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
