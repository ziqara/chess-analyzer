import { ActionIcon, Group, TextInput } from "@mantine/core";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { IconSearch } from "@tabler/icons-react";

export function SearchForm() {
  const [nick, setNick] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const nickName = nick.trim();
  function handleSearch(e: React.SubmitEvent) {
    e.preventDefault();
    if (nickName === "") return;
    navigate(`/player/${nickName}`);
    setNick("");
    inputRef.current?.blur();
  }
  return (
    <form onSubmit={handleSearch}>
      <Group justify="center" py="md">
        <TextInput
          ref={inputRef}
          autoComplete="off"
          spellCheck={false}
          aria-label="Chess.com username"
          placeholder="Chess.com username"
          value={nick}
          onChange={(e) => setNick(e.target.value)}
          rightSectionPointerEvents="all"
          rightSection={
            <ActionIcon aria-label="Search" type="submit">
              <IconSearch size={20} />
            </ActionIcon>
          }
        />
      </Group>
    </form>
  );
}
