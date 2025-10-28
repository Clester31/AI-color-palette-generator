"use client";

import type { Message } from "@anthropic-ai/sdk/resources/messages";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { processText } from "@/lib/utils";
import ColorBlock from "./ColorBlock";
import PaletteDisplay from "./PaletteDisplay";

interface PromptResponseProps {
  response: Message | null;
  isLoading: boolean;
  textFormatParams: { paletteCount: number; paletteColors: number } | null | undefined;
}

export function PromptResponse({
  response,
  isLoading,
  textFormatParams,
}: PromptResponseProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col">
        <LoadingSpinner />
        <h1>Response Generating...</h1>
      </div>
    );
  }

  if (!response || !textFormatParams) {
    return null;
  }

  const textContent = response.content.find((block) => block.type === "text");
  const responseText =
    textContent && "text" in textContent ? textContent.text : "";
  const palettes = processText(responseText, textFormatParams);

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="text-center">Generated Color Palettes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap justify-center gap-4">
          {palettes.map((palette, index) => {
            return (
              <PaletteDisplay palette={palette} index={index} key={index} />
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
