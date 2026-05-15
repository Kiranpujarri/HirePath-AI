import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateLessons(jobDescription: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an AI tutor. Create structured lessons from the job description with topic names, explanations, and learning flow.",
      },
      {
        role: "user",
        content: jobDescription,
      },
    ],
  });

  return response.choices[0].message.content;
}