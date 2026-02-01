"use client";

import { useMemo } from "react";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface HighlightTextProps {
  text: string;
  query: string;
  className?: string;
  as?: "span" | "p" | "div";
}

/**
 * Renders text with matched query wrapped in <mark>.
 * Case-insensitive; safe for user-provided query (no HTML injection).
 */
export default function HighlightText({
  text,
  query,
  className,
  as: Tag = "span",
}: HighlightTextProps) {
  const parts = useMemo(() => {
    const q = query.trim();
    if (!q) return [text];

    const regex = new RegExp(`(${escapeRegex(q)})`, "gi");
    return text.split(regex);
  }, [text, query]);

  if (!query.trim()) {
    return <Tag className={className}>{text}</Tag>;
  }

  const qLower = query.trim().toLowerCase();
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        part.toLowerCase() === qLower ? (
          <mark key={i} className="bg-neutral-200 font-medium rounded px-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </Tag>
  );
}
