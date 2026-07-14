'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onScrollToCatalog: () => void;
}

export default function Navbar({ cartCount, onCartClick, onScrollToCatalog }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'light';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <nav className={`glass-nav ${isScrolled ? 'nav-scrolled' : ''}`} style={{
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
      justifyContent: 'space-between',
    }}>
      <style jsx>{`
        .logo {
          font-family: var(--font-brand);
          font-weight: 700;
          font-size: 1.6rem;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .logo:hover {
          color: var(--accent);
        }
        .nav-links {
          display: flex;
          gap: 2.5rem;
          list-style: none;
          align-items: center;
        }
        .nav-link {
          font-family: var(--font-brand);
          font-weight: 500;
          text-decoration: none;
          color: var(--text-secondary);
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          position: relative;
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }
        .icon-btn:hover {
          background: var(--border);
        }
        .badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--accent);
          color: white;
          font-size: 0.7rem;
          font-weight: bold;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="logo" onClick={onScrollToCatalog}>
        AURAWOOD
      </div>

      <ul className="nav-links">
        <li><a className="nav-link" onClick={onScrollToCatalog}>Catalog</a></li>
        <li><a className="nav-link" onClick={onScrollToCatalog}>Collections</a></li>
        <li><a className="nav-link" href="#about">About</a></li>
      </ul>

      <div className="nav-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button className="icon-btn" onClick={onCartClick} aria-label="Open Cart">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="badge"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </nav>
  );
}
