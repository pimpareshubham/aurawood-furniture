'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
  onExploreClick: () => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  return (
    <section className="hero-section">
      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding-top: 80px;
          overflow: hidden;
          background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .hero-content {
          z-index: 10;
        }
        .tagline {
          font-family: var(--font-brand);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }
        .title {
          font-size: 4rem;
          line-height: 1.1;
          font-weight: 400;
          color: var(--text-primary);
          margin-bottom: 2rem;
        }
        .title span {
          font-style: italic;
          font-weight: 300;
          color: var(--accent);
        }
        .description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 500px;
        }
        .button-group {
          display: flex;
          gap: 1.5rem;
        }
        .hero-image-container {
          position: relative;
          height: 600px;
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 4rem 2rem;
          }
          .title {
            font-size: 3rem;
          }
          .description {
            margin: 0 auto 2.5rem;
          }
          .button-group {
            justify-content: center;
          }
          .hero-image-container {
            height: 400px;
          }
        }
      `}</style>

      <div className="hero-container">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-content"
        >
          <p className="tagline">Premium Craftsmanship</p>
          <h1 className="title">
            Exceptional designs for <span>exceptional</span> spaces.
          </h1>
          <p className="description">
            Discover a curated collection of handcrafted solid wood and organic velvet furniture designed to bring luxury, warmth, and buttery-smooth comfort to your home.
          </p>
          <div className="button-group">
            <button className="btn-primary" onClick={onExploreClick}>
              Explore Catalog <ArrowDown size={16} />
            </button>
            <button className="btn-secondary" onClick={onExploreClick}>
              Our Story
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ position: 'relative' }}
          className="hero-image-container"
        >
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
            alt="Premium Furniture Living Room Setup"
            fill
            priority
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      <div className="scroll-indicator" onClick={onExploreClick}>
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
}
