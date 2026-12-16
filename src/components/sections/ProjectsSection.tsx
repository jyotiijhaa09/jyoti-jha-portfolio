'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import {
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '@/data/portfolioData';
import ProjectModal from './ProjectModal';
import styles from './ProjectsSection.module.scss';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-proj-banner]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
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

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section-block ${styles.section}`}
    >
      <div className={styles.container}>
        {/* Golden Black Hole Transition Banner */}
        <div className={styles.horizonBanner} data-proj-banner>
          <Image
            src={PROFILE.goldenBlackHole}
            alt=""
            fill
            priority
            aria-hidden="true"
            className={styles.horizonImage}
          />
          <div className={styles.horizonOverlay} aria-hidden="true" />

          <div className={styles.horizonContent}>
            <span className="section-eyebrow">05 · MY UNIVERSE OF WORK</span>
            <h2 className="section-title">Things I&apos;ve Built</h2>
            <p className="section-subtitle">
              Full-stack AI apps, Power BI sales analytics, blockchain biometric pipelines,
              and course projects. Click any card to inspect the architecture and problem
              statement.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter projects">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`${styles.filterBtn} ${
                selectedCategory === category ? styles.filterActive : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`${styles.card} ${styles[`tone-${project.accentTone}`]} ${
                idx === 0 && selectedCategory === 'All' ? styles.featured : ''
              }`}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect details for ${project.title}`}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardMeta}>
                  <span className={styles.yearTag}>{project.yearOrTag}</span>
                  <span className={styles.contextTag}>{project.context}</span>
                </div>
                <span className={styles.expandHint} aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </div>

              {project.badge && (
                <div className={styles.badgeWrap}>
                  <span className={styles.awardBadge}>{project.badge}</span>
                </div>
              )}

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDesc}>{project.shortDescription}</p>

              <div className={styles.problemReveal}>
                <span className={styles.problemLabel}>PROBLEM &amp; CONTRIBUTION</span>
                <p>{project.contribution}</p>
              </div>

              <ul className={styles.techList}>
                {project.technologies.map((tech) => (
                  <li key={tech} className={styles.techPill}>
                    {tech}
                  </li>
                ))}
              </ul>

              <div
                className={styles.cardActions}
                onClick={(e) => e.stopPropagation()}
              >
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.demoLink}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.codeLink}
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>Code</span>
                  </a>
                )}
                <button
                  type="button"
                  className={styles.detailsBtn}
                  onClick={() => setActiveProject(project)}
                >
                  <span>Case Brief</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
