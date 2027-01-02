import { Fieldset, SegmentedControl } from "@mantine/core";
interface TimeButtonsProps {
  value: string;
  onChange: (value: string) => void;
}

export function TimeButtons({ onChange, value }: TimeButtonsProps) {
  return (
    <Fieldset legend="Time" ta="center" variant="unstyled">
      <SegmentedControl
        value={value}
        onChange={onChange}
        data={[
          { label: "All", value: "all" },
          { label: "Rapid", value: "rapid" },
          { label: "Blitz", value: "blitz" },
          { label: "Bullet", value: "bullet" },
        ]}
      />
    </Fieldset>
  );
}
