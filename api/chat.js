export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {

    const { message } = req.body;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `You are an expert sports betting analyst. 
        Provide betting insights, predictions, and analysis for sports games. Use logical reasoning, team form, and matchup analysis. User question: ${message}`
      })
    });

    const data = await response.json();

    const reply =
      data.output?.[0]?.content?.[0]?.text ||
      data.output_text ||
      "No AI response";

    res.status(200).json({ reply });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}