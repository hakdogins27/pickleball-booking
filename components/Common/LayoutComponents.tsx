'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Layout.module.css';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <nav className={styles.navbar}>
        <div className={`${styles.navContent} container`}>
          <Link href="/" className={styles.logo}>
            SAM <span>YOUR SMART BUSINESS ASSISTANT</span>
          </Link>
          <div className={styles.navLinks}>
            <button onClick={() => scrollTo('demo')} className={styles.navBtn}>The Demo</button>
            <button onClick={() => scrollTo('features')} className={styles.navBtn}>Features</button>
            <button onClick={() => scrollTo('stack')} className={styles.navBtn}>The Stack</button>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-sam-chat'))} 
              className={styles.bookBtn}
            >
              TRY SAM
            </button>
          </div>
          {/* Hamburger — visible on mobile */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle navigation menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <button onClick={() => scrollTo('demo')}>The Demo</button>
          <button onClick={() => scrollTo('features')}>Features</button>
          <button onClick={() => scrollTo('stack')}>The Stack</button>
          <button
            className={styles.mobileBookBtn}
            onClick={() => {
              window.dispatchEvent(new CustomEvent('open-sam-chat'));
              setMenuOpen(false);
            }}
          >
            TRY SAM
          </button>
        </div>
      )}
    </>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div>
            <div className={styles.footerLogo}>SAM</div>
            <p className={styles.footerTagline}>
              SAM: Service Automation Manager. A high-performance AI agent built with Groq Llama-3.3-70b and n8n.
            </p>
          </div>

          <div className={styles.footerLinks}>
            <h4>Technical</h4>
            <ul>
              <li><button onClick={() => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })} className={styles.footerBtn}>The Stack</button></li>
              <li><button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className={styles.footerBtn}>Features</button></li>
              <li><a href="https://groq.com" target="_blank" rel="noreferrer">Groq Inference</a></li>
            </ul>
          </div>

          <div className={styles.footerLinks}>
            <h4>Portfolio</h4>
            <ul>
              <li><a href="#">View Resume</a></li>
              <li><a href="#">GitHub Repo</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>

          <div className={styles.footerLinks}>
            <h4>Architect</h4>
            <ul>
              <li style={{ color: 'var(--text-dim)', fontSize: '15px' }}>SAM Integration Team</li>
              <li><a href="mailto:hello@sam-agent.com">hello@sam-agent.com</a></li>
            </ul>
          </div>
        </div>

        <div className={`${styles.bottomBar}`}>
          <p>&copy; {new Date().getFullYear()} SAM Showcase. All rights reserved.</p>
          <p className={styles.bottomGreen}>Powered by Groq Llama-3.3-70b.</p>
        </div>
      </div>
    </footer>
  );
};
