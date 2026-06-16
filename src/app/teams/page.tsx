import { getPremierLeagueStandings } from "@/lib/api";

export default async function TeamsPage() {
  const data = await getPremierLeagueStandings();

  const table = data.standings[0].table;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Teams
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {table.map((team: any) => (
          <div
            key={team.team.id}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition"
          >
            <h2 className="font-bold">
              {team.team.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}