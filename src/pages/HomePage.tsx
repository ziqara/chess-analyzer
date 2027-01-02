import { Group, Image, Title, Text, Stack } from "@mantine/core";
import { SearchForm } from "@/components/player/SearchForm";

export function HomePage() {
  return (
    <Stack justify="center" mih="80vh" gap="sm">
      <Group justify="center" gap="sm" style={{ userSelect: "none" }}>
        <Image src="/logo.png" h={72} w="auto" fit="contain" alt="" />
        <Text c="blue.7" fw={800} ff="Montserrat" lts="0.02em" size="1.75rem">
          Chess Analyzer
        </Text>
      </Group>

      <Title ta="center" size="1.125rem" fw={400} c="dimmed">
        See which openings a player wins and loses with
      </Title>
      <SearchForm />
    </Stack>
  );
}
