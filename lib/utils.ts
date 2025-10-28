import { clsx, type ClassValue } from "clsx";
import { Message } from "react-hook-form";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function switchToDarkText(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
}

const hexColorRegex = /#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\b/g;

export const processText = (
  text: string | Message & { _request_id?: string | null | undefined; },
  textFormatParams: { paletteCount: number; paletteColors: number }
) => {
  const palettes: Array<{
    name: string;
    colors: string[];
    description: string;
  }> = [];

  const paletteSections = text.split(/##\s*Palette\s*\d+\s*:/i);

  paletteSections.shift();

  for (let i = 0; i < paletteSections.length; i++) {
    const section = paletteSections[i];

    const nameMatch = section.match(/\*\*(.+?)\*\*/);
    const name = nameMatch ? nameMatch[1].trim() : `Palette ${i + 1}`;

    const sectionColors = section.match(hexColorRegex) || [];
    const paletteColors = sectionColors.slice(
      0,
      textFormatParams.paletteColors
    );

    const descriptionMatch = section.match(/This palette[^#]*/i);
    const description = descriptionMatch ? descriptionMatch[0].trim() : "";

    if (paletteColors.length > 0) {
      palettes.push({
        name,
        colors: paletteColors,
        description,
      });
    }
  }

  if (palettes.length === 0) {
    const allColors = text.match(hexColorRegex) || [];
    for (let i = 0; i < allColors.length; i += textFormatParams.paletteColors) {
      const palette = allColors.slice(i, i + textFormatParams.paletteColors);
      if (palette.length > 0) {
        palettes.push({
          name: `Palette ${Math.floor(i / textFormatParams.paletteColors) + 1}`,
          colors: palette,
          description: "",
        });
      }
    }
  }

  console.log("Palette sections found:", paletteSections.length);
  console.log("Palettes parsed:", palettes.length);
  console.log("Full text:", text);

  return palettes;
};

export const copyHexToClipboard = async (color: string) => {
  try {
    await navigator.clipboard.writeText(color);
    toast.success("Hex code copied!");
  } catch (error) {
    toast.error("error copying color to clipboard");
    console.log(error);
  }
};
