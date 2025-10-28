"use client"

import { useState } from "react";
import { PromptInput } from "./components/main/PromptInput";
import type { Message } from "@anthropic-ai/sdk/resources/messages";
import { PromptResponse } from "./components/main/PromptResponse";
import PromptHeader from "./components/main/PromptHeader";

export default function Home() {
  const [response, setResponse] = useState<Message | null>(null);
  const [textFormatParams, setTextFormatParams] = useState<{paletteCount: number, paletteColors: number} | null>()
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="home">
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <PromptHeader />
        <PromptInput setResponse={setResponse} setIsLoading={setIsLoading} setTextFormatParams={setTextFormatParams} />
        <PromptResponse response={response} isLoading={isLoading} textFormatParams={textFormatParams} />
      </div>
    </div>
  );
}