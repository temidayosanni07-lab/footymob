const BASE_URL = "https://api.football-data.org/v4";

export async function getPremierLeagueStandings() {
  const res = await fetch(
    `${BASE_URL}/competitions/PL/standings`,
    {
      headers: {
        "X-Auth-Token": process.env.FOOTBALL_API_KEY!,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch standings");
  }

  return res.json();
}