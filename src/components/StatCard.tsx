import { Paper, Text } from "@mantine/core";

interface StatCardProps {
  label: string;
  value?: number | string;
}

export function StatCard({ label, value: rating }: StatCardProps) {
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
