import ColorBlock from "./ColorBlock";

interface palette {
  name: string;
  colors: string[];
  description: string;
}

interface PaletteDisplayProps {
  index: number;
  palette: palette;
}

const adjustSize = (paletteLength: number) => {
  if (paletteLength < 5) return 128;
  else if (paletteLength < 9) return 84;
  else return 64;
};

const calculatePaletteWidth = (numColors: number) => {
  const colorBlockWidth = adjustSize(numColors);
  const gap = 16; 
  const padding = 64; 
  const totalWidth = numColors * colorBlockWidth + (numColors - 1) * gap + padding;
  return totalWidth;
};

export default function PaletteDisplay({
  index,
  palette,
}: PaletteDisplayProps) {
  const paletteWidth = calculatePaletteWidth(palette.colors.length);
  
  return (
    <div
      key={index}
      className="flex flex-col gap-4 bg-accent px-8 py-4 rounded-xl border border-ring"
      style={{ width: `${paletteWidth}px`, minWidth: `${paletteWidth}px` }}
    >
      <h3 className="text-xl font-bold text-center">{palette.name}</h3>
      <div className="flex flex-row gap-4 justify-center">
        {palette.colors.map((color, colorIndex) => (
          <ColorBlock
            key={colorIndex}
            color={color}
            paletteLength={palette.colors.length}
            index={colorIndex}
          />
        ))}
      </div>
      {palette.description && (
        <p className="text-sm text-muted-foreground mt-2">
          {palette.description}
        </p>
      )}
    </div>
  );
}
