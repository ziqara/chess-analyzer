import { Link, useParams, useSearchParams } from "react-router";
import axios from "axios";
import { getOpeningStats } from "../utils/getOpeningStats";
import { OpeningsTable } from "../components/OpeningsTable";
import { PlayerHeader } from "../components/PlayerHeader";
import { usePlayerStats } from "../hooks/usePlayerStats";
import { usePlayerGames } from "../hooks/usePlayerGames";
import { getColor } from "../utils/getResult";
import { ColorButtons } from "../components/ColorButtons";
import { OpeningHighlights } from "../components/OpeningHighlights";
import { TimeButtons } from "../components/TimeButtons";
import { Anchor, Group, Input, Stack, TextInput } from "@mantine/core";
import { PageLoader } from "../components/PageLoader";
import { ErrorMessage } from "../components/ErrorMessage";

export function PlayerPage() {
  const { nick = "" } = useParams();

  const [searchParams, setSearchParams] = useSearchParams();

  const time = searchParams.get("time") ?? "all";
  const openingSearch = searchParams.get("q") ?? "";

  const color = searchParams.get("color") ?? "all";

  const { data: games, isPending, isError, error } = usePlayerGames(nick);
  const { data: stats } = usePlayerStats(nick);

  if (isPending) return <PageLoader />;

  if (isError) {
    const isUnknownPlayer =
      axios.isAxiosError(error) && error.response?.status === 404;
    return (
      <>
        <ErrorMessage
          message={isUnknownPlayer ? "Unknown player" : undefined}
        />
        <Anchor component={Link} to="/">
          ← Back
        </Anchor>
      </>
    );
  }

  function changeParam(name: string, value: string) {
    const next = new URLSearchParams(searchParams); // копия текущих параметров
    if (value === "") {
      next.delete(name);
    } else {
      next.set(name, value);
    }
    setSearchParams(next, { replace: true });
  }

  const visibleGames = games.filter((game) => {
    const colorMatches = color === "all" || getColor(game, nick) === color;
    const timeMatches = time === "all" || game.time_class === time;
    return colorMatches && timeMatches;
  });

  const openings = getOpeningStats(visibleGames, nick);

  const visibleOpenings = openings.filter((opening) =>
    opening.name.toLowerCase().includes(openingSearch.toLowerCase()),
  );

  return (
    <div>
      <PlayerHeader nick={nick} stats={stats} />
      <p>
        Shown: {visibleGames.length} of {games.length}
      </p>
      <Stack>
        <OpeningHighlights openings={openings} />

        <Group>
          <ColorButtons
            value={color}
            onChange={(value) =>
              changeParam("color", value === "all" ? "" : value)
            }
          />
          <TimeButtons
            value={time}
            onChange={(value) =>
              changeParam("time", value === "all" ? "" : value)
            }
          />
        </Group>

        <TextInput
          label="Opening"
          placeholder="e.g. Sicilian"
          rightSection={
            openingSearch !== "" && (
              <Input.ClearButton
                aria-label="Clear"
                onClick={() => changeParam("q", "")}
              />
            )
          }
          value={openingSearch}
          onChange={(e) => changeParam("q", e.target.value)}
        />

        {visibleOpenings.length === 0 ? (
          <p>No games for these filters</p>
        ) : (
          <OpeningsTable openings={visibleOpenings} nick={nick} />
        )}
      </Stack>
    </div>
  );
}
