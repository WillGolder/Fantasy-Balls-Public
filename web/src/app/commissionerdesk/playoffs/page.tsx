import Link from "next/link";
import { getDeskConfig, getPlayoffRace } from "@/lib/desk";
import { siteName } from "@/lib/owners";
import { DeskNav } from "../DeskNav";
import { GenericSortable } from "@/components/GenericSortable";

export default function DeskPlayoffsPage() {
  const cfg = getDeskConfig();
  const race = getPlayoffRace(cfg.sport, cfg.year);

  return (
    <div className="space-y-10">
      <div className="page-header-bar space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
          Hidden desk
        </p>
        <h1 className="text-3xl font-black tracking-tight">Playoff race</h1>
        <p className="text-sm text-[var(--muted)]">
          {cfg.sport === "football" ? "Football" : "Baseball"} {cfg.year}
          {race ? ` · ${race.playoffSpots}-team playoffs` : ""}. Wins-only math
          (no H2H/PF tiebreakers yet).
        </p>
        <DeskNav current="playoffs" />
      </div>

      {!race && (
        <p className="card p-5 text-[var(--muted)]">
          No season data for {cfg.sport} {cfg.year}. Check desk.json.
        </p>
      )}

      {race && (
        <>
          <p className="text-sm text-[var(--muted)]">{race.note}</p>

          <section className="grid gap-3 sm:grid-cols-3">
            <div className="card p-4">
              <p className="text-xs uppercase text-[var(--gold)]">Clinched</p>
              <ul className="mt-2 space-y-1 font-bold">
                {race.clinched.length ? (
                  race.clinched.map((t) => (
                    <li key={t.teamId}>{siteName(t.ownerName)}</li>
                  ))
                ) : (
                  <li className="font-normal text-[var(--muted)]">None yet</li>
                )}
              </ul>
            </div>
            <div className="card p-4">
              <p className="text-xs uppercase text-[var(--gold)]">Bubble</p>
              <ul className="mt-2 space-y-1 font-bold">
                {race.bubble.length ? (
                  race.bubble.map((t) => (
                    <li key={t.teamId}>
                      {siteName(t.ownerName)}{" "}
                      <span className="font-normal text-[var(--muted)]">
                        ({t.wins}-{t.losses}
                        {t.ties ? `-${t.ties}` : ""})
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="font-normal text-[var(--muted)]">—</li>
                )}
              </ul>
            </div>
            <div className="card p-4">
              <p className="text-xs uppercase text-[var(--gold)]">Eliminated</p>
              <ul className="mt-2 space-y-1 font-bold">
                {race.eliminated.length ? (
                  race.eliminated.map((t) => (
                    <li key={t.teamId}>{siteName(t.ownerName)}</li>
                  ))
                ) : (
                  <li className="font-normal text-[var(--muted)]">None yet</li>
                )}
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="section-title">Standings · magic numbers</h2>
            <GenericSortable
              defaultSortKey="rank"
              columns={[
                { key: "rank", label: "#", align: "right" },
                { key: "owner", label: "Owner" },
                { key: "record", label: "Record" },
                { key: "pf", label: "PF", align: "right" },
                { key: "rem", label: "Left", align: "right" },
                { key: "max", label: "Max W", align: "right" },
                { key: "gb", label: "GB", align: "right" },
                { key: "magic", label: "Magic", align: "right" },
                { key: "status", label: "Status" },
              ]}
              rows={race.teams.map((t) => ({
                key: String(t.teamId),
                rank: t.rank,
                owner: siteName(t.ownerName),
                record: `${t.wins}-${t.losses}${t.ties ? `-${t.ties}` : ""}`,
                pf: Number(t.pf.toFixed(1)),
                rem: t.remaining,
                max: t.maxWins,
                gb: t.gamesBack,
                magic: t.magicNumber == null ? "—" : t.magicNumber,
                status: t.status,
              }))}
            />
            <p className="text-xs text-[var(--muted)]">
              Magic = wins still needed to clinch vs the current first team out
              (simplified). 0 = locked. — = eliminated.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="section-title">Key remaining games</h2>
            {race.keyGames.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">
                No unscored bubble-relevant games in the archive.
              </p>
            ) : (
              <div className="space-y-2">
                {race.keyGames.map((g, i) => (
                  <div key={i} className="card p-4">
                    <p className="font-black">
                      {siteName(g.ownerA)} vs {siteName(g.ownerB)}
                      {g.week != null ? (
                        <span className="font-normal text-[var(--muted)]">
                          {" "}
                          · week {g.week}
                        </span>
                      ) : null}
                    </p>
                    <p className="text-sm text-[var(--muted)]">
                      {g.statusA} vs {g.statusB} — {g.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="section-title">Bubble remaining schedules</h2>
            {race.bubble.length === 0 && (
              <p className="text-sm text-[var(--muted)]">No bubble teams.</p>
            )}
            {race.bubble.map((t) => {
              const sched = race.remainingByOwner[t.ownerName] || [];
              return (
                <div key={t.teamId} className="card p-4 space-y-1">
                  <p className="font-black">
                    {siteName(t.ownerName)}{" "}
                    <span className="font-normal text-[var(--muted)]">
                      {t.wins}-{t.losses} · {t.remaining} left · max {t.maxWins}W
                    </span>
                  </p>
                  {sched.length === 0 ? (
                    <p className="text-sm text-[var(--muted)]">
                      No opponent list in archive (estimated remaining only).
                    </p>
                  ) : (
                    <ul className="text-sm space-y-0.5">
                      {sched.map((s, i) => (
                        <li key={i}>
                          vs {siteName(s.owner)}
                          {s.week != null ? ` (w${s.week})` : ""}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>

          <p className="text-sm text-[var(--muted)]">
            <Link href="/commissionerdesk" className="text-[var(--gold)] underline">
              ← Back to desk
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
