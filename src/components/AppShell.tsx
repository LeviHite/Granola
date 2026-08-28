"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    href: "/",
    label: "Discover",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 3l2.2 6.5H21l-5.4 4 2.1 6.5L12 16.5 6.3 20l2.1-6.5L3 9.5h6.8L12 3z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: "/friends",
    label: "Crew",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19c0-2.8 2.4-4.8 5.5-4.8s5.5 2 5.5 4.8" strokeLinecap="round" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M15.2 19c.4-1.7 1.7-3 3.5-3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/create",
    label: "Plan",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" opacity="0.35" />
      </svg>
    ),
  },
  {
    href: "/profile/u-me",
    label: "You",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideNav = pathname.startsWith("/create");

  return (
    <div className="topo-bg mx-auto min-h-screen max-w-phone bg-atmosphere text-ink">
      <header className="sticky top-0 z-20 border-b border-spruce/10 bg-surface/90 px-4 py-3.5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="animate-drift flex h-9 w-9 items-center justify-center rounded-xl bg-spruce text-surface" style={{ boxShadow: "0 3px 0 0 #1B4332" }} aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 18 L12 4 L20 18 Z" strokeLinejoin="round" />
                <path d="M9 18h6" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <Link href="/" className="font-display text-xl font-bold tracking-tight text-ink">
                Granola
              </Link>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
                Ideal days outdoors
              </p>
            </div>
          </div>
          <span className="rounded-full bg-lake-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lake-deep">
            Trail beta
          </span>
        </div>
      </header>
      <main className="animate-fade-up px-4 pb-28 pt-5">{children}</main>
      {!hideNav ? (
        <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-phone -translate-x-1/2 border-t border-spruce/10 bg-surface/95 px-2 pb-safe pt-1 backdrop-blur-md">
          <ul className="flex items-stretch justify-around">
            {tabs.map((tab) => {
              const active =
                tab.href === "/"
                  ? pathname === "/"
                  : pathname === tab.href || pathname.startsWith(tab.href + "/");
              const isCreate = tab.href === "/create";
              return (
                <li key={tab.href} className="flex-1">
                  <Link
                    href={tab.href}
                    className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition ${
                      active ? "text-spruce" : "text-ink-faint"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                        isCreate
                          ? "bg-gold text-ink"
                          : active
                            ? "bg-spruce-light text-spruce"
                            : "text-ink-faint"
                      }`}
                      style={isCreate ? { boxShadow: "0 3px 0 0 #1B4332" } : undefined}
                    >
                      {tab.icon}
                    </span>
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
