import { PROJECT_INFO, keyMetrics } from "@/data/dashboard";

export default function Overview() {
  return (
    <section id="overview" className="mx-auto max-w-6xl px-6 pt-12 pb-8">
      {/* Title block */}
      <div className="mb-10">
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Project Dashboard
        </p>
        <h2 className="mb-3 text-3xl font-semibold tracking-tight">
          {PROJECT_INFO.name}
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-text-secondary">
          {PROJECT_INFO.objective}
        </p>
      </div>

      {/* Key metrics row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {keyMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <p className="mb-1 text-xs font-medium uppercase tracking-wider text-text-secondary">
              {metric.label}
            </p>
            <p className="text-2xl font-semibold">{metric.value}</p>
            <p className="mt-1 text-xs text-text-secondary">{metric.detail}</p>
          </div>
        ))}
      </div>

      {/* Project meta */}
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 rounded-xl border border-border bg-muted/50 px-6 py-4 text-sm text-text-secondary">
        <span>
          <span className="font-medium text-foreground">Sponsor:</span>{" "}
          {PROJECT_INFO.sponsor}
        </span>
        <span>
          <span className="font-medium text-foreground">Timeline:</span>{" "}
          {PROJECT_INFO.startDate} &mdash; {PROJECT_INFO.targetCompletion}
        </span>
        <span>
          <span className="font-medium text-foreground">Budget:</span>{" "}
          {PROJECT_INFO.budget}
        </span>
      </div>
    </section>
  );
}
