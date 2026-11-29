/**
 * Renders Egyptian Arabic prose containing backtick-delimited English technical
 * terms (e.g. `Process`, `Context Switch`, `read()`) with proper dir="ltr"
 * and unicode-bidi isolation so mixed Arabic/English typography reads cleanly.
 */
export function RichText({ text, className = "" }) {
  if (!text || typeof text !== "string") return null;

  const parts = text.split(/(`[^`]+`)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          const term = part.slice(1, -1);
          return (
            <span key={index} dir="ltr" lang="en" className="ltr-term">
              {term}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
