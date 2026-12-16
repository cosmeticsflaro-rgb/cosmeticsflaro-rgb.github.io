import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "../content/flaro";
import { BuyLink } from "./BuyLink";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark inline-flex items-start ${className}`}>
      FLARO<sup className="ml-0.5 mt-[0.1em] text-[0.4em] font-semibold leading-none">®</sup>
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu: lock page scroll, close on Escape, return focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // The menu is rendered as a sibling of <header>: the header's backdrop-filter
  // would otherwise become the containing block for the fixed-position panel.
  return (
    <>
    <header
      className={`sticky top-0 z-40 bg-bottle/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled || menuOpen ? "shadow-[0_1px_0_var(--color-hairline)]" : ""
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <a href="#home" className="text-[1.65rem] text-label lg:text-[1.9rem]" aria-label="FLARO home">
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-sm font-medium text-graphite transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-label after:transition-transform after:duration-300 hover:text-label hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Below 360px there is no room; the hero CTA and sticky bar cover purchase there. */}
          <BuyLink variant="compact" cta="header" className="max-[359px]:hidden">
            Shop now
          </BuyLink>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius-button)] text-label lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X aria-hidden="true" className="size-6" strokeWidth={1.75} /> : <Menu aria-hidden="true" className="size-6" strokeWidth={1.75} />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
    </header>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-[35] flex flex-col overflow-y-auto border-t border-hairline bg-bottle lg:hidden"
          >
            <ul className="shell flex-1 pt-4">
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-hairline">
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="display block py-4 text-3xl text-label"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="shell pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
              <BuyLink cta="mobile-menu" className="w-full">
                Shop FLARO
              </BuyLink>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
