
import React, { useState, useEffect } from 'react';
import { useTheme, useCart } from '../App';
import { SunIcon, MoonIcon, Cog6ToothIcon, RectangleStackIcon, BriefcaseIcon, LogoIcon, UserGroupIcon, InformationCircleIcon, ShoppingCartIcon } from './icons';

interface HeaderProps {
    setView: (view: 'main' | 'checkout' | 'confirmation') => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { cartItems } = useCart();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: 'Services', icon: <Cog6ToothIcon className="w-5 h-5" /> },
    { href: '#projects', label: 'Work', icon: <RectangleStackIcon className="w-5 h-5" /> },
    { href: '#join-us', label: 'Careers', icon: <BriefcaseIcon className="w-5 h-5" /> },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-surface/80 dark:bg-dark-surface/80 backdrop-blur-lg border-b border-border dark:border-dark-border' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); setView('main');}} className="flex items-center gap-2 text-2xl font-black text-text-primary dark:text-dark-text-primary tracking-tighter" aria-label="Novatec Home">
            <LogoIcon className="h-8 w-8 text-primary" />
            <span className="hidden sm:inline">NOVATEC</span>
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="flex items-center gap-2 text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary transition-colors duration-300">
                {link.icon}
                <span>{link.label}</span>
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact" className="bg-primary text-background font-semibold px-5 py-2 rounded-md hover:bg-primary-hover transition-colors duration-300">
              Contact Us
            </a>
            <button
              onClick={() => setView('checkout')}
              aria-label="View shopping cart"
              className="relative p-2 rounded-full text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary hover:bg-surface dark:hover:bg-dark-surface transition-colors duration-300"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary hover:bg-surface dark:hover:bg-dark-surface transition-colors duration-300"
            >
              {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
            </button>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button can be added here */}
            <button className="text-text-primary dark:text-dark-text-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
