import { team } from "@/data/dashboard";

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-white">
      {initials}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Governance
        </p>
        <h3 className="text-2xl font-semibold tracking-tight">
          Key Stakeholders
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {team.map((member) => (
          <div
            key={member.name}
            className="flex items-center gap-4 rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <Initials name={member.name} />
            <div>
              <p className="text-sm font-semibold">{member.name}</p>
              <p className="text-xs text-text-secondary">{member.role}</p>
              <p className="text-xs text-text-secondary">
                {member.department}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
