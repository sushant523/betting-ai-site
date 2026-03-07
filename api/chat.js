export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {

    const { message } = req.body;

    // Fetch NBA odds
    let gamesData = [];

    try {
      const oddsResponse = await fetch(
        `https://api.the-odds-api.com/v4/sports/basketball_nba/odds/?apiKey=${process.env.ODDS_API_KEY}&regions=us&markets=h2h`
      );

      gamesData = await oddsResponse.json();

    } catch (err) {
      console.log("Odds API failed:", err);
    }

    // Find games relevant to the user's message
    const relevantGames = gamesData.filter(game =>
      message.toLowerCase().includes(game.home_team.toLowerCase()) ||
      message.toLowerCase().includes(game.away_team.toLowerCase())
    );

    // If no specific game mentioned, send first few games
    const gamesForAI = relevantGames.length > 0
      ? relevantGames
      : gamesData.slice(0,5);

    // Send to OpenAI
    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `
You are a professional sports betting analyst.

Here are today's NBA games with betting odds:

${JSON.stringify(gamesForAI)}

Analyze the matchup and provide betting insights.

User question: ${message}
`
      })
    });

    const data = await aiResponse.json();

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