import React, { useState } from 'react';
import { COMPANY } from '../constants';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'store', label: 'Hardware Store' },
    { id: 'services', label: 'IT Services & AMC' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const navigate = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            type="button"
            className="flex items-center space-x-3 cursor-pointer text-left"
            onClick={() => navigate('home')}
          >
            <img
              src="./logo.png"
              alt={COMPANY.shortName}
              className="h-11 w-auto rounded-lg shadow-sm"
            />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeSection === item.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-sm text-emerald-600"></i>
              Sales Desk
            </a>
            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label="Open shopping cart"
              className={`relative px-3.5 py-2 rounded-xl border transition-all flex items-center gap-2 text-sm font-semibold ${
                activeSection === 'cart'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              <i className="fa-solid fa-cart-shopping"></i>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu controls */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              type="button"
              onClick={() => navigate('cart')}
              aria-label="Open cart"
              className="relative p-2.5 rounded-xl bg-slate-100 text-slate-700"
            >
              <i className="fa-solid fa-cart-shopping text-lg"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle navigation menu"
              className="text-slate-700 hover:text-slate-950 p-2.5 rounded-xl bg-slate-100"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-2xl absolute w-full left-0">
          <div className="px-4 py-5 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${
                  activeSection === item.id ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-bold bg-emerald-600 text-white"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
              Chat on WhatsApp ({COMPANY.whatsappDisplay})
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
