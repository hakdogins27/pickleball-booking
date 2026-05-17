"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FlowVisualizer.module.css';

export type StepId = 'idle' | 'trigger' | 'ai' | 'sheets' | 'telegram' | 'success';

interface FlowVisualizerProps {
  activeStep: StepId;
}

const FlowVisualizer: React.FC<FlowVisualizerProps> = ({ activeStep }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={styles.imageContainer}>
      <div className={styles.header}>
        <h3 className="mono">LIVE_LOGIC_MAP</h3>
        <div className={styles.status}>
          <span 
            className={styles.statusDot} 
            style={{ 
              background: activeStep === 'idle' ? 'var(--text-muted)' : 'var(--primary)',
              boxShadow: activeStep === 'idle' ? 'none' : '0 0 15px var(--primary-border)'
            }} 
          />
          <span className="mono">{activeStep === 'idle' ? 'STANDBY' : 'PROCESSING_EVENT'}</span>
        </div>
      </div>

      <div className={styles.workflowImageWrapper}>
        {imgError ? (
          <div className={styles.imgFallback}>
            <p>Drop your n8n workflow screenshot at</p>
            <code>/public/n8n-workflow.png</code>
          </div>
        ) : (
          <img
            src="/n8n-workflow.png"
            alt="n8n Workflow Architecture"
            className={styles.workflowImage}
            onError={() => setImgError(true)}
          />
        )}
        
        {/* SCANNING ANIMATION — always visible */}
        <motion.div 
          className={styles.scanner}
          animate={{ 
            top: ['0%', '100%'],
            opacity: [0, 0.6, 0]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* ACTIVE PULSE OVERLAYS — only on booking events */}
        <AnimatePresence>
          {activeStep !== 'idle' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.activeOverlay}
            >
              {/* Webhook node */}
              <div className={styles.pulseBox} style={{ left: '5%', top: '50%' }} />
              {/* AI Agent node */}
              {(activeStep === 'ai' || activeStep === 'sheets' || activeStep === 'telegram' || activeStep === 'success') && (
                <div className={styles.pulseBox} style={{ left: '28%', top: '50%' }} />
              )}
              {/* Append to sheet */}
              {(activeStep === 'sheets' || activeStep === 'telegram' || activeStep === 'success') && (
                <div className={styles.pulseBox} style={{ left: '48%', top: '38%' }} />
              )}
              {/* Telegram */}
              {(activeStep === 'telegram' || activeStep === 'success') && (
                <div className={styles.pulseBox} style={{ left: '88%', top: '38%' }} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default FlowVisualizer;
