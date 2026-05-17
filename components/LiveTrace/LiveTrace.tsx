"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './LiveTrace.module.css';

const LiveTrace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  const mockTelegramMsgs = [
    { id: 1, text: "LOG_EVENT: Client [John Doe] identified. Orchestration chain sequence initiated.", time: "10:31:04" },
    { id: 2, text: "GSHEETS_v4: Data serialization complete. Record committed to production environment.", time: "10:31:08" },
    { id: 3, text: "CALENDAR_SYNC: Event serialized. Conflict check validated for UID: 8da54f65.", time: "16:16:12" },
  ];

  return (
    <div className={styles.container}>
      {/* GOOGLE SHEETS PANEL */}
      <div className={`${styles.panel} glass`}>
        <div className={styles.panelHeader}>
          <h3><span className="mono">CH_01</span> Google Sheets Live</h3>
          <div className={styles.statusIndicator} />
        </div>
        <div className={styles.panelContent} style={{ padding: 0 }}>
          <iframe 
            src="https://docs.google.com/spreadsheets/d/e/2PACX-1vSrAlX8urGafGjkuWPkplQij2gf7gUj8uNc0emmxrVP55u8p7QoK-ANG03-NKINMggFKWa_u5_6iRHV/pubhtml?gid=0&amp;single=true&amp;widget=true&amp;headers=false"
            className={styles.iframe}
            title="Google Sheets Live Preview"
          />
        </div>
      </div>

      {/* GOOGLE CALENDAR PANEL */}
      <div className={`${styles.panel} glass`}>
        <div className={styles.panelHeader}>
          <h3><span className="mono">CH_02</span> Calendar Context</h3>
          <div className={styles.statusIndicator} />
        </div>
        <div className={styles.panelContent} style={{ padding: 0 }}>
          <iframe 
            src="https://calendar.google.com/calendar/embed?src=8da54f6562446f1949f7685df434e4b042ab32dd0e6bdef9168ea6969fee8a93%40group.calendar.google.com&ctz=Asia%2FManila"
            className={styles.iframe}
            title="Google Calendar Live Preview"
          />
        </div>
      </div>

      {/* TELEGRAM FEED PANEL */}
      <div className={`${styles.panel} glass`}>
        <div className={styles.panelHeader}>
          <h3><span className="mono">CH_03</span> Notification Feed</h3>
          <div className={styles.statusIndicator} />
        </div>
        <div className={styles.panelContent}>
          <div className={styles.telegramFeed}>
            {mockTelegramMsgs.map(msg => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={styles.tgMsg}
              >
                <div className={`${styles.tgText} mono`}>{msg.text}</div>
                <div className={styles.tgTime}>[{msg.time}]</div>
              </motion.div>
            ))}
          </div>
          
          <div className={styles.terminalOverlay}>
            <div className={styles.cursor} />
            SAM_ORCHESTRATOR_IDLE
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTrace;
