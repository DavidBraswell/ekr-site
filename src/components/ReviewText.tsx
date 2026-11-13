"use client";

import { useState } from "react";

export default function ReviewText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const isLong = text.length > 280;

  return (
    <div>
      <p className={!open && isLong ? "line-clamp-6" : ""}>“{text}”</p>
      {isLong && (
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-2 text-sm font-semibold text-navy underline underline-offset-4"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}