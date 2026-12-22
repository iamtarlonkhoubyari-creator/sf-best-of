"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "@/components/Icon";
import {
  AMAZON_STATEMENT,
  FAVORITES,
  type Favorite,
  type FavoriteCategory,
  type LinkKind,
} from "@/data/favorites";

type Entry = { item: Favorite; cat: FavoriteCategory };

const KIND_LABEL: Record<LinkKind, string> = {
  amazon: "Amazon affiliate link",
  referral: "referral link",
  affiliate: "affiliate link",
};

const rel = (kind?: LinkKind) =>
  kind ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer";

const ALL: Entry[] = FAVORITES.flatMap((cat) => cat.items.map((item) => ({ item, cat })));

/* ───────── tile art ───────── */

function Tile({ entry, large = false }: { entry: Entry; large?: boolean }) {
  const { item, cat } = entry;
  const [broken, setBroken] = useState(false);
  const isBook = cat.id === "books";
  return (
    <div className={`cat-tile ${large ? "!rounded-2xl" : ""}`}>
      {item.image && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setBroken(true)}
          className={item.fit === "cover" ? "is-photo" : ""}
        />
      ) : (
        <div
          className={`cat-fallback ${isBook ? "" : "is-object"}`}
          style={{ background: cat.accent, color: "#fff" }}
        >
          <span className={`font-display italic leading-tight ${large ? "text-2xl" : "text-[15px]"}`}>
            {item.name}
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] opacity-80">{item.brand}</span>
        </div>
      )}
      <div className="absolute top-2 left-2 flex gap-1">
        {item.staple && (
          <span
            className="grid place-items-center w-6 h-6 rounded-full bg-white/90 text-[var(--rose)]"
            title="i own this"
          >
            <Icon name="Heart" size={12} strokeWidth={2.4} />
          </span>
        )}
        {item.wishlist && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/90 text-[#4d5c22] font-medium">
            wishlist
          </span>
        )}
        {item.status && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#24202A] text-white">{item.status}</span>
        )}
      </div>
    </div>
  );
}

/* ───────── links ───────── */

function ShopLinks({ item, big = false }: { item: Favorite; big?: boolean }) {
  const links = [
    ...(item.href ? [{ label: "shop", href: item.href, kind: item.kind }] : []),
    ...(item.options ?? []).map((o) => ({ label: o.label, href: o.href, kind: o.kind })),
  ];
  if (!links.length)
    return <span className="text-[12px] italic text-[var(--ink)]/45">link coming soon</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <span key={l.href} className="inline-flex flex-col items-start gap-1">
          <a
            href={l.href}
            target="_blank"
            rel={rel(l.kind)}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] font-medium hover:opacity-85 transition ${big ? "px-4 py-2 text-sm" : "px-3 py-1.5 text-xs"}`}
          >
            {l.label}
            <Icon name="ArrowUpRight" size={big ? 15 : 13} />
          </a>
          {l.kind && (
            <span className="text-[10px] uppercase tracking-wide text-[var(--ink)]/50 pl-1">
              {KIND_LABEL[l.kind]}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

/* ───────── detail sheet ───────── */

function Detail({ entry, onClose }: { entry: Entry; onClose: () => void }) {
  const { item, cat } = entry;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal aria-label={item.name}>
      <button className="sheet-backdrop absolute inset-0 bg-black/40" aria-label="close" onClick={onClose} />
      <div className="sheet-panel relative w-full sm:max-w-3xl max-h-[88vh] overflow-y-auto bg-[var(--paper)] rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 shadow-[0_30px_80px_-20px_rgb(var(--shadow-rgb)/0.6)]">
        <div className="sm:hidden mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--ink)]/20" />
        <button onClick={onClose} className="icon-btn absolute right-4 top-4 z-10" aria-label="close">
          <Icon name="X" size={16} />
        </button>
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-7">
          <Tile entry={entry} large />
          <div className="flex flex-col gap-3 sm:pt-6 pr-1">
            <span className="text-[11px] uppercase tracking-[0.14em]" style={{ color: cat.accent }}>
              {cat.title}
            </span>
            <div>
              <h3 className="font-display text-3xl leading-[1.05] font-semibold">{item.name}</h3>
              {(item.brand || item.detail) && (
                <p className="text-sm text-[var(--ink)]/60 mt-1.5">
                  {[item.brand, item.detail].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
            {item.staple && (
              <p className="inline-flex items-center gap-1.5 text-xs text-[var(--rose)] font-medium">
                <Icon name="Heart" size={13} strokeWidth={2.4} /> i own this
              </p>
            )}
            {item.note && (
              <p className="font-display italic text-lg leading-snug border-l-2 pl-3" style={{ borderColor: cat.accent }}>
                &ldquo;{item.note}&rdquo;
              </p>
            )}
            <div className="mt-auto pt-2">
              <ShopLinks item={item} big />
            </div>
            {cat.disclosure && (item.kind || item.options?.some((o) => o.kind)) && (
              <p className="text-[11px] text-[var(--ink)]/50 leading-snug">
                {cat.disclosure}
                {(item.kind === "amazon" || item.options?.some((o) => o.kind === "amazon")) && ` ${AMAZON_STATEMENT}`}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── catalog ───────── */

export default function Catalog() {
  const [q, setQ] = useState("");
  const [catId, setCatId] = useState<string>("all");
  const [ownedOnly, setOwnedOnly] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [open, setOpen] = useState<Entry | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return ALL.filter(({ item, cat }) => {
      if (catId !== "all" && cat.id !== catId) return false;
      if (ownedOnly && !item.staple) return false;
      if (!term) return true;
      return [item.name, item.brand, item.detail, item.note, cat.title]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [q, catId, ownedOnly]);

  // group by category when browsing everything, flat otherwise
  const groups = useMemo(() => {
    if (q.trim() || catId !== "all") return [{ cat: null as FavoriteCategory | null, entries: filtered }];
    return FAVORITES.map((cat) => ({ cat, entries: filtered.filter((e) => e.cat.id === cat.id) })).filter(
      (g) => g.entries.length,
    );
  }, [filtered, q, catId]);

  return (
    <>
      {/* toolbar */}
      <div id="guide-top" className="scroll-mt-0" />
      <div className="sticky top-0 z-20 bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md border-b border-[var(--ink)]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <label className="relative flex-1 max-w-md">
              <Icon name="Search" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink)]/45" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="search the guide"
                className="w-full bg-[var(--paper)] border border-[var(--ink)]/12 rounded-full pl-9 pr-3 py-2 text-sm placeholder:text-[var(--ink)]/40 focus:outline-none focus:border-[var(--ink)]/40 transition"
                aria-label="search the gift guide"
              />
            </label>
            <button
              onClick={() => setOwnedOnly((o) => !o)}
              className={`chip px-3 py-2 text-xs font-medium ${ownedOnly ? "!bg-[var(--ink)] !text-[var(--bg)] !border-[var(--ink)]" : ""}`}
              aria-pressed={ownedOnly}
            >
              <Icon name="Heart" size={13} className={ownedOnly ? "" : "text-[var(--rose)]"} />
              <span className="hidden sm:inline">things i own</span>
            </button>
            <div className="flex rounded-full border border-[var(--ink)]/12 bg-[var(--paper)] p-0.5" role="group" aria-label="view">
              {(["grid", "list"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  aria-label={`${v} view`}
                  className={`grid place-items-center w-8 h-8 rounded-full transition ${view === v ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--ink)]/55 hover:text-[var(--ink)]"}`}
                >
                  <Icon name={v === "grid" ? "LayoutGrid" : "List"} size={15} />
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[{ id: "all", title: "everything", n: ALL.length }, ...FAVORITES.map((c) => ({ id: c.id, title: c.title, n: c.items.length }))].map(
              (c) => (
                <button
                  key={c.id}
                  onClick={() => { setCatId(c.id); setQ(""); setOwnedOnly(false); const top = document.getElementById("guide-top"); if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth" }); }}
                  aria-pressed={catId === c.id}
                  className={`shrink-0 inline-flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-[13px] border transition ${
                    catId === c.id
                      ? "bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]"
                      : "border-[var(--ink)]/12 text-[var(--ink)]/75 hover:text-[var(--ink)] hover:border-[var(--ink)]/35"
                  }`}
                >
                  <span className="font-display italic">{c.title}</span>
                  <span className="text-[10px] opacity-60 tabular-nums">{c.n}</span>
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 pb-16">
        {filtered.length === 0 && (
          <p className="py-20 text-center text-sm text-[var(--ink)]/55">nothing matches that — try another word.</p>
        )}

        {groups.map(({ cat, entries }) => (
          <section key={cat?.id ?? "results"} id={cat?.id} className="pt-8 sm:pt-10">
            {cat && (
              <div className="flex items-baseline gap-3 mb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold italic leading-none">{cat.title}</h2>
                <span className="text-xs text-[var(--ink)]/45 tabular-nums">{entries.length}</span>
                {cat.disclosure && (
                  <span className="hidden md:block ml-auto text-[11px] text-[var(--ink)]/45 max-w-md text-right leading-snug">
                    {cat.disclosure}
                  </span>
                )}
              </div>
            )}

            {view === "grid" ? (
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-6">
                {entries.map((e, i) => (
                  <li
                    key={e.cat.id + e.item.name}
                    className="cat-item cat-in"
                    style={{ ["--i" as string]: i % 5 }}
                    tabIndex={0}
                    onClick={() => setOpen(e)}
                    onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), setOpen(e))}
                    aria-label={`${e.item.name}${e.item.brand ? `, ${e.item.brand}` : ""}`}
                  >
                    <Tile entry={e} />
                    <div className="mt-2 px-0.5">
                      <p className="cat-name text-[13px] font-medium leading-snug line-clamp-2">{e.item.name}</p>
                      <p className="text-[11px] text-[var(--ink)]/50 mt-0.5 truncate">
                        {e.item.brand ?? e.cat.title}
                        {e.item.kind && <span className="text-[var(--ink)]/40"> · {e.item.kind === "referral" ? "referral" : "affiliate"}</span>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="divide-y divide-[var(--ink)]/10 border-y border-[var(--ink)]/10">
                {entries.map((e) => (
                  <li key={e.cat.id + e.item.name}>
                    <button
                      onClick={() => setOpen(e)}
                      className="w-full flex items-center gap-3 sm:gap-4 py-2.5 text-left hover:bg-[var(--ink)]/[0.03] transition rounded-lg px-1"
                    >
                      <span className="w-14 sm:w-16 shrink-0">
                        <Tile entry={e} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="flex items-center gap-1.5">
                          <span className="text-sm font-medium truncate">{e.item.name}</span>
                          {e.item.staple && <Icon name="Heart" size={12} strokeWidth={2.4} className="text-[var(--rose)] shrink-0" />}
                        </span>
                        <span className="block text-xs text-[var(--ink)]/55 truncate">
                          {[e.item.brand, e.item.detail].filter(Boolean).join(" · ")}
                        </span>
                      </span>
                      <span className="hidden sm:block text-[11px] text-[var(--ink)]/45 w-36 truncate">{e.cat.title}</span>
                      <Icon name="ArrowUpRight" size={15} className="text-[var(--ink)]/40 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {open && <Detail entry={open} onClose={() => setOpen(null)} />}
    </>
  );
}
