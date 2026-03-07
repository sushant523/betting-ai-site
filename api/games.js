export default async function handler(req, res) {

  try {

    const response = await fetch(
      `https://api.the-odds-api.com/v4/sports/basketball_nba/odds/?apiKey=${process.env.ODDS_API_KEY}&regions=us&markets=h2h`
    );

    const data = await response.json();

    const games = data.map(game => {

      const bookmaker = game.bookmakers?.[0];

      const outcomes = bookmaker?.markets?.[0]?.outcomes || [];

      return {
        home: game.home_team,
        away: game.away_team,
        odds: outcomes.map(o => `${o.name} ${o.price}`).join(" | ")
      };

    });

    res.status(200).json(games);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}