'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COORDINATES } from '@/data/portfolioData';
import styles from './CoordinatesSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function CoordinatesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-coord-card]',
        { y: 18 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      const counters = sectionRef.current?.querySelectorAll<HTMLElement>('[data-counter]');
      counters?.forEach((el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: target,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counterObj.val.toFixed(decimals)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="coordinates"
      ref={sectionRef}
      className={`section-block ${styles.section}`}
    >
      <div className={styles.container}>
        <div className="section-header">
          <span className="section-eyebrow">02 · MY COORDINATES</span>
          <h2 className="section-title">Verified Academic &amp; Competition Signals</h2>
          <p className="section-subtitle">
            Academic standing, technical diploma performance, and hackathon milestones from my
            undergraduate journey in Navi Mumbai.
          </p>
        </div>

        <div className={styles.grid}>
          {COORDINATES.map((item, idx) => (
            <article
              key={item.id}
              data-coord-card
              className={`${styles.panel} ${styles[`accent-${item.accent}`]}`}
            >
              <div className={styles.panelTop}>
                <span className={styles.indexCode}>SIG-0{idx + 1}</span>
                <span className={styles.telemetryDot} aria-hidden="true" />
              </div>

              <div className={styles.valueRow}>
                {typeof item.numericValue === 'number' ? (
                  <span
                    className={styles.value}
                    data-counter
                    data-target={item.numericValue}
                    data-decimals={item.decimals ?? 0}
                    data-suffix={item.suffix ?? ''}
                  >
                    {item.displayValue}
                  </span>
                ) : (
                  <span className={styles.value}>{item.displayValue}</span>
                )}
              </div>

              <h3 className={styles.label}>{item.label}</h3>
              <p className={styles.detail}>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
