interface TimeButtonsProps {
  onChange: (value: string) => void;
}

export function TimeButtons({ onChange }: TimeButtonsProps) {
  return (
    <fieldset className="timeButtons">
      <legend>Time</legend>
      <button onClick={() => onChange("all")}>All</button>
      <button onClick={() => onChange("blitz")}>Blitz</button>
      <button onClick={() => onChange("rapid")}>Rapid</button>
      <button onClick={() => onChange("bullet")}>Bullet</button>
    </fieldset>
  );
}
