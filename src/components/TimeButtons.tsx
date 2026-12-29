import { SegmentedControl } from "@mantine/core";
interface TimeButtonsProps {
  value: string;
  onChange: (value: string) => void;
}

export function TimeButtons({ onChange, value }: TimeButtonsProps) {
  return (
    <fieldset className="timeButtons">
      <legend>Time</legend>
      <SegmentedControl
        value={value}
        onChange={onChange}
        data={[
          { label: "All", value: "all" },
          { label: "Blitz", value: "blitz" },
          { label: "Rapid", value: "rapid" },
          { label: "Bullet", value: "bullet" },
        ]}
      />
    </fieldset>
  );
}
