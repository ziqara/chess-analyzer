import { Box, Title } from "@mantine/core";
import { SearchForm } from "@/components/player/SearchForm";

export function HomePage() {
  return (
    <Box py="18rem">
      <Title ta="center">See which openings a player wins and loses with</Title>
      <SearchForm />
    </Box>
  );
}
