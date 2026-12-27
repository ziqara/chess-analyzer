import { NavLink, Routes, Route, useLocation } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";
import { SearchForm } from "./components/SearchForm";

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
