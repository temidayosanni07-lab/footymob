import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold text-xl">
        FootyMob ⚽
      </h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/teams">Teams</Link>
        <Link href="/matches">Matches</Link>
      </div>
    </nav>
  );
}