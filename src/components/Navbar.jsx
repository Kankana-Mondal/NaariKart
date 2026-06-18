import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { Search, Heart, ShoppingCart, Menu, X, Sun, Moon } from 'lucide-react';
import useTheme from '../hooks/useTheme';
import logo from '../assets/logo.png';

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
    >
      {isDark ? <Sun className="h-5 w-5 text-brown/80" /> : <Moon className="h-5 w-5 text-brown/80" />}
    </button>
  );
}


const NAV_ITEMS = [

  { label: 'Home', href: '#home' },
  { label: 'Categories', href: '#categories' },
  { label: 'Meet The Makers', href: '#makers' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', href: '#contact' },
];

function useScrollShadow(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

export default function Navbar() {
  const scrolled = useScrollShadow(10);
  const [mobileOpen, setMobileOpen] = useState(false);



  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-[0_10px_30px_rgba(43,30,27,0.12)] bg-cream/90 backdrop-blur' : 'bg-transparent'
        }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 sm:h-18 items-center justify-between">
          {/* Left: Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl py-2"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-14 w-14 rounded-2xl bg-[linear-gradient(135deg,#B85A36,#2B1E1B)] p-[1px]">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-[#F8F3F0] shadow-sm ring-1 ring-[#D9C2B5]">
                <img
                  src={logo}
                  alt="NaariKart logo"
                  className="h-[90%] w-[90%] object-contain"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="leading-tight">
              <div className="text-sm sm:text-base font-extrabold text-black">NaariKart</div>
              <div className="text-[11px] text-black/60 font-semibold">Women-led marketplace</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) =>
              item.to ? (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm font-semibold text-brown/70 hover:text-brown transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-brown/70 hover:text-brown transition-colors"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
          
          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-brown/80" />
            </button>

            {/* Theme toggle (between Search and Wishlist) */}
            <ThemeToggleButton />

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5 text-brown/80" />
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5 text-brown/80" />
            </button>

            <Link
              to="/auth"
              className="ml-2 inline-flex items-center justify-center rounded-xl border border-terracotta/30 bg-cream px-4 h-10 font-bold text-terracotta hover:bg-white transition-colors"
            >
              Login / Register
            </Link>

          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-brown/80" />
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-10 w-10"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5 text-brown/80" /> : <Menu className="h-5 w-5 text-brown/80" />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {mobileOpen ? (
          <div className="md:hidden pb-4">
            <div className="rounded-2xl border border-brown/10 bg-cream/95 backdrop-blur p-4 shadow-[0_20px_60px_rgba(43,30,27,0.10)]">
              <div className="grid gap-3">
                {NAV_ITEMS.map((item) =>
                  item.to ? (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="text-base font-bold text-brown/80 hover:text-brown transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-base font-bold text-brown/80 hover:text-brown transition-colors"
                    >
                      {item.label}
                    </a>
                  )
                )}
              </div>

              <div className="mt-4 flex gap-3">
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center rounded-xl bg-terracotta text-white font-bold h-11 hover:opacity-95 transition"
                >
                  Login / Register
                </Link>

                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-11 w-11"
                  aria-label="Wishlist"
                >
                  <Heart className="h-5 w-5 text-brown/80" />
                </button>

                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-xl border border-brown/10 bg-white/70 hover:bg-white transition-colors h-11 w-11"
                  aria-label="Cart"
                >
                  <ShoppingCart className="h-5 w-5 text-brown/80" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}


