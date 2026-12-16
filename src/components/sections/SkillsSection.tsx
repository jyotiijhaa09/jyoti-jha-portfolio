'use client';

import { useState } from 'react';
import { SKILL_CLUSTERS, SkillCluster } from '@/data/portfolioData';
import styles from './SkillsSection.module.scss';

const CONSTELLATION_POSITIONS: Record<
  SkillCluster['id'],
  { x: number; y: number; labelYOffset: number }
> = {
  languages: { x: 175, y: 78, labelYOffset: -24 },
  analytics: { x: 585, y: 78, labelYOffset: -24 },
  development: { x: 175, y: 232, labelYOffset: 34 },
  concepts: { x: 585, y: 232, labelYOffset: 34 },
};

export default function SkillsSection() {
  const [activeCluster, setActiveCluster] = useState<SkillCluster['id']>('analytics');

  const selected =
    SKILL_CLUSTERS.find((c) => c.id === activeCluster) ?? SKILL_CLUSTERS[0];

  return (
    <section id="skills" className={`section-block ${styles.section}`}>
      <div className={styles.container}>
        <div className="section-header">
          <span className="section-eyebrow">06 · MY TOOLKIT</span>
          <h2 className="section-title">Tools &amp; Constellation Network</h2>
          <p className="section-subtitle">
            Languages, analytics tooling, full-stack frameworks, and AI/security concepts
            connected across my coursework and projects.
          </p>
        </div>

        {/* Interactive Constellation Map */}
        <div className={styles.constellationBoard}>
          <div className={styles.mapPanel}>
            <div className={styles.mapHeader}>
              <span className={styles.mapTag}>STAR MAP · SELECT A CLUSTER</span>
              <span className={styles.mapActiveTitle}>{selected.title}</span>
            </div>

            <svg
              viewBox="0 0 760 310"
              className={styles.constellationSvg}
              role="img"
              aria-label="Interactive skill cluster constellation"
            >
              {/* Connecting Constellation Lines */}
              <line
                x1={CONSTELLATION_POSITIONS.languages.x}
                y1={CONSTELLATION_POSITIONS.languages.y}
                x2={CONSTELLATION_POSITIONS.analytics.x}
                y2={CONSTELLATION_POSITIONS.analytics.y}
                className={styles.edgeLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.languages.x}
                y1={CONSTELLATION_POSITIONS.languages.y}
                x2={CONSTELLATION_POSITIONS.development.x}
                y2={CONSTELLATION_POSITIONS.development.y}
                className={styles.edgeLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.analytics.x}
                y1={CONSTELLATION_POSITIONS.analytics.y}
                x2={CONSTELLATION_POSITIONS.concepts.x}
                y2={CONSTELLATION_POSITIONS.concepts.y}
                className={styles.edgeLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.development.x}
                y1={CONSTELLATION_POSITIONS.development.y}
                x2={CONSTELLATION_POSITIONS.concepts.x}
                y2={CONSTELLATION_POSITIONS.concepts.y}
                className={styles.edgeLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.languages.x}
                y1={CONSTELLATION_POSITIONS.languages.y}
                x2={380}
                y2={155}
                className={styles.coreLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.analytics.x}
                y1={CONSTELLATION_POSITIONS.analytics.y}
                x2={380}
                y2={155}
                className={styles.coreLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.development.x}
                y1={CONSTELLATION_POSITIONS.development.y}
                x2={380}
                y2={155}
                className={styles.coreLine}
              />
              <line
                x1={CONSTELLATION_POSITIONS.concepts.x}
                y1={CONSTELLATION_POSITIONS.concepts.y}
                x2={380}
                y2={155}
                className={styles.coreLine}
              />

              {/* Central Data & AI Core */}
              <circle cx={380} cy={155} r={24} className={styles.coreHalo} />
              <circle cx={380} cy={155} r={6} className={styles.coreStar} />
              <text x={380} y={194} textAnchor="middle" className={styles.coreLabel}>
                DATA + AI CORE
              </text>

              {/* Cluster Star Hubs */}
              {SKILL_CLUSTERS.map((cluster) => {
                const pos = CONSTELLATION_POSITIONS[cluster.id];
                const isActive = cluster.id === activeCluster;
                return (
                  <g
                    key={cluster.id}
                    className={`${styles.starHub} ${isActive ? styles.hubActive : ''}`}
                    onClick={() => setActiveCluster(cluster.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCluster(cluster.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={`Select ${cluster.title}`}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isActive ? 28 : 19}
                      fill={cluster.accentColor}
                      opacity={isActive ? 0.22 : 0.08}
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isActive ? 10 : 7}
                      fill={cluster.accentColor}
                      stroke="#F5F3FA"
                      strokeWidth={isActive ? 2 : 1}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + pos.labelYOffset}
                      textAnchor="middle"
                      className={styles.hubLabel}
                    >
                      {cluster.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Cluster Cards Grid */}
          <div className={styles.clustersGrid}>
            {SKILL_CLUSTERS.map((cluster) => {
              const isActive = cluster.id === activeCluster;
              return (
                <article
                  key={cluster.id}
                  className={`${styles.clusterCard} ${
                    isActive ? styles.clusterActive : ''
                  }`}
                  onMouseEnter={() => setActiveCluster(cluster.id)}
                  onClick={() => setActiveCluster(cluster.id)}
                >
                  <div className={styles.clusterTop}>
                    <span className={styles.clusterCode}>{cluster.code}</span>
                    <span
                      className={styles.clusterDot}
                      style={{ backgroundColor: cluster.accentColor }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className={styles.clusterTitle}>{cluster.title}</h3>
                  <p className={styles.clusterSub}>{cluster.subtitle}</p>

                  <ul className={styles.nodeList}>
                    {cluster.nodes.map((node) => (
                      <li key={node} className={styles.nodeChip}>
                        {node}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
