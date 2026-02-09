import { PROJECT_INFO } from "@/data/dashboard";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-text-secondary sm:flex-row">
        <p>
          {PROJECT_INFO.name} &middot; {PROJECT_INFO.code}
        </p>
        <p>Confidential &mdash; Internal Use Only</p>
      </div>
    </footer>
  );
}
