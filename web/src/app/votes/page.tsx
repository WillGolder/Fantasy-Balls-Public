import fs from "fs";
import path from "path";
import Link from "next/link";

type VoteCurrent = {
  id: string;
  title: string;
  opened?: string;
  deadline?: string;
  proposal: string;
  options: string[];
  how?: string;
  status: string;
};

type VotePast = {
  id: string;
  title: string;
  closed?: string;
  proposal: string;
  options: string[];
  result: string;
  tally?: string;
  notes?: string;
};

type VotesFile = {
  current: VoteCurrent | null;
  history: VotePast[];
};

function loadVotes(): VotesFile {
  const p = path.join(process.cwd(), "content", "votes.json");
  try {
    return JSON.parse(fs.readFileSync(p, "utf-8")) as VotesFile;
  } catch {
    return { current: null, history: [] };
  }
}

export default function VotesPage() {
  const data = loadVotes();
  const current = data.current;
  const history = data.history || [];

  return (
    <div className="space-y-10">
      <div className="page-header-bar">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
          League
        </p>
        <h1 className="text-3xl font-black tracking-tight mt-1">Votes</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Rule changes need a majority of yays. Current motion and archive live
          here. Edit{" "}
          <code className="text-[var(--gold)]">web/content/votes.json</code> to
          update.
        </p>
      </div>

      <section className="card p-6 space-y-3">
        <h2 className="section-title">Current vote</h2>
        {current && current.status === "open" ? (
          <>
            <h3 className="text-xl font-black">{current.title}</h3>
            <p className="text-sm text-[var(--muted)]">
              {current.opened ? `Opened ${current.opened}` : ""}
              {current.deadline ? ` · Deadline ${current.deadline}` : ""}
            </p>
            <p className="whitespace-pre-wrap">{current.proposal}</p>
            <ul className="list-disc pl-5 space-y-1">
              {current.options.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            {current.how && (
              <p className="text-sm text-[var(--muted)]">{current.how}</p>
            )}
          </>
        ) : (
          <p className="text-[var(--muted)]">No open vote right now.</p>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="section-title">Past votes</h2>
        {history.length === 0 && (
          <p className="text-sm text-[var(--muted)]">No archived votes yet.</p>
        )}
        {history.map((v) => (
          <div key={v.id} className="card p-5 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-black text-lg">{v.title}</h3>
              <span className="text-sm text-[var(--gold)]">{v.result}</span>
            </div>
            {v.closed && (
              <p className="text-xs text-[var(--muted)]">Closed {v.closed}</p>
            )}
            <p className="text-sm whitespace-pre-wrap">{v.proposal}</p>
            {v.tally && (
              <p className="text-sm text-[var(--muted)]">Tally: {v.tally}</p>
            )}
            {v.notes && (
              <p className="text-sm text-[var(--muted)]">{v.notes}</p>
            )}
          </div>
        ))}
      </section>

      <p className="text-sm text-[var(--muted)]">
        See also the{" "}
        <Link href="/rules" className="text-[var(--gold)] underline">
          constitution
        </Link>
        .
      </p>
    </div>
  );
}
