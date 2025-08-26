import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Our Creations' },
    { path: '/about', label: 'About Us' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#e8c9c7]/20 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center">
              <span className="text-white font-heading font-bold text-lg">OK</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-[#a47148]">
                OHO KRAFTS
              </h1>
              <p className="text-xs text-[#a47148]/70 font-body">by Areeza</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-body font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'text-[#a47148] border-b-2 border-[#e8c9c7] pb-1'
                    : 'text-gray-700 hover:text-[#a47148]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.instagram.com/ohoo.__.krafts/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white px-6 py-2 rounded-full font-body font-medium hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
            >
              <Heart size={16} />
              <span>Order Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#a47148]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e8c9c7]/20">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-body font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? 'text-[#a47148] font-semibold'
                      : 'text-gray-700 hover:text-[#a47148]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://www.instagram.com/ohoo.__.krafts/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white px-6 py-2 rounded-full font-body font-medium text-center inline-flex items-center justify-center space-x-2 mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart size={16} />
                <span>Order Now</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;