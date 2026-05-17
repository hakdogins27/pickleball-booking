"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Hero.module.css';

const WordCycler = ({ words, finalWord }: { words: string[], finalWord: string }) => {
  const [index, setIndex] = React.useState(0);
  const [isFinal, setIsFinal] = React.useState(false);

  React.useEffect(() => {
    if (isFinal) return;
    
    let timerId: NodeJS.Timeout;
    let finalTimerId: NodeJS.Timeout;

    const runCycle = (currentIndex: number) => {
      // First word (Optimize) stays longer, others use standard calm interval
      const delay = currentIndex === 0 ? 2500 : 1200; 

      timerId = setTimeout(() => {
        if (currentIndex === words.length - 1) {
          finalTimerId = setTimeout(() => setIsFinal(true), 2000);
        } else {
          setIndex(currentIndex + 1);
          runCycle(currentIndex + 1);
        }
      }, delay);
    };

    runCycle(0);

    return () => {
      if (timerId) clearTimeout(timerId);
      if (finalTimerId) clearTimeout(finalTimerId);
    };
  }, [isFinal, words]);

  return (
    <span className={styles.wordCyclerWrapper}>
      <AnimatePresence mode="wait">
        <motion.span
          key={isFinal ? 'final' : index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} // Ultra-slow, smooth glide
          style={{ display: 'inline-block' }}
        >
          {isFinal ? finalWord : words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={styles.hero}>
      <motion.div 
        className={styles.meshGradient} 
        animate={{ 
          x: typeof window !== 'undefined' ? (mousePos.x - window.innerWidth / 2) * 0.05 : 0,
          y: typeof window !== 'undefined' ? (mousePos.y - window.innerHeight / 2) * 0.05 : 0,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 150 }}
      />
      <div className={styles.scanline} />
      
      <div className="container">
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className={styles.heroTitle}
            >
              Work Smarter. <br />
              <span><WordCycler words={['Optimize', 'Simplify']} finalWord="Automate" /></span><br />
              Everything.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className={styles.heroSubtitle}
            >
              Stop wasting time on manual tasks. SAM uses smart AI to handle your bookings, save your data, and keep you updated—so you can focus on growing your business.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className={styles.ctaGroup}
            >
              <button 
                className={styles.primaryBtn}
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See How It Works
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
              <button 
                className={styles.ghostBtn}
                onClick={() => document.getElementById('feature-sheets')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Features
              </button>
            </motion.div>

            {/* STATS — inline below CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className={styles.statsInline}
            >
              <div className={styles.statItem}>
                <span className={styles.statLabel}>TIME_SAVED_WEEKLY</span>
                <span className={styles.statValue}>20+ Hours</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>SUCCESS_RATE</span>
                <span className={styles.statValue}>100% Reliability</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>RESPONSE_TIME</span>
                <span className={styles.statValue}>Instant</span>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className={styles.visualCol}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <div className={styles.premiumMascotContainer}>
              <motion.div 
                className={styles.mascotMain}
                animate={{ 
                  y: [0, -25, 0],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                {/* 3D Glass Head */}
                <div className={styles.botHead}>
                  <div className={styles.visor}>
                    <div className={styles.visorReflection} />
                    <div className={styles.eyesDetailed}>
                      <motion.div 
                        className={styles.eyeGlow}
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <motion.div 
                        className={styles.eyeGlow}
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating Torso */}
                <div className={styles.botTorso}>
                  <div className={styles.powerCore} />
                  <div className={styles.torsoDetail} />
                </div>

                {/* Floating Limbs */}
                <motion.div 
                  className={styles.handLeft}
                  animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div 
                  className={styles.handRight}
                  animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                />

                {/* Ambient Effects */}
                <div className={styles.neuralHalo} />
              </motion.div>
              <div className={styles.mascotShadowDeep} />
            </div>
          </motion.div>
        </div>
      </div>


    </section>
  );
};

export default Hero;
