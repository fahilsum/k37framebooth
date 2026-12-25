import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Camera, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenGuide?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenGuide }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Studio' },
    { path: '/about', label: 'Tentang' },
    { path: '/privacy-policy', label: 'Privasi' },
    { path: '/faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-studio-canvas/90 backdrop-blur-md border-b border-studio-border">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-14 md:h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter rounded-lg"
          >
            <img
              src="/favicon.png"
              alt="Logo K37 Frame Booth"
              referrerPolicy="no-referrer"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg transition-transform duration-150 group-hover:scale-105"
            />
            <span className="font-display text-base sm:text-lg md:text-xl font-bold tracking-tight text-studio-ink">
              K37 Frame Booth
            </span>
          </Link>

          {/* Zone 2: Clean Single-line Text Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter rounded ${
                    isActive
                      ? 'text-studio-ink font-semibold'
                      : 'text-studio-subtle hover:text-studio-ink'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-shutter rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenGuide ? (
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] rounded-xl border border-studio-border bg-studio-surface hover:bg-studio-muted text-studio-ink text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter"
              >
                <BookOpen className="w-4 h-4 text-shutter" />
                <span>Panduan</span>
              </button>
            ) : (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] rounded-xl bg-shutter hover:bg-shutter-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 shadow-shutter transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter focus-visible:ring-offset-2"
              >
                <Camera className="w-4 h-4" />
                <span>Buka Studio</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-studio-border bg-studio-surface text-studio-ink hover:bg-studio-muted transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shutter"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden pb-4 pt-2 border-t border-studio-border flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm flex items-center justify-between transition-colors duration-150 ${
                    isActive
                      ? 'bg-shutter-soft text-shutter-hover font-semibold'
                      : 'text-studio-subtle hover:text-studio-ink hover:bg-studio-muted font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="font-mono text-xs text-shutter">Aktif</span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
