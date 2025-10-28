"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "lucide-react";
import { GetAIPrompt } from "@/services/claude/GetAIPrompt";
import type { Message } from "@anthropic-ai/sdk/resources/messages";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UseAppContext } from "@/context/Context";
import { processText } from "@/lib/utils";

const formSchema = z.object({
  prompt: z
    .string()
    .min(1, "Prompt must be at least 1 character")
    .max(512, "Prompt must be 512 characters or less"),
  paletteCount: z.number().min(2).max(6),
  paletteColors: z.number().min(3).max(10),
});

interface PromptInputProps {
  setResponse: (response: Message | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setTextFormatParams: (textFormatParams: {
    paletteCount: number;
    paletteColors: number;
  }) => void;
}

export function PromptInput({
  setResponse,
  setIsLoading,
  setTextFormatParams,
}: PromptInputProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
      paletteCount: 4,
      paletteColors: 5,
    },
  });

  const { addPrompt } = UseAppContext();

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true);
      setResponse(null);
      const msg = await GetAIPrompt(
        data.prompt,
        data.paletteCount,
        data.paletteColors
      );
      setResponse(msg.msg);
      setTextFormatParams({
        paletteCount: msg.paletteCount,
        paletteColors: msg.paletteColors,
      });
      const textContent = msg.msg.content.find(
        (block) => block.type === "text"
      );
      const responseText =
        textContent && "text" in textContent ? textContent.text : "";
      const palettes = processText(responseText, {
        paletteColors: msg.paletteColors,
        paletteCount: msg.paletteCount,
      });
      addPrompt(data.prompt, palettes);
    } catch (error) {
      console.error("Error getting AI prompt:", error);
      setResponse(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-xl">
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col items-center gap-2"
          >
            <div className="flex flex-row w-full gap-2">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel className="sr-only">Prompt</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="A warm, summer-inspired palette resembling the beach at sunset..."
                        {...field}
                        className="w-full"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" size="icon" className="shrink-0">
                <ArrowUpIcon />
              </Button>
            </div>
            <Separator />
            <div className="flex flex-row gap-4 w-full">
              <FormField
                control={form.control}
                name="paletteCount"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2 flex-1">
                    <FormLabel className="whitespace-nowrap">
                      Number of palettes
                    </FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value?.toString()}
                    >
                      <FormControl>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="6">6</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paletteColors"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2 flex-1">
                    <FormLabel className="whitespace-nowrap">
                      Colors per palette
                    </FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value?.toString()}
                    >
                      <FormControl>
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="6">6</SelectItem>
                        <SelectItem value="7">7</SelectItem>
                        <SelectItem value="8">8</SelectItem>
                        <SelectItem value="9">9</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
          </form>
          <FormMessage />
        </Form>
      </CardContent>
    </Card>
  );
}
