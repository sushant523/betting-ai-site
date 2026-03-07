export default async function handler(req, res) {

  try {

    const sports = [
      "basketball_nba",
      "americanfootball_nfl",
      "baseball_mlb"
    ];

    let games = [];

    for (const sport of sports) {

      const response = await fetch(
        `https://api.the-odds-api.com/v4/sports/${sport}/odds/?apiKey=${process.env.ODDS_API_KEY}&regions=us&markets=h2h`
      );

      const data = await response.json();

      data.forEach(game => {
        games.push({
          sport: sport,
          home: game.home_team,
          away: game.away_team,
          commence: game.commence_time
        });
      });

    }

    res.status(200).json(games);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}