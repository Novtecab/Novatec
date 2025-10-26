
import React from 'react';
import { LogoIcon } from './icons';

const Footer: React.FC = () => {
  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Work' },
    { href: '#join-us', label: 'Careers' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-surface dark:bg-dark-surface border-t border-border dark:border-dark-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: About */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2 text-2xl font-black text-text-primary dark:text-dark-text-primary tracking-tighter" aria-label="Novatec Home">
              <LogoIcon className="h-8 w-8 text-primary" />
              <span>NOVATEC</span>
            </a>
            <p className="text-text-secondary dark:text-dark-text-secondary text-sm max-w-xs">
              Your dedicated partner in navigating the complexities of automotive technology.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-secondary dark:text-dark-text-secondary mb-4">Navigate</h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-text-primary dark:text-dark-text-primary hover:text-primary transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Contact & Socials */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-secondary dark:text-dark-text-secondary mb-4">Contact & Socials</h3>
            <div className="space-y-4">
                <div className="flex space-x-6">
                <a href="#" className="text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors duration-300">LinkedIn</a>
                <a href="#" className="text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors duration-300">GitHub</a>
                </div>
                <div className="text-sm text-text-secondary dark:text-dark-text-secondary space-y-2">
                    <p><a href="mailto:novtec.x.b@gmail.com" className="hover:text-primary transition-colors duration-300">novtec.x.b@gmail.com</a></p>
                    <p><a href="tel:+46731442276" className="hover:text-primary transition-colors duration-300">+46 731 44 22 76</a></p>
                    <p>Novatec AB, Technopolis Kista</p>
                </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border dark:border-dark-border text-center text-text-secondary dark:text-dark-text-secondary text-sm">
          <p>&copy; {new Date().getFullYear()} Novatec AB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;