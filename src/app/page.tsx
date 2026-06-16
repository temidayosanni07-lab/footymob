import { getPremierLeagueStandings } from "@/lib/api";

export default async function Home() {
  const data = await getPremierLeagueStandings();

  const table = data.standings[0].table;

  return (
  <div className="min-h-screen bg-slate-100">
    <div className="max-w-7x1 mx-auto p-6">
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl p-6 mb-6 shadow-lg">
  <h1 className="text-4xl font-bold">
    FootyMob ⚽
  </h1>

  <p className="mt-2 text-lg">
    Premier League Dashboard
  </p>
</div>
</div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-xl shadow p-4 text-gray-900">
        <h3 className="text-gray-500">
          Total Teams
        </h3>
        <p className="text-4xl font-bold mt-2">
          {table.length}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow p-4 text-gray-900">
        <h3>Competition</h3>
        <p className="text-3xl font-bold">
          EPL
        </p>
      </div>

      <div className="bg-white rounded-xl shadow p-4 text-gray-900">
        <h3>Season</h3>
        <p className="text-3xl font-bold">
          2025
        </p>
      </div>
    </div>
    <div className="bg-white rounded-xl shadow p-4 text-gray-900">
  <h2 className="text-xl font-bold mb-4">
    Premier League Standings
  </h2>

  <table className="w-full">
    <thead>
      <tr className="border-b">

    <th className="p-2">#</th>

    <th className="p-2">Team</th>

    <th className="p-2">P</th>

    <th className="p-2">W</th>

    <th className="p-2">D</th>

    <th className="p-2">L</th>

    <th className="p-2">Pts</th>

  </tr>
    </thead>

    <tbody>
      {table.map((team: any) => (
        <tr
          key={team.team.id}

  className="border-b hover:bg-slate-50 h-16"

>

  <td className="p-2">
  {team.position <= 4 ? (
    <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
      {team.position}
    </span>
  ) : (
    team.position
  )}
</td>

  <td className="p-2 flex items-center gap-3">

    <img

      src={team.team.crest}

      alt={team.team.name}

      className="w-8 h-8"

    />

    {team.team.name}

  </td>

  <td className="p-2">{team.playedGames}</td>

  <td className="p-2">{team.won}</td>

  <td className="p-2">{team.draw}</td>

  <td className="p-2">{team.lost}</td>

  <td className="p-2 font-bold">{team.points}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
</div>
);
}