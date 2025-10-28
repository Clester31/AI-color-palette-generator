import Anthropic from "@anthropic-ai/sdk";

export async function GetAIPrompt(prompt: string, paletteCount: number, paletteColors: number) {
  const anthropic = new Anthropic({
    dangerouslyAllowBrowser: true,
    apiKey: process.env.NEXT_PUBLIC_CLAUDE_API_KEY!,
  });

  console.log(paletteCount, paletteColors)

  const msg = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are an agent responsible for helping users pick out a color palette for a specific use (website, art, etc.) from a prompt they send in. Carefully read the prompt and determine which colors would be best suited for what they are trying to accomplish. The prompt is: "${prompt}". Once you have read the prompt, return ${paletteCount} different palettes each containing ${paletteColors} hexadecimal color codes. Each palette must:  
     - Have a unique dominant/base color family (e.g., one red-based, one blue-based, one green-based, one yellow-based, etc.).
     - Contain ${paletteColors} colors that work harmoniously together — not simple gradients, but thoughtfully chosen supporting tones (highlights, shadows, neutrals, and accents) that fit the base.
     - Reflect the mood, tone, and context of the user’s prompt (e.g., playful, calming, elegant, moody, professional).
   - Give each palette a short, creative name that fits both the theme and base color. 
   - Make sure that for each palette, the colors are sorted in a way that best resembles a gradient, i.e., don't just set the order to random colors, make them have a flow and align with each other based of hue, and color base,
   
   If this prompt does not have anything to do with picking a color palette, tell the user that they are unable to create a palette from their response, and give them a short list of suggestions for palette themes.`,
      },
    ],
  });
  console.log(msg);
  return {msg, paletteCount, paletteColors};
}
