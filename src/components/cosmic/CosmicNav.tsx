'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolioData';
import styles from './CosmicNav.module.scss';

export default function CosmicNav() {
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionEls = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <a href="#hero" className={styles.brand} aria-label="Jyoti Jha Home">
            <span className={styles.brandOrb} aria-hidden="true" />
            <span className={styles.brandText}>{PROFILE.name}</span>
            <span className={styles.brandCode}>COSMIC SIGNAL</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.navLink} ${
                  activeId === item.id ? styles.active : ''
                }`}
              >
                <span className={styles.navNum}>{item.code}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileNavList} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.mobileNavLink} ${
                activeId === item.id ? styles.active : ''
              }`}
              onClick={handleNavClick}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className={styles.navNum}>{item.code}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Desktop Right-side Orbital Section Indicator */}
      <aside className={styles.orbitalRail} aria-label="Section progress indicator">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`${styles.railDot} ${
              activeId === item.id ? styles.railActive : ''
            }`}
            aria-label={`Jump to ${item.label}`}
            title={`${item.code} · ${item.label}`}
          >
            <span className={styles.railLabel}>{item.label}</span>
            <span className={styles.railNode} />
          </a>
        ))}
      </aside>
    </>
  );
}
