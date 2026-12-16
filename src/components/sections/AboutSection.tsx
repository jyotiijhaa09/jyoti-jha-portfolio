'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, Cpu, Quote } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '@/data/portfolioData';
import styles from './AboutSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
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
    <section id="about" ref={sectionRef} className={`section-block ${styles.section}`}>
      <div className={styles.container}>
        <div className="section-header" data-about-reveal>
          <span className="section-eyebrow">03 · BEYOND THE STARS</span>
          <h2 className="section-title">Where I&apos;m Coming From and Where I&apos;m Headed</h2>
        </div>

        <div className={styles.grid}>
          {/* Editorial Story + Portrait */}
          <div className={styles.storyColumn} data-about-reveal>
            <div className={styles.portraitPanel}>
              <div className={styles.portraitWrap}>
                <Image
                  src={PROFILE.aboutPhoto}
                  alt="Jyoti Jha portrait"
                  width={192}
                  height={224}
                  className={styles.aboutPhoto}
                />
              </div>
              <div className={styles.portraitCaption}>
                <span className={styles.captionCode}>MY STORY</span>
                <p>
                  B.E. Computer Science &amp; Engineering (Data Science) · MGMCET, Navi Mumbai
                </p>
              </div>
            </div>

            <div className={styles.storyText}>
              {ABOUT_CONTENT.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Direction & Motivation */}
          <div className={styles.directionColumn}>
            <div className={styles.goalsGrid} data-about-reveal>
              {ABOUT_CONTENT.aspirations.map((goal, idx) => (
                <article key={goal.title} className={styles.goalCard}>
                  <div className={styles.goalIcon}>
                    {idx === 0 ? (
                      <BarChart3 size={20} aria-hidden="true" />
                    ) : (
                      <Cpu size={20} aria-hidden="true" />
                    )}
                  </div>
                  <span className={styles.goalTag}>
                    {idx === 0 ? 'PRIMARY DIRECTION' : 'ACTIVE EXPLORATION'}
                  </span>
                  <h3 className={styles.goalTitle}>{goal.title}</h3>
                  <p className={styles.goalDesc}>{goal.description}</p>
                </article>
              ))}
            </div>

            <aside className={styles.drivesCard} data-about-reveal>
              <div className={styles.drivesHeader}>
                <Quote size={18} aria-hidden="true" />
                <span>WHAT DRIVES ME · IN SHORT</span>
              </div>
              <p className={styles.drivesText}>{ABOUT_CONTENT.drivesMe}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
