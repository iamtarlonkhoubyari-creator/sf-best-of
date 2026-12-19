import type { Metadata } from "next";
import Link from "next/link";
import Catalog from "@/components/Catalog";
import Icon from "@/components/Icon";
import ThemeToggle from "@/components/ThemeToggle";
import { AMAZON_STATEMENT, FAVORITES } from "@/data/favorites";

export const metadata: Metadata = {
  title: "tt's favorite things (the gift guide) — best of SF",
  description:
    "Tarlon's gift guide: the things I own, use and swear by, plus a few wishlist picks.",
  alternates: { canonical: "/favorite-things" },
  openGraph: {
    title: "tt's favorite things (the gift guide)",
    description: "The things I own, use and swear by, plus a few wishlist picks.",
    url: "https://sfbestof.com/favorite-things",
    siteName: "best of SF",
    type: "website",
  },
};

export default function FavoriteThings() {
  const hasAmazon = FAVORITES.some((c) =>
    c.items.some((i) => i.kind === "amazon" || i.options?.some((o) => o.kind === "amazon")),
  );

  return (
    <main className="relative flex flex-col flex-1 min-h-screen">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-8 pt-5 sm:pt-7 pb-5">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="chip px-3 py-1.5 text-xs font-medium">
            <Icon name="Map" size={13} />
            <span>
              best of SF <span className="hidden sm:inline text-[var(--ink)]/50">· the map</span>
            </span>
          </Link>
          <ThemeToggle />
        </div>
        <h1 className="font-display text-4xl sm:text-6xl leading-[1] font-semibold mt-6">
          tt&rsquo;s favorite things{" "}
          <span className="italic font-normal" style={{ color: "var(--accent)" }}>
            (the gift guide)
          </span>
        </h1>
        <p className="text-sm text-[var(--ink)]/70 leading-relaxed mt-3 max-w-2xl">
          a running list of things i love.{" "}
          <span className="text-[var(--rose)]">♥</span>{" "}marks the ones i own and use all
          the time. the rest are gifts i&rsquo;ve given, things i&rsquo;ve loved, or things
          i&rsquo;m still eyeing. tap anything for my notes.
        </p>
        <p className="text-xs text-[var(--ink)]/50 leading-relaxed mt-2 max-w-2xl">
          some of these links are affiliate links 🙂 they&rsquo;re marked next to each
          one, and if you buy through them i may earn a small commission or referral
          credit. {hasAmazon && AMAZON_STATEMENT}
        </p>
      </header>

      <Catalog />

      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-8 pb-10 text-xs text-[var(--ink)]/50 leading-relaxed">
        <div className="pt-6 border-t border-[var(--ink)]/10 flex flex-wrap items-center justify-between gap-3">
          <span>
            Vintage and Etsy/eBay listings are one-offs and may sell out. Prices and availability
            change; check the shop before you buy.
          </span>
          <Link href="/" className="font-display italic hover:text-[var(--ink)] transition">
            ← back to the map
          </Link>
        </div>
      </footer>
    </main>
  );
}
