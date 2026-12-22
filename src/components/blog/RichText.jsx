import React from 'react';

/** Turns **bold** and [text](/address) inside a plain string into elements. Used by the blog articles. */
export default function RichText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} className="font-medium text-brand underline decoration-brand/35 underline-offset-4 hover:decoration-brand">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}
