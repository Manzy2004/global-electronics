import React, { useEffect, useState } from 'react';
import Logo from './Logo';
import { Menu, Moon, ShoppingBag, Sun, X } from './Icons';

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

interface HeaderProps {
  activeTab: string;
  onNavigate: (tab: TabType) => void;
  cartCount: number;
  onShowCart: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const navItems: Array<{ id: TabType; label: string; hrefSection?: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Air Conditioners' },
  { id: 'services', label: 'Services' }
];

const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  cartCount,
  onShowCart,
  isDarkMode,
  toggleDarkMode
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (tab: TabType) => {
    onNavigate(tab);
    setMobileOpen(false);
  };

  return (
    <header className="site-header fixed left-0 right-0 top-0 z-[70]">
      <div className="shell flex h-[72px] items-center justify-between gap-4 sm:h-[76px]">
        <div className="flex min-w-0 items-center gap-6">
          <Logo onClick={() => go('home')} />
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                data-cursor="link"
                className={`nav-link ${activeTab === item.id ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                go('home');
                setTimeout(() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              data-cursor="link"
              className="nav-link"
            >
              About / Contact
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="btn btn-ghost btn-icon"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onShowCart}
            className="btn btn-ghost btn-icon relative"
            aria-label="Open quote list"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[8px] font-bold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => go('services')}
            data-cursor="book"
            data-cursor-label="Book"
            className="btn btn-primary btn-sm hidden md:inline-flex"
          >
            Request a Service
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="btn btn-outline btn-icon lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Open navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden">
          <button
            type="button"
            className="fixed inset-0 top-[72px] bg-[rgba(6,6,8,0.6)]"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="shell fixed left-0 right-0 top-[72px] pb-6">
            <div className="bento mt-1 space-y-1.5 p-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`mobile-nav-link ${activeTab === item.id ? 'mobile-nav-link-active' : ''}`}
                >
                  <span>{item.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  go('home');
                  setMobileOpen(false);
                  setTimeout(() => {
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }}
                className="mobile-nav-link"
              >
                <span>About / Contact</span>
              </button>
              <button type="button" onClick={() => go('services')} className="btn btn-primary mt-1 w-full">
                Request a Service
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
