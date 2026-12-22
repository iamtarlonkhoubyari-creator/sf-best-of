import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof Icon>["name"];
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "tarlon's links — best of SF",
  description: "Everything in one place: my SF map, gift guide, ShopMy shelves, the Persian group chat and Rho.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "tarlon's links",
    description: "My SF map, gift guide, ShopMy shelves, the Persian group chat and Rho.",
    url: "https://sfbestof.com/links",
    siteName: "best of SF",
    type: "website",
  },
};

type LinkItem = {
  href: string;
  title: string;
  note: string;
  icon?: IconName;
  glyph?: string;
  color: string;
  external?: boolean;
};

const LINKS: LinkItem[] = [
  {
    href: "/",
    title: "best of SF (tarlon's version)",
    note: "my map of favorite spots in the city",
    icon: "Map",
    color: "var(--accent)",
  },
  {
    href: "/favorite-things",
    title: "tt's favorite things",
    note: "the gift guide: things i own and swear by",
    icon: "Gift",
    color: "var(--rose)",
  },
  {
    href: "https://shopmy.us/tarlonk/shelves",
    title: "my ShopMy shelves",
    note: "home, fashion, beauty & wellness picks",
    icon: "Store",
    color: "var(--gg-red)",
    external: true,
  },
  {
    href: "https://docs.google.com/forms/d/e/1FAIpQLSepD8FTyAr9dRb1gacfVarNEVJEfk2gK4ua4fmSmYZw8t4Pcg/viewform",
    title: "join the persian group chat",
    note: "quick signup form, then i'll send the invite",
    icon: "Users",
    color: "var(--ocean)",
    external: true,
  },
  {
    href: "https://www.rho.co/",
    title: "Rho",
    note: "where i work: banking for startups",
    glyph: "ρ",
    color: "var(--ink)",
    external: true,
  },
];

const X_URL = "https://x.com/TarlonKhoubyari";
const LINKEDIN_URL = "https://www.linkedin.com/in/tarlon-khoubyari/";

export default function Links() {
  return (
    <main className="relative flex flex-col flex-1 min-h-screen">
      <div className="max-w-md w-full mx-auto px-5 pt-5 pb-10 flex flex-col flex-1">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <header className="text-center mt-6">
          <h1 className="font-display text-4xl leading-[1.05] font-semibold">
            tarlon{" "}
            <span className="italic font-normal" style={{ color: "var(--accent)" }}>
              (all the links)
            </span>
          </h1>
          <p className="text-sm text-[var(--ink)]/65 leading-relaxed mt-3">
            sf favorites, things i love, and my people.
          </p>
        </header>

        <nav className="mt-8 flex flex-col gap-3">
          {LINKS.map((l) => {
            const inner = (
              <>
                <span
                  className="grid place-items-center shrink-0 w-10 h-10 rounded-full"
                  style={{ background: `color-mix(in srgb, ${l.color} 14%, transparent)`, color: l.color }}
                >
                  {l.icon ? <Icon name={l.icon} size={18} /> : <span className="font-display text-xl leading-none -mt-1">{l.glyph}</span>}
                </span>
                <span className="flex-1 min-w-0 text-left">
                  <span className="block font-display text-lg leading-tight font-medium">{l.title}</span>
                  <span className="block text-xs text-[var(--ink)]/60 mt-0.5">{l.note}</span>
                </span>
                <Icon name="ArrowUpRight" size={16} className="shrink-0 text-[var(--ink)]/40" />
              </>
            );
            const cls = "chip !rounded-2xl w-full px-4 py-3.5 gap-3";
            return l.external ? (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={cls}>
                {inner}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 flex items-center justify-center gap-2">
          <a href={X_URL} target="_blank" rel="noreferrer" aria-label="X" className="chip px-3 py-1.5 text-xs font-medium">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <path d="M18.244 2H21.5l-7.5 8.572L22.5 22h-6.844l-5.36-7.013L4.18 22H.918l8.022-9.166L.5 2h7l4.844 6.41L18.244 2zm-2.4 18h1.876L7.25 4H5.27l10.574 16z" />
            </svg>
            X
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="chip px-3 py-1.5 text-xs font-medium">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
            </svg>
            LinkedIn
          </a>
        </div>

        <p className="mt-auto pt-10 text-center text-xs text-[var(--ink)]/40 font-display italic">
          sfbestof.com
        </p>
      </div>
    </main>
  );
}
