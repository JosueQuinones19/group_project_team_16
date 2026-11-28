import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Central dashboard for managing employees, RFID cards, facilities, doors, and access records in the ECU 911 access control system.",
};

const sections = [
  {
    title: "Employees",
    description: "Add, edit, and deactivate employee profiles.",
    href: "/employees",
  },
  {
    title: "RFID Cards",
    description: "Assign, revoke, and track card credentials.",
    href: "/cards",
  },
  {
    title: "Facilities",
    description: "Manage the facilities monitored by the system.",
    href: "/facilities",
  },
  {
    title: "Doors",
    description: "Configure doors and their access permissions.",
    href: "/doors",
  },
  {
    title: "Access Records",
    description: "Review who accessed each area and when.",
    href: "/access-records",
  },
];

export default function Home() {
  return (
    <main>
      <section className="border-b border-border bg-linear-to-b from-primary-light/70 via-background to-background">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:py-20">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Access Management Dashboard
          </span>

          <h1 className="mx-auto mb-5 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            ECU 911 RFID Access Control
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-8 text-muted">
            Monitor and manage employee access across facilities. Track RFID
            cards, doors, and a complete history of access events from one
            central place.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/access-records"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
            >
              View Access Records
            </Link>

            <Link
              href="/employees"
              className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/30 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
            >
              Manage Employees
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
          Manage the system
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary-dark">
                {section.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {section.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Open
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
