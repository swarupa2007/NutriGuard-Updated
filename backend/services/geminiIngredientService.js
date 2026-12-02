require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function explainUnknownIngredient(ingredient) {
  const prompt = `
You are NutriGuard's food ingredient explanation assistant.

Ingredient: "${ingredient}"

Explain this ingredient for an ordinary consumer.

Return exactly this format:

Category: Food Ingredient
Explanation: Your explanation here.

OR

Category: Food Additive
Explanation: Your explanation here.

Rules:
1. Use only one category.
2. Write a maximum of TWO short sentences.
3. Explain what it is used for in food manufacturing.
4. Mention what it replaces or what benefit it provides, if applicable.
5. Use simple, understandable language.
6. Never invent its function or replacement.
7. If you cannot identify it reliably, say that its purpose could not be verified.
8. Do not provide health claims or medical advice.
9. Do not include any extra headings or text.
`;

  const response = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
    store: false,
  });

  const output = response.output_text?.trim();

  if (!output) {
    throw new Error("Gemini returned an empty explanation.");
  }

  const categoryMatch = output.match(
    /Category:\s*(Food Ingredient|Food Additive)/i
  );

  const explanationMatch = output.match(
    /Explanation:\s*([\s\S]*)/i
  );

  if (!categoryMatch || !explanationMatch) {
    throw new Error("Gemini returned an invalid explanation format.");
  }

  return {
    category: categoryMatch[1],
    explanation: explanationMatch[1].trim(),
    generatedBy: "Gemini",
  };
}

module.exports = { explainUnknownIngredient };