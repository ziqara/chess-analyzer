import { Fieldset, SegmentedControl } from "@mantine/core";

interface ColorButtonsProps {
  onChange: (value: string) => void;
  value: string;
}

export function ColorButtons({ onChange, value }: ColorButtonsProps) {
  return (
    <Fieldset legend="Color" ta="center" variant="unstyled">
      <SegmentedControl
        value={value}
        onChange={onChange}
        data={[
          { label: "All", value: "all" },
          { label: "Black", value: "black" },
          { label: "White", value: "white" },
        ]}
      ></SegmentedControl>
    </Fieldset>
  );
}
