import { updates, type Update } from "@/data/dashboard";

function TypeIcon({ type }: { type: Update["type"] }) {
  const config = {
    milestone: {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      icon: (
        <path
          d="M5 12l5 5L20 7"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      ),
    },
    update: {
      bg: "bg-blue-50",
      text: "text-blue-600",
      icon: (
        <path
          d="M12 5v14M5 12h14"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      ),
    },
    decision: {
      bg: "bg-violet-50",
      text: "text-violet-600",
      icon: (
        <path
          d="M9 5l7 7-7 7"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      ),
    },
    risk: {
      bg: "bg-amber-50",
      text: "text-amber-600",
      icon: (
        <>
          <path
            d="M12 9v4"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </>
      ),
    },
  };

  const c = config[type];
  return (
    <div
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${c.bg} ${c.text}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24">
        {c.icon}
      </svg>
    </div>
  );
}

function TypeLabel({ type }: { type: Update["type"] }) {
  const styles = {
    milestone: "text-emerald-600",
    update: "text-blue-600",
    decision: "text-violet-600",
    risk: "text-amber-600",
  };
  return (
    <span className={`text-xs font-medium capitalize ${styles[type]}`}>
      {type}
    </span>
  );
}

export default function Updates() {
  return (
    <section id="updates" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Activity
        </p>
        <h3 className="text-2xl font-semibold tracking-tight">
          Recent Updates
        </h3>
      </div>

      <div className="space-y-3">
        {updates.map((update) => (
          <div
            key={update.id}
            className="group rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <div className="flex gap-4">
              <TypeIcon type={update.type} />
              <div className="flex-1 min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-semibold">{update.title}</h4>
                  <TypeLabel type={update.type} />
                </div>
                <p className="mb-2 text-sm leading-relaxed text-text-secondary">
                  {update.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-text-secondary">
                  <span>{update.date}</span>
                  <span className="h-0.5 w-0.5 rounded-full bg-gray-300" />
                  <span>{update.author}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
