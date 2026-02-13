import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/Button';
import { Logo } from './ui/Logo';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Услуги', href: '#services' },
    { name: 'Обучение', href: '#school' },
    { name: 'Команда', href: '#specialists' }, /* Updated link to point to Specialists block */
    { name: 'Контакты', href: '#contacts' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center group shrink-0">
            {/* Logo in Header */}
            <Logo variant={isScrolled ? 'color' : 'light'} layout="horizontal" showSlogan={false} />
          </a>

          {/* Desktop Nav - Hidden on medium screens to prevent crowding, visible on large */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium uppercase tracking-wider hover:text-primary-500 transition-colors ${isScrolled ? 'text-gray-800' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <a href="tel:+79136395271" className={`flex items-center gap-2 font-medium whitespace-nowrap ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
              <Phone size={18} className="text-primary-500 shrink-0" />
              <span>+7‒913‒639‒52‒71</span>
            </a>
            <Button variant={isScrolled ? 'primary' : 'white'} onClick={() => window.location.href = '#contacts'}>
              Записаться
            </Button>
          </div>

          {/* Mobile Menu Button - Visible on MD and below */}
          <button 
            className="lg:hidden p-2 text-primary-600 bg-white/90 rounded-md shadow-sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden animate-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-gray-800 hover:text-primary-600"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="h-px bg-gray-100 my-2"></div>
            <a href="tel:+79136395271" className="flex items-center gap-2 text-lg font-medium text-gray-800">
              <Phone size={20} className="text-primary-600" />
              +7‒913‒639‒52‒71
            </a>
            <Button className="w-full mt-4" onClick={() => {
              setIsMobileMenuOpen(false);
              window.location.href = '#contacts';
            }}>
              Записаться
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};