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
        input: `You are a sports betting assistant. Answer this question: ${message}`
      })
    });

    const data = await response.json();

    const text = data.output_text || "No response returned";

    res.status(200).json({
      reply: text
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}