'use client';

import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';
import styles from './ContactSection.module.scss';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className={`section-block ${styles.section}`}>
      <div className={styles.horizonGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.panel}>
          <span className="section-eyebrow">08 · THE NEXT CONNECTION</span>

          <h2 className={styles.headline}>
            Let&apos;s Build Something Beyond the Ordinary.
          </h2>

          <p className={styles.subtext}>
            I&apos;m looking for a Data Analytics or Software Development internship, and
            I&apos;m glad to connect with people working in either — or exploring AI
            projects together.
          </p>

          <div className={styles.emailBar}>
            <div className={styles.emailValue}>
              <Mail size={18} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </div>

            <div className={styles.emailActions}>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=Connecting%20with%20Jyoti%20Jha`}
                className={styles.primaryContactBtn}
              >
                <Send size={15} aria-hidden="true" />
                <span>Send a Message</span>
              </a>
            </div>
          </div>

          <div className={styles.socialRow}>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <Linkedin size={17} aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub · @jyotiijhaa09</span>
            </a>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>{PROFILE.name} · {PROFILE.location}</span>
          <span>COSMIC SIGNAL // BUILT WITH NEXT.JS, TYPESCRIPT &amp; SCSS</span>
        </footer>
      </div>
    </section>
  );
}
