import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { cls } from "@/lib/utils";

interface NavbarCustomProps {
  logo: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose?: () => void) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onClose?.();
};

export default function NavbarCustom({ logo, navItems, ctaButton }: NavbarCustomProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-section="navbar"
        className={cls(
          "fixed z-[1000] top-0 left-0 w-full transition-all duration-500 ease-out flex justify-center px-4 sm:px-8",
          isScrolled ? "pt-3 pb-3" : "pt-5 pb-5"
        )}
      >
        <div
          className={cls(
            "w-content-width mx-auto flex items-center justify-between px-6 py-2.5 rounded-full transition-all duration-500",
            "bg-neutral-950/70 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]",
            isScrolled ? "shadow-cyan-500/5 border-white/15" : "border-white/10"
          )}
        >
          {/* Logo */}
          <a
            href="/"
            className="group relative flex items-center gap-2 font-bold tracking-wider text-xl text-foreground"
          >
            <span className="bg-gradient-to-r from-foreground via-neutral-200 to-cyan-400 bg-clip-text text-transparent group-hover:to-cyan-300 transition-all">
              {logo}
            </span>
            <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
          </a>

          {/* Desktop Nav Items */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/5 rounded-full px-3 py-1 relative"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {navItems.map((item, idx) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="relative px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors z-10"
              >
                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="navHover"
                    className="absolute inset-0 bg-white/10 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {item.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="flex items-center gap-3">
            <a
              href={ctaButton.href}
              onClick={(e) => handleNavClick(e, ctaButton.href)}
              className="relative group inline-flex items-center justify-center px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full overflow-hidden transition-all duration-300 bg-cyan-400 text-neutral-950 hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">{ctaButton.text}</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden relative flex items-center justify-center size-9 rounded-full bg-white/5 border border-white/10 text-foreground hover:bg-white/10 transition-colors"
            >
              <Plus
                className={cls(
                  "size-4 transition-transform duration-300",
                  menuOpen ? "rotate-45 text-cyan-400" : "rotate-0 text-foreground"
                )}
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden fixed z-[999] top-20 inset-x-4 p-6 rounded-3xl bg-neutral-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, () => setMenuOpen(false))}
                  className="px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide text-neutral-200 hover:text-cyan-400 hover:bg-white/5 transition-all"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10">
              <a
                href={ctaButton.href}
                onClick={(e) => handleNavClick(e, ctaButton.href, () => setMenuOpen(false))}
                className="w-full py-3 flex items-center justify-center text-xs font-bold uppercase tracking-wider rounded-2xl bg-cyan-400 text-neutral-950 hover:bg-cyan-300 transition-all text-center"
              >
                {ctaButton.text}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
