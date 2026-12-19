import type { Metadata } from "next";
import Link from "next/link";
import BridgeIcon from "@/components/BridgeIcon";
import BouncyText from "@/components/BouncyText";
import RevealObserver from "@/components/RevealObserver";
import TiltCard from "@/components/TiltCard";
import {
  AMAZON_STATEMENT,
  FAVORITES,
  type Favorite,
  type FavoriteCategory,
  type LinkKind,
} from "@/data/favorites";

export const metadata: Metadata = {
  title: "t's favorite things (the gift guide) — best of SF",
  description:
    "Tarlon's gift guide: the things I own, use and swear by, plus a few wishlist picks.",
  alternates: { canonical: "/favorite-things" },
  openGraph: {
    title: "t's favorite things (the gift guide)",
    description: "The things I own, use and swear by, plus a few wishlist picks.",
    url: "https://sfbestof.com/favorite-things",
    siteName: "best of SF",
    type: "website",
  },
};

const GREEN = "#708238";

const KIND_LABEL: Record<LinkKind, string> = {
  amazon: "Amazon affiliate link",
  referral: "referral link",
};

function relFor(kind?: LinkKind) {
  return kind ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer";
}

function ShopLink({
  href,
  label,
  kind,
  accent,
}: {
  href: string;
  label: string;
  kind?: LinkKind;
  accent: string;
}) {
  return (
    <span className="inline-flex flex-col items-start gap-0.5">
      <a
        href={href}
        target="_blank"
        rel={relFor(kind)}
        className="press-3d inline-flex items-center gap-1 text-[12px] font-medium px-3 py-1.5 rounded-full bg-[var(--paper)] border border-[var(--ink)]/15"
        style={{ color: accent }}
      >
        {label} <span aria-hidden>↗</span>
      </a>
      {kind && (
        <span className="text-[10px] uppercase tracking-wide text-[var(--ink)]/50 pl-1">
          {KIND_LABEL[kind]}
        </span>
      )}
    </span>
  );
}

function Card({ item, cat, index }: { item: Favorite; cat: FavoriteCategory; index: number }) {
  const hasLink = Boolean(item.href || item.options?.length);
  return (
    <TiltCard index={index} className="flex flex-col rounded-2xl border-2 bg-[var(--paper)] overflow-hidden">
      {/* the "product shot" — a photo if one's been added, otherwise a typographic tile */}
      <div
        className="relative aspect-[2/1] sm:aspect-[3/2] flex flex-col justify-end p-4"
        style={{ background: cat.tint }}
      >
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <>
            {item.brand && (
              <span
                className="text-[11px] uppercase tracking-[0.14em] font-semibold"
                style={{ color: cat.accent }}
              >
                {item.brand}
              </span>
            )}
            <span
              className="font-display italic text-2xl leading-[1.1] mt-1"
              style={{ color: cat.accent }}
            >
              {item.name}
            </span>
          </>
        )}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
          {item.staple && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--paper)] text-[var(--rose)] font-medium">
              ♥ i own this
            </span>
          )}
          {item.wishlist && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--paper)] font-medium" style={{ color: GREEN }}>
              on my wishlist
            </span>
          )}
          {item.status && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--ink)] text-[var(--paper)]">
              {item.status}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 gap-2 px-4 pt-3 pb-4">
        {item.image && (
          <p className="text-sm font-semibold leading-snug">
            {item.name}
            {item.brand && <span className="font-normal text-[var(--ink)]/60"> · {item.brand}</span>}
          </p>
        )}
        {item.detail && <p className="text-xs text-[var(--ink)]/60">{item.detail}</p>}
        {item.note && (
          <p className="font-display italic text-[15px] leading-snug text-[var(--ink)]/85">
            &ldquo;{item.note}&rdquo;
          </p>
        )}
        <div className="mt-auto pt-2 flex flex-wrap gap-2">
          {item.href && (
            <ShopLink href={item.href} label="shop" kind={item.kind} accent={cat.accent} />
          )}
          {item.options?.map((o) => (
            <ShopLink key={o.href} href={o.href} label={o.label} kind={o.kind} accent={cat.accent} />
          ))}
          {!hasLink && (
            <span className="text-[12px] italic text-[var(--ink)]/45">link coming soon</span>
          )}
        </div>
      </div>
    </TiltCard>
  );
}

export default function FavoriteThings() {
  const hasAmazon = FAVORITES.some((c) =>
    c.items.some((i) => i.kind === "amazon" || i.options?.some((o) => o.kind === "amazon")),
  );

  return (
    <main className="relative flex flex-col flex-1 min-h-screen">
      <RevealObserver />
      <header className="px-4 pt-5 pb-2 sm:px-8 sm:pt-7 max-w-6xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-baseline gap-1.5 text-sm text-[var(--ink)]/60 hover:text-[var(--ink)] transition"
        >
          <span aria-hidden>←</span>
          <span className="font-display italic">
            best of SF <span style={{ color: GREEN }}>(tarlon&rsquo;s version)</span>
          </span>
        </Link>
        <BridgeIcon className="w-28 sm:w-40 h-auto mt-3 -mb-2 -ml-1 -rotate-1" />
        <h1 className="font-display text-4xl sm:text-6xl leading-[1] font-semibold">
          <span className="accent-underline"><BouncyText text="t’s favorite things" /></span>{" "}
          <span className="italic font-normal" style={{ color: GREEN }}>
            (the gift guide)
          </span>
        </h1>
        <p className="text-sm opacity-70 leading-relaxed mt-3 max-w-2xl">
          a running list of things i love.{" "}
          <span className="text-[var(--rose)]">♥</span>{" "}marks the ones i own and use all
          the time. the rest are gifts i&rsquo;ve given, things i&rsquo;ve loved, or things
          i&rsquo;m still eyeing.
        </p>
        <p className="text-xs opacity-60 leading-relaxed mt-2 max-w-2xl">
          some of these links are affiliate links 🙂 they&rsquo;re marked next to each
          one, and if you buy through them i may earn a small commission or referral
          credit. {hasAmazon && AMAZON_STATEMENT}
        </p>
      </header>

      {/* jump-to-category nav */}
      <nav
        aria-label="gift guide categories"
        className="sticky top-0 z-10 bg-[var(--bg)]/90 backdrop-blur-sm border-b border-[var(--ink)]/10"
      >
        <ul className="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 flex gap-2 overflow-x-auto no-scrollbar">
          {FAVORITES.map((c, i) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="press-3d inline-flex items-baseline gap-1.5 text-[13px] px-3 py-1 rounded-full border border-[var(--ink)]/15 bg-[var(--paper)]"
              >
                <span className="text-[10px] text-[var(--ink)]/45 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display italic">{c.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-8 pb-16">
        {FAVORITES.map((cat, i) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-16 pt-10 sm:pt-14">
            <div className="reveal flex items-baseline gap-3 border-b border-[var(--ink)]/15 pb-3">
              <span
                className="font-display text-sm tabular-nums"
                style={{ color: cat.accent }}
              >
                {String(i + 1).padStart(2, "0")}.
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold italic leading-none">
                {cat.title}
              </h2>
              <span className="ml-auto text-xs text-[var(--ink)]/50 tabular-nums">
                {cat.items.length}
              </span>
            </div>
            {cat.quote && (
              <p className="font-display italic text-lg sm:text-xl mt-4 max-w-3xl leading-snug">
                &ldquo;{cat.quote}&rdquo;
              </p>
            )}
            {cat.disclosure && (
              <p className="text-xs text-[var(--ink)]/55 mt-2 max-w-3xl">{cat.disclosure}</p>
            )}
            <ul className="mt-5 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item, j) => (
                <Card key={item.name} item={item} cat={cat} index={j} />
              ))}
            </ul>
          </section>
        ))}

        <footer className="mt-16 pt-6 border-t border-[var(--ink)]/15 text-xs text-[var(--ink)]/55 leading-relaxed">
          Vintage and Etsy/eBay listings are one-offs and may sell out. Prices and
          availability change; check the shop before you buy.
          {hasAmazon && <> {AMAZON_STATEMENT}</>}
          <div className="mt-3">
            <Link href="/" className="font-display italic hover:text-[var(--ink)] transition">
              ← back to the map
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
