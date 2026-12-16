'use client';

import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '@/data/portfolioData';
import styles from './ProjectModal.module.scss';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="Close project details"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className={styles.metaRow}>
          <span className={styles.year}>{project.yearOrTag}</span>
          <span className={styles.divider}>·</span>
          <span className={styles.context}>{project.context}</span>
          {project.badge && <span className={styles.badge}>{project.badge}</span>}
        </div>

        <h3 id="project-modal-title" className={styles.title}>
          {project.title}
        </h3>

        <p className={styles.summary}>{project.shortDescription}</p>

        <div className={styles.detailGrid}>
          <div className={styles.detailBlock}>
            <span className={styles.blockLabel}>PROBLEM ADDRESSED</span>
            <p>{project.problemSolved}</p>
          </div>
          <div className={styles.detailBlock}>
            <span className={styles.blockLabel}>CONTRIBUTION &amp; ARCHITECTURE</span>
            <p>{project.contribution}</p>
          </div>
        </div>

        <div className={styles.techSection}>
          <span className={styles.blockLabel}>TECHNOLOGIES USED</span>
          <ul className={styles.techList}>
            {project.technologies.map((tech) => (
              <li key={tech} className={styles.techTag}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.actions}>
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              <span>Open Live Demo</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              <Github size={16} aria-hidden="true" />
              <span>View Source Code</span>
            </a>
          )}
          {!project.liveDemoUrl && !project.githubUrl && (
            <span className={styles.noLinkNote}>
              Local / offline portfolio build — no public deployment link documented.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
