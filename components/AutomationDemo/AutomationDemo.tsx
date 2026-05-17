"use client";

import React, { useState, useEffect } from 'react';
import FlowVisualizer, { StepId } from '../AutomationVisualizer/FlowVisualizer';
import styles from './AutomationDemo.module.css';

// Exported mock state so FeatureShowcase can listen to the same events
const AutomationDemo: React.FC = () => {
  const [activeStep, setActiveStep] = useState<StepId>('idle');

  useEffect(() => {
    const activeTimeouts: NodeJS.Timeout[] = [];

    const handleChatEvent = (event: any) => {
      const { type, message } = event.detail;

      if (type === 'start') {
        const text = message.toLowerCase();
        const isBookingAttempt =
          text.includes('book') || text.includes('reserv') ||
          text.includes('court') || text.includes('schedule') || text.includes('check');
        setActiveStep('trigger');
        if (isBookingAttempt) {
          const t1 = setTimeout(() => setActiveStep('ai'), 600);
          activeTimeouts.push(t1);
        } else {
          const t2 = setTimeout(() => setActiveStep('idle'), 1500);
          activeTimeouts.push(t2);
        }
      }

      if (type === 'response') {
        const text = message.toLowerCase();
        const isConfirmed =
          text.includes('confirm') || text.includes('success') ||
          text.includes('done') || text.includes('scheduled') || text.includes('paid');
        if (isConfirmed) {
          setActiveStep('sheets');
          const t3 = setTimeout(() => setActiveStep('telegram'), 1500);
          const t4 = setTimeout(() => setActiveStep('success'), 3000);
          const t5 = setTimeout(() => setActiveStep('idle'), 6000);
          activeTimeouts.push(t3, t4, t5);
        } else {
          setActiveStep('idle');
        }
      }

      if (type === 'error') setActiveStep('idle');
    };

    window.addEventListener('sam-chat-event', handleChatEvent);
    return () => {
      window.removeEventListener('sam-chat-event', handleChatEvent);
      activeTimeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className={styles.unifiedDashboard}>
      <div className={styles.monitorPanel}>
        <div className={styles.monitorTabs}>
          <div className={styles.tabGroup}>
            <span className={styles.activeTab}>01_LIVE_LOGIC_MAP</span>
          </div>
        </div>
        <div className={styles.monitorContent}>
          <FlowVisualizer activeStep={activeStep} />
        </div>
      </div>
    </div>
  );
};

export default AutomationDemo;
