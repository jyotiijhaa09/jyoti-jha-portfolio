'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '@/data/portfolioData';
import styles from './CredentialsSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function CredentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-cred-col]', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className={`section-block ${styles.section}`}
    >
      <div className={styles.container}>
        <div className="section-header">
          <span className="section-eyebrow">07 · EDUCATION, CERTIFICATIONS &amp; ACHIEVEMENTS</span>
          <h2 className="section-title">Milestones &amp; Credentials</h2>
          <p className="section-subtitle">
            Academic foundation, Gen AI &amp; Agentic AI training, Forage virtual engineering
            simulations, and campus recognition.
          </p>
        </div>

        <div className={styles.columns}>
          {/* Education */}
          <div className={styles.column} data-cred-col>
            <div className={styles.colHeader}>
              <GraduationCap size={18} aria-hidden="true" />
              <h3>Education</h3>
            </div>
            <div className={styles.milestoneList}>
              {EDUCATION.map((edu) => (
                <article key={edu.id} className={styles.milestoneCard}>
                  <span className={styles.tag}>{edu.period}</span>
                  <h4>{edu.degree}</h4>
                  <p className={styles.org}>{edu.institution}</p>
                  <p className={styles.detail}>{edu.details}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications & Training */}
          <div className={styles.column} data-cred-col>
            <div className={styles.colHeader}>
              <BookOpen size={18} aria-hidden="true" />
              <h3>Certifications &amp; Simulations</h3>
            </div>
            <div className={styles.milestoneList}>
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.id} className={styles.milestoneCard}>
                  <span className={styles.tag}>{cert.tag}</span>
                  <h4>{cert.title}</h4>
                  <p className={styles.org}>{cert.issuer}</p>
                  <p className={styles.detail}>{cert.details}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className={styles.column} data-cred-col>
            <div className={`${styles.colHeader} ${styles.goldHeader}`}>
              <Award size={18} aria-hidden="true" />
              <h3>Achievements</h3>
            </div>
            <div className={styles.milestoneList}>
              {ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  className={`${styles.milestoneCard} ${styles.goldCard}`}
                >
                  <span className={`${styles.tag} ${styles.goldTag}`}>
                    {ach.date}
                  </span>
                  <h4>{ach.title}</h4>
                  <p className={styles.org}>{ach.context}</p>
                  {ach.highlight && <p className={styles.detail}>{ach.highlight}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
