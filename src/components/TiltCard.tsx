"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

// A list item that tilts toward a mouse pointer (touch just gets the press effect).
export default function TiltCard({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const ref = useRef<HTMLLIElement>(null);

  const move = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
    el.style.setProperty("--glare", "1");
    el.classList.add("is-tilting");
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glare", "0");
    el.classList.remove("is-tilting");
  };

  return (
    <li
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`tilt-card reveal ${className}`}
      style={{ ["--i" as string]: index % 3 }}
    >
      {children}
    </li>
  );
}
