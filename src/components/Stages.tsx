"use client";

import { useState } from "react";
import { stages, type Stage } from "@/data/dashboard";

function StatusBadge({ status }: { status: Stage["status"] }) {
  const styles = {
    completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "in-progress": "bg-blue-50 text-blue-700 border-blue-200",
    upcoming: "bg-gray-50 text-gray-500 border-gray-200",
  };
  const labels = {
    completed: "Completed",
    "in-progress": "In Progress",
    upcoming: "Upcoming",
  };
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className="h-full rounded-full bg-foreground transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default function Stages() {
  const [expandedId, setExpandedId] = useState<number | null>(2);

  return (
    <section id="stages" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-1 text-xs font-medium uppercase tracking-widest text-text-secondary">
          Implementation Roadmap
        </p>
        <h3 className="text-2xl font-semibold tracking-tight">
          Project Stages
        </h3>
      </div>

      {/* Timeline */}
      <div className="space-y-0">
        {stages.map((stage, index) => {
          const isExpanded = expandedId === stage.id;
          const isLast = index === stages.length - 1;

          return (
            <div key={stage.id} className="relative flex gap-6">
              {/* Timeline line & dot */}
              <div className="flex flex-col items-center">
                <div
                  className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold ${
                    stage.status === "completed"
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : stage.status === "in-progress"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  {stage.status === "completed" ? (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M3 7l3 3 5-5" />
                    </svg>
                  ) : (
                    stage.id
                  )}
                </div>
                {!isLast && (
                  <div
                    className={`w-px grow ${
                      stage.status === "completed"
                        ? "bg-emerald-300"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>

              {/* Content */}
              <div className={`pb-8 ${isLast ? "pb-0" : ""} flex-1`}>
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : stage.id)
                  }
                  className="group flex w-full items-start justify-between text-left"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 className="text-base font-semibold group-hover:text-accent transition-colors">
                        {stage.title}
                      </h4>
                      <StatusBadge status={stage.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {stage.startDate} &mdash; {stage.endDate}
                    </p>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`mt-1 shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </button>

                {isExpanded && (
                  <div className="mt-4 rounded-xl border border-border bg-muted/30 p-5">
                    <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                      {stage.description}
                    </p>
                    <div className="mb-4">
                      <div className="mb-1 flex items-center justify-between text-xs text-text-secondary">
                        <span>Progress</span>
                        <span className="font-medium text-foreground">
                          {stage.progress}%
                        </span>
                      </div>
                      <ProgressBar progress={stage.progress} />
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-text-secondary">
                        Deliverables
                      </p>
                      <ul className="space-y-1.5">
                        {stage.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2 text-sm text-text-secondary"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
