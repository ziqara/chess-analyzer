import { Routes, Route, useLocation } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PlayerPage } from "./pages/PlayerPage";
import { SearchForm } from "./components/player/SearchForm";
import { OpeningPage } from "./pages/OpeningPage";
import { Container, Title } from "@mantine/core";

function App() {
  const { pathname } = useLocation();
  return (
    <>
      <header>{pathname !== "/" && <SearchForm />}</header>
      <main>
        <Container>
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/player/:nick" element={<PlayerPage />}></Route>
            <Route
              path="/player/:nick/openings/:opening"
              element={<OpeningPage />}
            ></Route>

            <Route
              path="*"
              element={<Title ta="center">Not Found</Title>}
            ></Route>
          </Routes>
        </Container>
      </main>
    </>
  );
}

export default App;
