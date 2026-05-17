"use client";

import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/Common/LayoutComponents';
import Hero from '@/components/Hero/Hero';
import AutomationDemo from '@/components/AutomationDemo/AutomationDemo';
import FeatureShowcase from '@/components/FeatureShowcase/FeatureShowcase';
import ChatWidget from '@/components/ChatWidget/ChatWidget';

const revealUp = {
  hidden: { opacity: 0, y: 60, scale: 0.98 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for a "glide" feel
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.12,
      delayChildren: 0.1
    } 
  }
};

const iconVariants = {
  initial: { scale: 1, rotate: 0, filter: "drop-shadow(0 0 0px var(--primary))" },
  hover: (type: string) => {
    if (type === 'brain') return { scale: 1.2, rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } };
    if (type === 'sync') return { rotate: 360, transition: { duration: 1, ease: "easeInOut" } };
    if (type === 'bell') return { rotate: [0, -15, 15, -15, 15, 0], transition: { duration: 0.4 } };
    if (type === 'zap') return { 
      scale: [1, 1.2, 0.9, 1.1, 1],
      filter: ["drop-shadow(0 0 0px var(--primary))", "drop-shadow(0 0 15px var(--primary))", "drop-shadow(0 0 0px var(--primary))"],
      transition: { duration: 0.3 } 
    };
    return {};
  }
};

const BrainIcon = () => (
  <motion.svg 
    variants={iconVariants}
    custom="brain"
    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.04-2.44 2.5 2.5 0 0 1-2.5-2.5 2.5 2.5 0 0 1 2.5-2.5 2.5 2.5 0 0 1 1.1-.26A2.5 2.5 0 0 1 8.5 8V4.5A2.5 2.5 0 0 1 9.5 2z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.04-2.44 2.5 2.5 0 0 0 2.5-2.5 2.5 2.5 0 0 0-2.5-2.5 2.5 2.5 0 0 0-1.1-.26A2.5 2.5 0 0 0 15.5 8V4.5A2.5 2.5 0 0 0 14.5 2z"/>
  </motion.svg>
);

const SyncIcon = () => (
  <motion.svg 
    variants={iconVariants}
    custom="sync"
    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>
  </motion.svg>
);

const BellIcon = () => (
  <motion.svg 
    variants={iconVariants}
    custom="bell"
    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
  </motion.svg>
);

const ZapIcon = () => (
  <motion.svg 
    variants={iconVariants}
    custom="zap"
    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </motion.svg>
);

const techStack = [
  { name: 'Smart AI Agent', role: 'The Brain', desc: 'Powerful artificial intelligence that understands exactly what you need and makes complex routing decisions in milliseconds.', icon: <BrainIcon /> },
  { name: 'Auto-Sync', role: 'The Connector', desc: 'Connects your chat instantly to Google Sheets & Calendar.', icon: <SyncIcon /> },
  { name: 'Instant Alerts', role: 'The Messenger', desc: 'Sends immediate updates to your phone via Telegram.', icon: <BellIcon /> },
  { name: 'Lightning Fast', role: 'The Experience', desc: 'A smooth, modern design that makes managing your business feel like second nature.', icon: <ZapIcon /> },
];

const TypewriterText = ({ text }: { text: string }) => {
  const characters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.5 }
    }
  };
  const item = {
    hidden: { opacity: 0, display: 'none' },
    show: { opacity: 1, display: 'inline' }
  };

  return (
    <motion.span variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
      {characters.map((char, i) => (
        <motion.span key={i} variants={item}>{char}</motion.span>
      ))}
    </motion.span>
  );
};

export default function Home() {
  return (
    <>
      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .bento-item {
          background: #FFFFFF;
          border: 1px solid rgba(79, 70, 229, 0.1);
          border-radius: 32px;
          padding: 48px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }
        .bento-item:hover {
          transform: translateY(-8px);
          border-color: rgba(79, 70, 229, 0.3);
          box-shadow: 0 20px 40px rgba(79, 70, 229, 0.08);
        }
        .bento-wide { grid-column: span 2; }
        .bento-square { grid-column: span 1; }
        .bento-bg-icon {
          position: absolute;
          opacity: 0.03;
          font-size: 280px;
          line-height: 1;
          user-select: none;
          pointer-events: none;
        }
        
        @media (max-width: 1024px) {
          .bento-grid { grid-template-columns: 1fr 1fr; }
          .bento-wide { grid-column: span 2; }
          .bento-square { grid-column: span 1; }
        }

        @media (max-width: 640px) {
          .bento-grid { grid-template-columns: 1fr; }
          .bento-wide, .bento-square { grid-column: span 1; }
          .bento-item { padding: 28px; border-radius: 20px; }
        }

        .cta-primary-btn {
          background: #FFFFFF;
          color: #1e1b4b;
          padding: 20px 40px;
          border-radius: 100px;
          font-size: 15px;
          font-weight: 800;
          border: none;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          box-shadow: 0 0 40px rgba(255,255,255,0.15);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cta-primary-btn:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 60px rgba(255, 255, 255, 0.4);
        }

        .cta-secondary-btn {
          background: rgba(255,255,255,0.03);
          color: #fff;
          padding: 20px 40px;
          border-radius: 100px;
          font-size: 14px;
          font-weight: 600;
          border: 1px solid rgba(255,255,255,0.2);
          cursor: pointer;
          font-family: var(--font-mono);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cta-secondary-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.4);
        }

        @media (max-width: 640px) {
          .cta-primary-btn, .cta-secondary-btn {
            width: 100%;
            padding: 18px 24px;
            font-size: 14px;
          }
        }
      `}</style>
      <Navbar />
      <main>
        {/* PIVOTED HERO */}
        <Hero />

        {/* INTERACTIVE DEMO SECTION */}
        <section id="demo" style={{ background: 'var(--surface-alt)', padding: 'clamp(60px, 10vw, 200px) 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              style={{ textAlign: 'center', marginBottom: 'clamp(48px, 8vw, 120px)' }}
            >
              <motion.div variants={revealUp}>
                <p style={{ color: 'var(--primary)', fontWeight: 800, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 24, fontFamily: 'var(--font-mono)', opacity: 0.6 }}>Logic Simulation Map</p>
                <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', color: 'var(--text)', marginBottom: 32, letterSpacing: '-0.04em' }}>Visualizing SAM&apos;s Decision Engine.</h2>
                <p style={{ color: 'var(--text-dim)', fontSize: 19, maxWidth: 640, margin: '0 auto', fontWeight: 300, lineHeight: 1.6 }}>
                  Watch how SAM processes requests. This interactive logic flow demonstrates exactly how the AI identifies user intent and triggers the appropriate automation nodes.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={revealUp}
            >
              <AutomationDemo />
            </motion.div>
          </div>
        </section>

        {/* FEATURE SHOWCASE — Three dissected marketing sections */}
        <FeatureShowcase />


        {/* THE STACK SECTION */}

        <section id="stack" style={{ background: '#FAFAFA', padding: 'clamp(60px, 10vw, 200px) 0', borderTop: '1px solid #E5E7EB' }}>
          <div className="container">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto clamp(48px, 8vw, 120px)' }}
            >
              <motion.div variants={revealUp}>
                <p style={{ color: 'var(--primary)', fontWeight: 800, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 24, fontFamily: 'var(--font-mono)', opacity: 0.6 }}>Features</p>
                <h2 style={{ fontSize: 'clamp(40px, 5vw, 64px)', color: '#111827', marginBottom: 32, letterSpacing: '-0.04em', lineHeight: 1.1 }}>Better. Faster. <br/><span style={{ color: 'var(--primary)' }}><TypewriterText text="Smarter." /></span></h2>
                <p style={{ color: '#6B7280', fontSize: 18, lineHeight: 1.8, fontWeight: 300 }}>
                  We build tools that make your life easier. By combining smart AI with simple design, we help you save time and eliminate the stress of manual work.
                </p>
              </motion.div>
            </motion.div>

            <div className="bento-grid">
              {techStack.map((tech, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="show"
                  whileHover="hover"
                  viewport={{ once: true }}
                  variants={revealUp}
                  className={`bento-item ${i === 0 || i === 3 ? 'bento-wide' : 'bento-square'}`}
                >
                  {/* Decorative Background Icons for Wide Cards */}
                  {i === 0 && (
                    <div className="bento-bg-icon" style={{ right: -40, top: -40, color: 'var(--primary)' }}>
                      <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7h6V5a3 3 0 0 0-3-3z"/><path d="M18 8a3 3 0 0 0-3 3v1a3 3 0 0 1-3 3 3 3 0 0 1-3-3v-1a3 3 0 0 0-3-3 3 3 0 0 0-3 3v2a7 7 0 0 0 13.91 1"/><path d="M12 18v4"/><path d="M8 22h8"/></svg>
                    </div>
                  )}
                  {i === 3 && (
                    <div className="bento-bg-icon" style={{ left: -40, bottom: -40, color: 'var(--primary)' }}>
                      <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    </div>
                  )}

                  <div style={{ 
                    width: 64, height: 64, 
                    borderRadius: 20, 
                    background: 'var(--primary-glow)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    color: 'var(--primary)',
                    fontSize: 32, marginBottom: 32,
                    position: 'relative', zIndex: 2
                  }}>
                    {tech.icon}
                  </div>
                  
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <p style={{ color: 'var(--primary)', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>{tech.role}</p>
                    <h3 style={{ color: '#111827', fontSize: 28, marginBottom: 16, fontWeight: 800, letterSpacing: '-0.02em' }}>{tech.name}</h3>
                    <p style={{ color: '#6B7280', fontSize: 16, lineHeight: 1.6, fontWeight: 300 }}>{tech.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION - HIRED READY */}
        <section style={{ 
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', 
          padding: 'clamp(60px, 10vw, 180px) 0', 
          textAlign: 'center', 
          position: 'relative', 
          overflow: 'hidden' 
        }}>
          {/* MASSIVE GLOWING ORBS */}
          <div style={{ position: 'absolute', top: '-30%', left: '-10%', width: '60%', height: '100%', background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)', filter: 'blur(120px)' }} />
          <div style={{ position: 'absolute', bottom: '-30%', right: '-10%', width: '60%', height: '100%', background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)', filter: 'blur(120px)' }} />
          
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p style={{ color: 'var(--primary)', fontWeight: 800, fontSize: 13, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 20, fontFamily: 'var(--font-mono)' }}>Available to Help You</p>
              <h2 style={{ fontSize: 'clamp(36px, 8vw, 110px)', color: '#ffffff', marginBottom: 32, letterSpacing: '-0.03em', lineHeight: 1.05, fontWeight: 800 }}>
                Ready to Scale <br />with Ease?
              </h2>
              <p style={{ color: '#c7d2fe', fontSize: 'clamp(16px, 2vw, 22px)', marginBottom: 48, maxWidth: 640, margin: '0 auto 48px', fontWeight: 300, lineHeight: 1.6 }}>
                I build smart systems that turn messy work into smooth, automatic success. Let&apos;s build the future of your business together.
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="cta-primary-btn" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
                  Book a Consult
                </button>
                <button className="cta-secondary-btn" onClick={() => window.open('https://linkedin.com', '_blank')}>
                  View LinkedIn
                </button>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
