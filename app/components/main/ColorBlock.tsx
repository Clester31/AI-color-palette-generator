import { copyHexToClipboard, switchToDarkText } from "@/lib/utils";

interface ColorBlockProps {
    color: string
    index: number
    paletteLength: number
}

const adjustSize = (paletteLength: number) => {
  if (paletteLength < 5) return 128
  else if (paletteLength < 9) return 84
  else return 64
}

export default function ColorBlock({ color, index, paletteLength } : ColorBlockProps ) {
  return (
    <div key={index} className="flex flex-col items-center gap-2">
      <div
        className={`rounded-lg border border-gray-300 shadow-md text-lg hover:text-xl cursor-pointer`}
        style={{ backgroundColor: color, width: `${adjustSize(paletteLength)}px`, height: `${adjustSize(paletteLength)}px`}}
        onClick={() => copyHexToClipboard(color)}
      >
        <h1
          className="font-mono font-medium flex justify-center h-full items-center transition-all duration-150 ease-in-out"
          style={{
            color: switchToDarkText(color) ? "black" : "white",
            fontSize: `${adjustSize(paletteLength)/5}px`
          }}
        >
          {color}
        </h1>
      </div>
    </div>
  );
}
