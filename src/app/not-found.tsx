import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#061426] px-6 text-center text-white">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300">
        <Compass className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono-tech text-xs uppercase tracking-[0.22em] text-amber-300">
        Uncharted Waters · 404
      </p>
      <h1 className="mt-2 font-display text-5xl text-white">Island Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-slate-300">
        The coordinates you requested aren&apos;t on our Log Pose chart. Return to East Blue or
        browse all 12 projects at Enies Lobby.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-amber-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
        >
          Return to East Blue
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
