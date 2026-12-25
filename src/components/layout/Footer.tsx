import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-studio-border mt-16 bg-studio-surface/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-studio-subtle">
        <p className="text-center sm:text-left leading-relaxed">
          © {new Date().getFullYear()} K37 Frame Booth. Semua hak cipta karakter dan stiker frame dimiliki oleh pembuat resminya masing-masing.
        </p>

        <div className="flex items-center gap-5 shrink-0">
          <Link
            to="/"
            className="hover:text-studio-ink transition-colors whitespace-nowrap"
          >
            Studio
          </Link>
          <Link
            to="/about"
            className="hover:text-studio-ink transition-colors whitespace-nowrap"
          >
            Tentang
          </Link>
          <Link
            to="/privacy-policy"
            className="hover:text-studio-ink transition-colors whitespace-nowrap"
          >
            Privasi
          </Link>
          <Link
            to="/faq"
            className="hover:text-studio-ink transition-colors whitespace-nowrap"
          >
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
