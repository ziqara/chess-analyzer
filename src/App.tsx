import { NavLink, Routes, Route, useLocation } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";
import { SearchForm } from "./components/SearchForm";
import { OpeningPage } from "./pages/OpeningPage";

function App() {
  const { pathname } = useLocation();
  return (
    <>
      <header>
        <nav className="navBar">
          <NavLink to="/">Home</NavLink>
          {pathname !== "/" && <SearchForm />}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/player/:nick" element={<PlayerPage />}></Route>
          <Route
            path="/player/:nick/openings/:opening"
            element={<OpeningPage />}
          ></Route>

          <Route
            path="*"
            element={<h1 className="notFound">Not Found</h1>}
          ></Route>
        </Routes>
      </main>
    </>
  );
}

export default App;
