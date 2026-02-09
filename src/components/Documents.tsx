import { documents, type Document } from "@/data/dashboard";

function CategoryBadge({ category }: { category: Document["category"] }) {
  const styles = {
    planning: "bg-blue-50 text-blue-700 border-blue-200",
    technical: "bg-purple-50 text-purple-700 border-purple-200",
    report: "bg-emerald-50 text-emerald-700 border-emerald-200",
    governance: "bg-gray-100 text-gray-600 border-gray-200",
  };
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${styles[category]}`}
    >
      {category}
    </span>
  );
}

function DocIcon() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-text-secondary"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </svg>
    </div>
  );
}

export default function Documents() {
  return (
    <section id="documents" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Reference Materials
        </p>
        <h3 className="text-2xl font-semibold tracking-tight">
          Documentation
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="group flex gap-4 rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <DocIcon />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold">{doc.title}</h4>
                <CategoryBadge category={doc.category} />
              </div>
              <p className="mb-2 text-xs leading-relaxed text-text-secondary line-clamp-2">
                {doc.description}
              </p>
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                <span>v{doc.version}</span>
                <span className="h-0.5 w-0.5 rounded-full bg-gray-300" />
                <span>Updated {doc.lastUpdated}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
