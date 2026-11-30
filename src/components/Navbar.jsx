import { useState, useEffect } from 'react';

export default function Navbar({ onOpenWaitlist }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-8 pt-4 sm:pt-6">
      <div
        className={`max-w-6xl mx-auto rounded-full px-6 py-3 transition-all duration-500 flex items-center justify-between ${
          scrolled
            ? 'bg-[#0d041a]/85 backdrop-blur-xl border border-light-purple/30 shadow-[0_10px_35px_rgba(40,6,68,0.5)]'
            : 'bg-[#07010f]/50 backdrop-blur-md border border-light-purple/15 hover:border-light-purple/30'
        }`}
      >
        {/* Brand */}
        <a className="flex items-center gap-3 group" aria-label="sceneh.ai home" href="#top">
          <div className="relative">
            <div className="absolute inset-0 bg-light-purple/40 blur-md rounded-full group-hover:bg-light-purple/60 transition-colors"></div>
            <img
              alt=""
              width="24"
              height="24"
              className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
              src="/brand/mark.webp"
            />
          </div>
          <span className="font-display tracking-wider text-xl uppercase text-cream group-hover:text-light-purple transition-colors">
            sceneh<span className="text-light-purple">.ai</span>
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] font-mono tracking-widest uppercase bg-dark-purple/80 text-light-purple border border-light-purple/30 rounded-full">
            Studio
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          <a
            href="#how-it-works"
            className="text-xs font-mono uppercase tracking-widest text-cream/70 hover:text-light-purple transition-colors relative py-1 group"
          >
            How it works
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-light-purple group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#features"
            className="text-xs font-mono uppercase tracking-widest text-cream/70 hover:text-light-purple transition-colors relative py-1 group"
          >
            Features
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-light-purple group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#verticals"
            className="text-xs font-mono uppercase tracking-widest text-cream/70 hover:text-light-purple transition-colors relative py-1 group"
          >
            Verticals
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-light-purple group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#showcase"
            className="text-xs font-mono uppercase tracking-widest text-cream/70 hover:text-light-purple transition-colors relative py-1 group"
          >
            Showcase
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-light-purple group-hover:w-full transition-all duration-300"></span>
          </a>
          <a
            href="#faq"
            className="text-xs font-mono uppercase tracking-widest text-cream/70 hover:text-light-purple transition-colors relative py-1 group"
          >
            FAQ
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-light-purple group-hover:w-full transition-all duration-300"></span>
          </a>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="btn-primary !py-2 !px-5 !text-xs !tracking-wider !uppercase font-mono"
            onClick={onOpenWaitlist}
          >
            <span>Join waitlist</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
            </svg>
          </button>

          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-full border border-light-purple/30 flex items-center justify-center text-cream hover:text-light-purple hover:border-light-purple transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 max-w-6xl mx-auto bg-[#0d041a]/95 backdrop-blur-2xl border border-light-purple/30 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200">
          <nav className="flex flex-col gap-3 font-mono text-sm uppercase tracking-widest" aria-label="Mobile">
            <a
              href="#how-it-works"
              className="py-2 text-cream hover:text-light-purple transition-colors border-b border-light-purple/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              01 // How it works
            </a>
            <a
              href="#features"
              className="py-2 text-cream hover:text-light-purple transition-colors border-b border-light-purple/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              02 // Features
            </a>
            <a
              href="#verticals"
              className="py-2 text-cream hover:text-light-purple transition-colors border-b border-light-purple/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              03 // Verticals
            </a>
            <a
              href="#showcase"
              className="py-2 text-cream hover:text-light-purple transition-colors border-b border-light-purple/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              04 // Showcase
            </a>
            <a
              href="#faq"
              className="py-2 text-cream hover:text-light-purple transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              05 // FAQ
            </a>
          </nav>

          <button
            type="button"
            className="btn-primary w-full mt-2"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenWaitlist();
            }}
          >
            <span>Join the waitlist</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
            </svg>
          </button>
        </div>
      )}
    </header>
  );
}
