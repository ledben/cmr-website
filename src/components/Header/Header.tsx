'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { BUSINESS } from '@/data/business';
import styles from './Header.module.css';

const Header = () => {
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 100; // threshold for full opacity
      const opacity = Math.min(scrollY / threshold, 1);
      setScrollOpacity(opacity);
    };

    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#apropos', label: 'À propos' },
    { href: '#depot', label: 'Déposer' },
    { href: '#compositions', label: 'Compositions' },
    { href: '#temoignages', label: 'Témoignages' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`${styles.header} ${scrollOpacity > 0.1 ? styles.scrolled : ''}`}
      style={{
        backgroundColor: `rgba(255, 255, 255, ${scrollOpacity})`,
        boxShadow: scrollOpacity > 0.5 ? 'var(--shadow-sm)' : 'none'
      }}
    >
      <div
        className={styles.topBar}
        style={{
          backgroundColor: `rgba(30, 41, 59, ${Math.max(0.9 - scrollOpacity, 0)})`, // Fade out but stay visible-ish until enough scroll
          color: scrollOpacity > 0.8 ? 'var(--gray-700)' : 'var(--white)' // Switch text color when background is white
        }}
      >
        <div className="container">
          <div className={styles.topBarContent}>
            <a href={`tel:${BUSINESS.telephone}`} className={styles.contactLink} style={{ color: 'inherit' }}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{BUSINESS.telephoneDisplay}</span>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className={styles.contactLink} style={{ color: 'inherit' }}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>{BUSINESS.email}</span>
            </a>
            <div className={styles.socialLinks}>
              <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: 'inherit' }}>
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: 'inherit' }}>
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="Navigation principale" className={styles.nav} style={{ backgroundColor: 'transparent', boxShadow: 'none' }}>
        <div className="container">
          <div className={styles.navContent}>
            <a
              href="#accueil"
              className={styles.logo}
              style={{
                opacity: scrollOpacity,
                visibility: scrollOpacity === 0 ? 'hidden' : 'visible',
                transform: `translateX(${(1 - scrollOpacity) * -20}px)` // Slide in from left
              }}
            >
              <Image
                src="/logo.png"
                alt="Dress'in - Comptoir de la Mode Responsable"
                width={150}
                height={50}
                priority
              />
            </a>

            <ul className={`${styles.navLinks} ${isMobileMenuOpen ? styles.active : ''}`}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={closeMobileMenu}>{link.label}</a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.active : ''}`}
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
