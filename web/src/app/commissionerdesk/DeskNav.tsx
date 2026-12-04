import Link from "next/link";

export function DeskNav({
  current,
}: {
  current: "main" | "scores" | "playoffs";
}) {
  const link = (href: string, id: typeof current, label: string) => (
    <Link
      href={href}
      className={
        current === id
          ? "text-[var(--gold)]"
          : "text-[var(--muted)] hover:text-[var(--gold)]"
      }
    >
      {label}
    </Link>
  );

  return (
    <p className="flex flex-wrap gap-4 text-sm">
      {link("/commissionerdesk", "main", "Desk")}
      {link("/commissionerdesk/playoffs", "playoffs", "Playoff race")}
      {link("/commissionerdesk/scores", "scores", "Score vault")}
    </p>
  );
}
