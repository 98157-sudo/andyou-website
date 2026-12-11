"use client";
import { useState } from "react";

/** 긴 글을 몇 줄만 보여주고 '더보기'로 펼친다 */
export default function Expandable({ text, lines = 4 }: { text: string; lines?: number }) {
  const [open, setOpen] = useState(false);
  const long = text.length > lines * 40 || text.split("\n").length > lines;
  return (
    <div className="mt-2">
      <p
        className="text-sm leading-relaxed whitespace-pre-line text-neutral-800"
        style={open ? undefined : { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }}
      >
        {text}
      </p>
      {long && (
        <button type="button" className="mt-1 text-[13px] text-[var(--sub)] underline" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "접기" : "더보기"}
        </button>
      )}
    </div>
  );
}
