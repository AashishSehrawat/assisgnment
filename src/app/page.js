import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <Link href="/profile" className="text-2xl font-bold ">Profile</Link>
      <Link href="/leaderboards" className="text-2xl font-bold">Leaderboards</Link>
      <Link href="/tournaments" className="text-2xl font-bold">Tournaments</Link>
    </div>
  );
}
