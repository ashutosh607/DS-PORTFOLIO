import React from 'react';
import { motion } from 'framer-motion';
import dishantPortraitWebp from '../../assets/about/dishant-shelar-portrait.webp';
import dishantPortraitJpg from '../../assets/about/dishant-shelar-portrait.jpg';
import TextBlurReveal from '../common/TextBlurReveal';
import LetterAssembly from '../common/LetterAssembly';
import ScrollCardReveal from '../common/ScrollCardReveal';

/**
 * Editorial About Section — Dishant (DS Photography & Films)
 * 
 * Styled after luxury high-fashion editorial monographs:
 * - Asymmetric layout: Offset portrait on the left with warm ivory/nude backdrop
 * - Editorial typography: Cormorant Garamond serif heading & Plus Jakarta Sans labels
 * - Arched circular stamp: "PHOTOGRAPHY × FILMS"
 * - Script signature detail with fountain-pen underline
 * - Pure factual studio identifiers (zero invented claims/statistics)
 * - Generous 100–140px desktop breathing room
 */
export default function AboutSection({ imageUrl = null }) {
  const activeImage = imageUrl || dishantPortraitJpg;

  return (
    <section
      id="about"
      aria-label="About the Photographer"
      style={{
        backgroundColor: 'var(--color-off-white, #FDFCF8)',
        borderTop: '1px solid var(--color-nude, #E3DBCC)',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(100px, 8.5vw, 140px) 0',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          margin: '0 auto',
          paddingLeft: 'clamp(24px, 5.5vw, 80px)',
          paddingRight: 'clamp(24px, 5.5vw, 80px)',
          position: 'relative',
        }}
      >
        {/* Main Editorial Grid: Left Photo Composition / Right Editorial Persona */}
        <div className="about-editorial-grid">
          {/* =========================================================
              LEFT COLUMN: Offset Portrait & Editorial Framing
              ========================================================= */}
          <div className="about-portrait-col">
            <ScrollCardReveal yOffset={35} initialScale={0.95} blurAmount={10} hoverEffect={false} className="w-full">
              <div className="about-portrait-wrapper">
                {/* Single Photographer Portrait Image */}
                <div className="about-portrait-frame">
                  <div className="about-portrait-img-container">
                    <picture className="block w-full h-full">
                      {!imageUrl && (
                        <source srcSet={dishantPortraitWebp} type="image/webp" />
                      )}
                      <img
                        src={activeImage}
                        alt="Dishant Shelar — Lead Photographer & Cinematographer at DS Photography & Films, Mumbai"
                        title="Dishant Shelar – Lead Photographer in Mumbai | DS Photography & Films"
                        width="576"
                        height="720"
                        style={{ aspectRatio: '4 / 5' }}
                        className="about-portrait-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                    {/* Subtle inner editorial vignette / film border */}
                    <div className="about-portrait-overlay" aria-hidden="true" />

                    {/* Editorial identification pill tag */}
                    <div className="about-portrait-badge">
                      <span className="about-badge-dot" />
                      <span className="about-badge-text">
                        DISHANT · DS PHOTOGRAPHY
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollCardReveal>

            {/* Bottom-left Editorial Tagline & Accent Rule */}
            <div className="about-corner-tagline">
              <TextBlurReveal
                text="CAPTURING WHAT MATTERS"
                delay={0.2}
                blurAmount={6}
                stagger={0.06}
                className="about-corner-text"
              />
              <span className="about-corner-rule" aria-hidden="true" />
            </div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: Editorial Content & Typography
              ========================================================= */}
          <div className="about-content-col">
            {/* Top Row: Label & Arched Typography Stamp */}
            <div className="about-header-row">
              <div className="about-label-wrap">
                <LetterAssembly
                  as="h2"
                  text="The Art and Approach Behind Our Photography"
                  delay={0.05}
                  className="about-section-label"
                />
              </div>
            </div>

            {/* Primary Editorial Heading */}
            <TextBlurReveal
              as="h3"
              text="Hi, I’m Dishant."
              blurAmount={12}
              stagger={0.06}
              delay={0.1}
              className="about-primary-heading"
            />

            {/* Supporting Storyteller Subheading */}
            <TextBlurReveal
              as="p"
              text="Photographer & Visual Storyteller"
              blurAmount={8}
              delay={0.2}
              className="about-supporting-title"
            />

            {/* Minimal Editorial Text */}
            <TextBlurReveal
              as="p"
              text="Capturing honest moments, meaningful stories, and the details that make each frame yours."
              blurAmount={8}
              stagger={0.03}
              delay={0.3}
              className="about-description-text"
            />

            {/* Handwritten Signature Flourish */}
            <motion.div
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="about-signature-wrap"
            >
              <span className="about-signature-text">
                Dishant
              </span>
              <svg
                width="130"
                height="14"
                viewBox="0 0 130 14"
                fill="none"
                className="about-signature-stroke"
                aria-hidden="true"
              >
                <path
                  d="M 2 10 C 35 3, 75 12, 128 4"
                  stroke="var(--color-obsidian, #101010)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </svg>
            </motion.div>

            {/* Studio Identifier Metadata Bar (Factual DS Details Only) */}
            <div className="about-studio-meta-grid">
              <ScrollCardReveal index={0} delay={0.2} yOffset={16} blurAmount={6} className="about-meta-item">
                <span className="about-meta-label">STUDIO</span>
                <span className="about-meta-val">DS Photography & Films</span>
              </ScrollCardReveal>
              <div className="about-meta-divider" aria-hidden="true" />
              <ScrollCardReveal index={1} delay={0.2} yOffset={16} blurAmount={6} className="about-meta-item">
                <span className="about-meta-label">DISCIPLINE</span>
                <span className="about-meta-val">Photography & Films</span>
              </ScrollCardReveal>
              <div className="about-meta-divider" aria-hidden="true" />
              <ScrollCardReveal index={2} delay={0.2} yOffset={16} blurAmount={6} className="about-meta-item">
                <span className="about-meta-label">APPROACH</span>
                <span className="about-meta-val">Honest & Meaningful</span>
              </ScrollCardReveal>
              <div className="about-meta-divider" aria-hidden="true" />
              <ScrollCardReveal index={3} delay={0.2} yOffset={16} blurAmount={6} className="about-meta-item">
                <span className="about-meta-label">BASE</span>
                <span className="about-meta-val">Mumbai</span>
              </ScrollCardReveal>
            </div>
          </div>
        </div>

        {/* Right Margin Folio Index Indicator (Desktop) */}
        <div className="about-side-folio" aria-hidden="true">
          <span className="about-folio-num">01</span>
          <span className="about-folio-sep">/</span>
          <span className="about-folio-total">ABOUT</span>
          <span className="about-folio-line" />
        </div>
      </div>

      {/* Scoped CSS for Editorial Typography, Grid & Responsive Spacing */}
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Main 2-Column Asymmetric Composition */
        .about-editorial-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(40px, 6vw, 80px);
          align-items: center;
        }

        @media (min-width: 992px) {
          .about-editorial-grid {
            grid-template-columns: minmax(360px, 0.9fr) minmax(440px, 1.1fr);
            gap: clamp(48px, 6vw, 96px);
          }
        }

        /* Left Column: Portrait & Offset Block */
        .about-portrait-col {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
        }

        .about-portrait-wrapper {
          position: relative;
          width: 100%;
        }

        /* Main Portrait Frame with Rich Luxury Depth Shadow */
        .about-portrait-frame {
          position: relative;
          z-index: 2;
          width: 100%;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 
            0 4px 6px -1px rgba(16, 16, 16, 0.04),
            0 12px 28px -4px rgba(16, 16, 16, 0.08),
            0 28px 56px -10px rgba(16, 16, 16, 0.12),
            0 48px 90px -16px rgba(16, 16, 16, 0.15);
          border: 1px solid rgba(227, 219, 204, 0.7);
          background-color: var(--color-ivory, #F3F0E9);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-portrait-frame:hover {
          transform: translateY(-4px);
          box-shadow: 
            0 8px 12px -2px rgba(16, 16, 16, 0.05),
            0 20px 36px -6px rgba(16, 16, 16, 0.10),
            0 36px 68px -10px rgba(16, 16, 16, 0.15),
            0 60px 105px -18px rgba(16, 16, 16, 0.18);
        }

        .about-portrait-img-container {
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          overflow: hidden;
          background-color: var(--color-ivory, #F3F0E9);
        }

        .about-portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 38%;
          display: block;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-portrait-frame:hover .about-portrait-img {
          transform: scale(1.03);
        }

        .about-portrait-overlay {
          position: absolute;
          inset: 0;
          pointer-events: none;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2), inset 0 -40px 60px -20px rgba(16, 16, 16, 0.25);
        }

        .about-portrait-badge {
          position: absolute;
          bottom: 16px;
          left: 16px;
          padding: 6px 12px;
          border-radius: 999px;
          background-color: rgba(16, 16, 16, 0.68);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          pointer-events: none;
        }

        .about-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #E3DBCC;
        }

        .about-badge-text {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #FDFCF8;
          font-weight: 600;
        }

        /* Bottom-Left Corner Tagline */
        .about-corner-tagline {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 32px;
          padding-left: 24px;
        }

        @media (max-width: 640px) {
          .about-corner-tagline {
            padding-left: 16px;
            margin-top: 24px;
          }
        }

        .about-corner-text {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          line-height: 1.4;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--color-obsidian-light, #4E4B45);
          font-weight: 600;
        }

        .about-corner-rule {
          display: inline-block;
          width: 32px;
          height: 1px;
          background-color: var(--color-nude, #E3DBCC);
        }

        /* Right Column: Content */
        .about-content-col {
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 2;
        }

        /* Header Row: Label & Arched Stamp */
        .about-header-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: clamp(16px, 2.5vw, 28px);
        }

        .about-section-label {
          font-family: var(--font-sans);
          font-size: 0.725rem;
          text-transform: uppercase;
          letter-spacing: 0.24em;
          color: var(--color-obsidian-light, #4E4B45);
          font-weight: 600;
          display: inline-block;
        }


        /* Large Editorial Heading */
        .about-primary-heading {
          font-family: var(--font-serif);
          font-size: clamp(2.75rem, 5.8vw, 5.25rem);
          line-height: 1.05;
          font-weight: 400;
          color: var(--color-obsidian, #101010);
          letter-spacing: -0.02em;
          margin: 0 0 18px 0;
        }

        /* Supporting Title */
        .about-supporting-title {
          font-family: var(--font-serif);
          font-size: clamp(1.2rem, 1.8vw, 1.5rem);
          font-style: italic;
          color: var(--color-obsidian, #101010);
          line-height: 1.35;
          margin: 0 0 16px 0;
        }

        /* Description */
        .about-description-text {
          font-family: var(--font-sans);
          font-size: clamp(0.95rem, 1.1vw, 1.05rem);
          line-height: 1.75;
          color: var(--color-obsidian-muted, #4A4844);
          max-width: 460px;
          margin: 0 0 28px 0;
        }

        /* Signature Flourish */
        .about-signature-wrap {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          margin-bottom: clamp(32px, 4vw, 48px);
        }

        .about-signature-text {
          font-family: var(--font-script, 'Caveat', cursive);
          font-size: clamp(2.2rem, 3.2vw, 2.75rem);
          line-height: 1;
          color: var(--color-obsidian, #101010);
          transform: rotate(-3deg);
          letter-spacing: 0.02em;
          font-weight: 500;
        }

        .about-signature-stroke {
          margin-top: 4px;
          margin-left: 8px;
        }

        /* Studio Metadata Grid */
        .about-studio-meta-grid {
          display: flex;
          align-items: center;
          gap: clamp(16px, 2.5vw, 32px);
          padding-top: clamp(20px, 2.5vw, 28px);
          border-top: 1px solid var(--color-nude, #E3DBCC);
          width: 100%;
          max-width: 520px;
        }

        @media (max-width: 560px) {
          .about-studio-meta-grid {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .about-meta-divider {
            display: none !important;
          }
        }

        .about-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .about-meta-label {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-obsidian-light, #4E4B45);
          font-weight: 600;
        }

        .about-meta-val {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          letter-spacing: 0.04em;
          color: var(--color-obsidian, #101010);
          font-weight: 500;
        }

        .about-meta-divider {
          width: 1px;
          height: 32px;
          background-color: var(--color-nude, #E3DBCC);
        }

        /* Desktop Side Folio Indicator */
        .about-side-folio {
          display: none;
        }

        @media (min-width: 1200px) {
          .about-side-folio {
            position: absolute;
            right: clamp(24px, 4vw, 56px);
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 0.625rem;
            letter-spacing: 0.2em;
            color: var(--color-obsidian-light, #4E4B45);
            font-weight: 600;
            user-select: none;
          }

          .about-folio-line {
            width: 1px;
            height: 48px;
            background-color: var(--color-nude, #E3DBCC);
            margin-top: 4px;
          }
        }
      `}} />
    </section>
  );
}

