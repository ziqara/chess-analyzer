export type ColorFilter = "all" | "black" | "white";

interface ColorButtonsProps {
  onChange: (value: ColorFilter) => void;
}

export function ColorButtons({ onChange }: ColorButtonsProps) {
  return (
    <div className="colorButtons">
      <button onClick={() => onChange("all")}>All</button>
      <button onClick={() => onChange("black")}>Black</button>
      <button onClick={() => onChange("white")}>White</button>
    </div>
  );
}
