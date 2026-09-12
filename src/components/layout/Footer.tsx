import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 mt-12 py-6 md:py-8 text-center text-xs text-white/50 space-y-2">
      <div className="max-w-7xl mx-auto px-4">
        <p>
          © {new Date().getFullYear()} K37 Frame Booth. Semua hak cipta karakter & stiker frame dimiliki oleh pembuat resminya masing-masing.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
