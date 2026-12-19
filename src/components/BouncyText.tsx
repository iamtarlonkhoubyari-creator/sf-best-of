"use client";

import type { AnimationEvent, PointerEvent } from "react";

// Splits text into letters that boing when hovered or tapped.
export default function BouncyText({ text }: { text: string }) {
  const play = (e: PointerEvent<HTMLSpanElement>) => {
    const el = e.currentTarget;
    if (el.classList.contains("boing")) return;
    el.classList.add("boing");
  };
  const done = (e: AnimationEvent<HTMLSpanElement>) => e.currentTarget.classList.remove("boing");
  return (
    <span aria-label={text}>
      {Array.from(text).map((ch, i) =>
        ch === " " ? (
          <span key={i} aria-hidden> </span>
        ) : (
          <span
            key={i}
            aria-hidden
            className="bouncy-letter"
            onPointerEnter={play}
            onPointerDown={play}
            onAnimationEnd={done}
          >
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
