'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolioData';
import styles from './ExperienceSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from('[data-exp-item]', {
        x: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section-block ${styles.section}`}
    >
      <div className={styles.container}>
        <div className="section-header">
          <span className="section-eyebrow">04 · MY JOURNEY</span>
          <h2 className="section-title">Internship &amp; Campus Roles</h2>
          <p className="section-subtitle">
            Hands-on AI training alongside campus leadership in entrepreneurship events and
            placement cell documentation.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.railTrack} aria-hidden="true">
            <div ref={railRef} className={styles.railProgress} />
          </div>

          {EXPERIENCES.map((exp, idx) => (
            <article key={exp.id} data-exp-item className={styles.item}>
              <div className={styles.nodeColumn} aria-hidden="true">
                <span
                  className={`${styles.orbitNode} ${
                    idx === 0 ? styles.primaryNode : ''
                  }`}
                >
                  <span className={styles.nodeCore} />
                </span>
              </div>

              <div
                className={`${styles.card} ${
                  idx === 0 ? styles.featuredCard : ''
                }`}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.metaGroup}>
                    <span className={styles.period}>{exp.period}</span>
                    <span className={styles.meta}>{exp.meta}</span>
                  </div>
                  {idx === 0 && (
                    <span className={styles.currentBadge}>
                      <span className={styles.pulseDot} aria-hidden="true" />
                      CURRENT AI INTERNSHIP
                    </span>
                  )}
                </div>

                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.org}>{exp.organization}</p>
                <p className={styles.desc}>{exp.description}</p>

                <div className={styles.cardFooter}>
                  <ul className={styles.skillList}>
                    {exp.skills.map((skill) => (
                      <li key={skill} className={styles.skillChip}>
                        {skill}
                      </li>
                    ))}
                  </ul>

                  {exp.link && (
                    <a
                      href={exp.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.repoLink}
                    >
                      <span>GitHub: {exp.link.label}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
