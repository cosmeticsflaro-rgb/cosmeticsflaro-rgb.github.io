import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Plus } from "lucide-react";

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode };

/**
 * WAI-ARIA accordion. Panels stay in the DOM (for search engines and
 * Ctrl+F) and are `inert` while closed, so they're skipped by keyboard and
 * screen readers. Arrow Up/Down, Home and End move between headers.
 */
export function Accordion({
  items,
  headingLevel = 3,
  size = "md",
  defaultOpen = [],
}: {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
  size?: "md" | "lg";
  defaultOpen?: string[];
}) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpen));
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = `h${headingLevel}` as const;

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const target =
      e.key === "ArrowDown" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowUp" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (target === null) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className="border-t border-hairline">
      {items.map((item, i) => {
        const isOpen = open.has(item.id);
        const btnId = `${uid}-${item.id}-btn`;
        const panelId = `${uid}-${item.id}-panel`;
        return (
          <div key={item.id} className="border-b border-hairline">
            <Heading className="m-0">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex w-full items-start justify-between gap-6 text-left font-semibold text-label transition-colors hover:text-graphite ${
                  size === "lg" ? "py-5 text-base sm:text-lg" : "py-4 text-base"
                }`}
              >
                <span>{item.title}</span>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={`mt-0.5 size-5 shrink-0 transition-transform duration-300 ease-[var(--ease-rinse)] ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-rinse)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className={`measure text-graphite ${size === "lg" ? "pb-6 sm:text-lg" : "pb-5"}`}>
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
