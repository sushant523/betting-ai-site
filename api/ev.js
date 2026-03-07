export default async function handler(req, res) {

  try {

    const response = await fetch(
      `https://api.the-odds-api.com/v4/sports/basketball_nba/odds/?apiKey=${process.env.ODDS_API_KEY}&regions=us&markets=h2h`
    );

    const games = await response.json();

    const picks = [];

    games.forEach(game => {

      const bookmaker = game.bookmakers?.[0];

      const outcomes = bookmaker?.markets?.[0]?.outcomes || [];

      outcomes.forEach(outcome => {

        const impliedProbability = 1 / outcome.price;

        const modelProbability = impliedProbability + 0.05; // simple model edge

        const ev = modelProbability * outcome.price - 1;

        if (ev > 0) {

          picks.push({
            team: outcome.name,
            odds: outcome.price,
            ev: (ev * 100).toFixed(2)
          });

        }

      });

    });

    res.status(200).json(picks.slice(0,5));

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}