import { Paper, Text } from "@mantine/core";

interface RatingCardProps {
  label: string;
  rating?: number;
}

export function RatingCard({ label, rating }: RatingCardProps) {
  return (
    <Paper withBorder p="sm" ta="center" miw={80}>
      <Text size="sm" c="dimmed">
        {label}
      </Text>
      <Text size="xl" fw={700}>
        {rating ?? "-"}
      </Text>
    </Paper>
  );
}
