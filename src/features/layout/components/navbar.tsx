import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import logo from "@/assets/meta/logo-nav.webp";
import { navigationLinks } from "../utils/navigation";
import LanguageSwitcher from "./language-switcher";

export default function Navbar() {
  const { t } = useTranslation();
  const { scrollY } = useScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [compact, setCompact] = useState(() => window.scrollY > 48);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (position) => {
    if (position > 48) setCompact(true);
    if (position < 16) setCompact(false);
  });

  return (
    <header
      className="sticky top-0 z-50 h-20 font-sans text-[#f3eee6]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div
        className={`relative bg-[#181916]/95 backdrop-blur-md transition-[height] duration-300 motion-reduce:transition-none ${
          compact && !menuOpen ? "h-18" : "h-22"
        }`}
      >
        <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/#top"
            onClick={() => setMenuOpen(false)}
            className="flex w-fit items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#caaa82]"
          >
            <img
              src={logo}
              alt="Zoubi Group Holding"
              className={`w-auto shrink-0 object-contain transition-[height] duration-300 motion-reduce:transition-none ${
                compact && !menuOpen ? "h-14" : "h-18"
              }`}
            />
          </Link>
          <nav
            id="primary-navigation"
            aria-label={t("nav.menu")}
            className={`absolute inset-x-0 top-full flex-col border-b border-[#caaa82]/20 bg-[#181916] px-4 py-3 sm:px-8 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 ${
              menuOpen ? "flex" : "hidden"
            }`}
          >
            {navigationLinks.map(({ href, labelKey }) => (
              <Link
                key={href}
                to={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-sm px-2 py-3 text-sm font-medium whitespace-nowrap text-[#e1d8cc] transition-colors hover:text-[#e4bb90] focus-visible:outline-2 focus-visible:outline-[#caaa82] lg:px-0"
              >
                {t(labelKey)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 justify-self-end">
            <LanguageSwitcher />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={t("nav.menu")}
              aria-controls="primary-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-10 shrink-0 place-items-center rounded-md border border-[#caaa82]/25 text-xl leading-none hover:bg-white/5 lg:hidden"
            >
              <span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
