"use client";

import { Card } from "@/components/ui/card";
import { PreviousPromptInterface } from "@/context/Context";
import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PaletteDisplay from "../main/PaletteDisplay";

interface PaletteListProps {
  previousPrompts: PreviousPromptInterface[];
}

interface PromptDisplayProps {
  showDisplay: boolean;
  previousPrompt: PreviousPromptInterface | null;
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

export default function PaletteList({ previousPrompts }: PaletteListProps) {
  const [prevPromptDisplay, setPrevPromptDisplay] =
    useState<PromptDisplayProps>({ showDisplay: false, previousPrompt: null });

  const maxDialogWidth = useMemo(() => {
    if (!prevPromptDisplay.previousPrompt?.palettes) return "auto";
    
    const maxWidth = Math.max(
      ...prevPromptDisplay.previousPrompt.palettes.map((palette) => 
        calculatePaletteWidth(palette.colors.length)
      )
    );
    return `${maxWidth + 48}px`; 
  }, [prevPromptDisplay.previousPrompt]);

  return (
    <>
      <Dialog
        open={prevPromptDisplay.showDisplay}
        onOpenChange={(open) =>
          setPrevPromptDisplay({
            showDisplay: open,
            previousPrompt: open ? prevPromptDisplay.previousPrompt : null,
          })
        }
      >
        <DialogContent 
          className="p-6 space-y-6"
          style={{ 
            maxWidth: maxDialogWidth,
            width: maxDialogWidth
          }}
        >
          <DialogHeader className="mt-8">
            <DialogTitle className="text-xl font-semibold text-center w-4/5 m-auto">
              {prevPromptDisplay.previousPrompt?.title || "Previous Prompt"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-6 pt-4">
            {prevPromptDisplay.previousPrompt?.palettes.map(
              (palette, index) => (
                <div key={index} className="w-full">
                  <PaletteDisplay palette={palette} index={index} />
                </div>
              )
            )}
          </div>
        </DialogContent>
      </Dialog>

      {previousPrompts.map((p, index) => (
        <Card
          key={index}
          className="p-2 my-2 hover:bg-accent cursor-pointer transition-all duration-100 ease-in-out"
          onClick={() =>
            setPrevPromptDisplay({ showDisplay: true, previousPrompt: p })
          }
        >
          <h1 className="truncate text-sm">{p.title}</h1>
        </Card>
      ))}
    </>
  );
}
