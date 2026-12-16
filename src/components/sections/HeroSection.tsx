'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';
import styles from './HeroSection.module.scss';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-reveal]',
        { y: 16, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );

      gsap.fromTo(
        '[data-hero-portrait]',
        { scale: 0.96, opacity: 0.01 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.75,
          delay: 0.1,
          ease: 'power3.out',
          clearProps: 'all',
        }
      );
    }, sectionRef);

    const onScroll = () => {
      if (!bgRef.current) return;
      const offset = Math.min(window.scrollY * 0.16, 120);
      bgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className={styles.hero}>
      {/* Purple Black Hole Atmospheric Backdrop */}
      <div ref={bgRef} className={styles.blackHoleBackdrop} aria-hidden="true">
        <Image
          src={PROFILE.purpleBlackHole}
          alt=""
          fill
          priority
          className={styles.blackHoleImage}
        />
        <div className={styles.blackHoleScrim} />
      </div>

      {/* Subtle Accretion Orbital Rings */}
      <div className={styles.orbitalField} aria-hidden="true">
        <span className={`${styles.ring} ${styles.ringOuter}`} />
        <span className={`${styles.ring} ${styles.ringInner}`} />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <div className={styles.eyebrow} data-hero-reveal>
              <span className={styles.signalDot} aria-hidden="true" />
              <span>{PROFILE.eyebrow}</span>
            </div>

            <h1 className={styles.name} data-hero-reveal>
              {PROFILE.name}
            </h1>

            <p className={styles.roleLine} data-hero-reveal>
              {PROFILE.roleLine}
            </p>

            <blockquote className={styles.tagline} data-hero-reveal>
              “{PROFILE.tagline}”
            </blockquote>

            <p className={styles.summary} data-hero-reveal>
              {PROFILE.heroSummary}
            </p>

            <div className={styles.ctaRow} data-hero-reveal>
              <a href="#projects" className={styles.primaryCta}>
                <Sparkles size={16} aria-hidden="true" />
                <span>Explore My Universe</span>
              </a>
              <a href="#contact" className={styles.secondaryCta}>
                <span>Let&apos;s Connect</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.portraitCol} data-hero-portrait>
            <div className={styles.portalFrame}>
              <div className={styles.portalHalo} aria-hidden="true" />
              <div className={styles.orbitalBadge} aria-hidden="true">
                <span className={styles.badgeDot} />
                <span>ACTIVE · AI INTERN @ TEN</span>
              </div>

              <div className={styles.photoCard}>
                <Image
                  src={PROFILE.heroPhoto}
                  alt="Portrait of Jyoti Jha"
                  className={styles.photo}
                  width={402}
                  height={424}
                  priority
                />
                <div className={styles.photoVignette} aria-hidden="true" />
              </div>

              <div className={styles.portalMeta}>
                <span>LOC // NAVI MUMBAI</span>
                <span>B.E. DATA SCIENCE · 2024–2028</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#coordinates"
        className={styles.scrollCue}
        aria-label="Scroll to My Coordinates"
      >
        <span className={styles.scrollLine} aria-hidden="true" />
        <span>SIGNAL DOWNLINK</span>
      </a>
    </section>
  );
}
