"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './FeatureShowcase.module.css';

// ─── MOCK DATA ────────────────────────────────────────────────
const INITIAL_BOOKINGS = [
  { id: 'BK-001', name: 'Juan D.',   court: 'Court 1', date: '2026-05-14', time: '08:00' },
  { id: 'BK-002', name: 'Maria S.',  court: 'Court 2', date: '2026-05-14', time: '10:00' },
  { id: 'BK-003', name: 'Carlos R.', court: 'Court 1', date: '2026-05-15', time: '14:00' },
  { id: 'BK-004', name: 'Ana L.',    court: 'Court 3', date: '2026-05-15', time: '16:00' },
];

const INITIAL_EVENTS = [
  { id: 1, time: '08:00', title: 'Juan D. — Court 1',   color: 'var(--primary)' },
  { id: 2, time: '10:00', title: 'Maria S. — Court 2',  color: '#8B5CF6' },
  { id: 3, time: '14:00', title: 'Carlos R. — Court 1', color: 'var(--primary)' },
  { id: 4, time: '16:00', title: 'Ana L. — Court 3',    color: '#8B5CF6' },
];

const INITIAL_LOGS = [
  { id: 1, time: '08:01', type: 'BOOKING',  msg: 'Juan D. booked Court 1 for 08:00' },
  { id: 2, time: '09:14', type: 'UPDATE',   msg: 'Calendar synced — 1 new event added' },
  { id: 3, time: '10:02', type: 'BOOKING',  msg: 'Maria S. booked Court 2 for 10:00' },
  { id: 4, time: '10:02', type: 'NOTIFY',   msg: 'Telegram alert sent to admin' },
];

const DEMO_NAMES  = ['Miguel T.', 'Sofia M.', 'Rafael B.', 'Isabella C.'];
const DEMO_COURTS = ['Court 1', 'Court 2', 'Court 3'];
const DEMO_TIMES  = ['09:00', '11:00', '13:00', '15:00', '17:00'];
const BADGE_COLORS: Record<string, string> = {
  BOOKING: 'var(--primary)', UPDATE: '#059669', NOTIFY: '#D97706',
};

// ─── ANIMATION VARIANTS ───────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12 } },
};

const rowVariant = {
  hidden: { opacity: 0, x: -16, backgroundColor: 'rgba(var(--primary-rgb), 0.1)' },
  show:   { opacity: 1, x: 0,   backgroundColor: 'rgba(var(--primary-rgb), 0)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// ─── SECTION WRAPPER ──────────────────────────────────────────
const Section: React.FC<{ id: string; step: string; title: string; subtitle: string; skill: string; flip?: boolean; children: React.ReactNode }> =
  ({ id, step, title, subtitle, skill, flip, children }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    return (
      <section id={id} className={styles.section} ref={ref}>
        <div className={`container ${styles.sectionInner} ${flip ? styles.flip : ''}`}>
          {/* LEFT: COPY */}
          <motion.div
            className={styles.copyCol}
            variants={stagger}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <motion.p variants={fadeUp} className={styles.step}>{step}</motion.p>
            <motion.h2 variants={fadeUp} className={styles.title}>{title}</motion.h2>
            <motion.p variants={fadeUp} className={styles.subtitle}>{subtitle}</motion.p>
            <motion.div variants={fadeUp} className={styles.skillBadge}>
              <span className={styles.skillDot} />
              {skill}
            </motion.div>
          </motion.div>

          {/* RIGHT: VISUAL */}
          <motion.div
            className={styles.visualCol}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </section>
    );
  };

// ─── MAIN COMPONENT ───────────────────────────────────────────
const FeatureShowcase: React.FC = () => {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [events, setEvents]     = useState(INITIAL_EVENTS);
  const [logs, setLogs]         = useState(INITIAL_LOGS);
  const [newBookingId, setNewBookingId]   = useState<string | null>(null);
  const [newEventId, setNewEventId]       = useState<number | null>(null);
  const [newLogId, setNewLogId]           = useState<number | null>(null);

  useEffect(() => {
    const activeTimeouts: NodeJS.Timeout[] = [];

    const handleChatEvent = (event: any) => {
      const { type, message } = event.detail;
      if (type !== 'response') return;

      const text = message.toLowerCase();
      const isConfirmed =
        text.includes('confirm') || text.includes('success') ||
        text.includes('done')    || text.includes('scheduled') || text.includes('paid');
      if (!isConfirmed) return;

      // Animate a new booking row
      const name  = DEMO_NAMES[Math.floor(Math.random() * DEMO_NAMES.length)];
      const court = DEMO_COURTS[Math.floor(Math.random() * DEMO_COURTS.length)];
      const time  = DEMO_TIMES[Math.floor(Math.random() * DEMO_TIMES.length)];
      const today = new Date().toISOString().split('T')[0];
      const newId = `BK-00${bookings.length + 1}`;

      const t1 = setTimeout(() => {
        setBookings(prev => [...prev, { id: newId, name, court, date: today, time }]);
        setNewBookingId(newId);
        const t1_inner = setTimeout(() => setNewBookingId(null), 3000);
        activeTimeouts.push(t1_inner);
      }, 800);
      activeTimeouts.push(t1);

      // Animate a new calendar event
      const t2 = setTimeout(() => {
        const evId = Date.now();
        setEvents(prev => [...prev, { id: evId, time, title: `${name} — ${court}`, color: '#10B981' }]);
        setNewEventId(evId);
        const t2_inner = setTimeout(() => setNewEventId(null), 3000);
        activeTimeouts.push(t2_inner);
      }, 1800);
      activeTimeouts.push(t2);

      // Animate a new log entry
      const t3 = setTimeout(() => {
        const logId = Date.now();
        const t = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        setLogs(prev => [...prev,
          { id: logId,     time: t, type: 'BOOKING', msg: `${name} booked ${court} for ${time}` },
          { id: logId + 1, time: t, type: 'NOTIFY',  msg: 'Telegram alert sent to admin' },
        ]);
        setNewLogId(logId);
        const t3_inner = setTimeout(() => setNewLogId(null), 3000);
        activeTimeouts.push(t3_inner);
      }, 2600);
      activeTimeouts.push(t3);
    };

    window.addEventListener('sam-chat-event', handleChatEvent);
    return () => {
      window.removeEventListener('sam-chat-event', handleChatEvent);
      activeTimeouts.forEach(clearTimeout);
    };
  }, [bookings.length]);

  // ── SECTION 1: SAVED INFO ──────────────────────────────────
  const sheetsVisual = (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--primary)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>
        </span>
        <span className="mono" style={{ marginLeft: '8px' }}>BOOKING_DATABASE.gsheet</span>
        <span className={styles.liveTag}>● LIVE SIM</span>
      </div>
      
      <div className={styles.gridScrollWrapper}>
      <div className={styles.gridTable}>
        <div className={styles.gridHeader}>
          {['ID', 'Name', 'Court', 'Date', 'Time'].map(h => (
            <div key={h} className={styles.gridCell}>{h}</div>
          ))}
        </div>
        <div className={styles.gridBody}>
          <AnimatePresence>
            {bookings.map(row => (
              <motion.div
                key={row.id}
                variants={rowVariant}
                initial="hidden"
                animate="show"
                className={`${styles.gridRow} ${row.id === newBookingId ? styles.newRow : ''}`}
              >
                <div className={`${styles.gridCell} mono`}>{row.id}</div>
                <div className={styles.gridCell}>{row.name}</div>
                <div className={styles.gridCell}>{row.court}</div>
                <div className={styles.gridCell}>{row.date}</div>
                <div className={styles.gridCell}>{row.time}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      </div>
      <p className={styles.cardNote}>📌 Chat with SAM below — watch a new row appear here automatically</p>
    </div>
  );

  // ── SECTION 2: SCHEDULE ────────────────────────────────────
  const calendarVisual = (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--primary)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </span>
        <span className="mono" style={{ marginLeft: '8px' }}>GOOGLE_CALENDAR — Today</span>
        <span className={styles.liveTag}>● LIVE SIM</span>
      </div>
      <div className={styles.calBody}>
        <AnimatePresence>
          {events.map(ev => (
            <motion.div
              key={ev.id}
              variants={rowVariant}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, x: -16 }}
              className={`${styles.calEvent} ${ev.id === newEventId ? styles.newRow : ''}`}
              style={{ borderLeftColor: ev.color }}
            >
              <span className={`${styles.calTime} mono`}>{ev.time}</span>
              <span className={styles.calTitle}>{ev.title}</span>
              <span className={styles.calDot} style={{ background: ev.color }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className={styles.cardNote}>📌 A new event appears here every time SAM confirms a booking</p>
    </div>
  );

  // ── SECTION 3: LIVE UPDATES ────────────────────────────────
  const logsVisual = (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span style={{ display: 'inline-flex', alignItems: 'center', color: '#10B981' }}>
          <span className={styles.blinkDot} />
        </span>
        <span className="mono" style={{ marginLeft: '8px' }}>SYSTEM_ACTIVITY_LOG</span>
        <span className={styles.liveTag} style={{ color: '#10B981', borderColor: '#10B981' }}>● LIVE SIM</span>
      </div>
      <div className={styles.logBody}>
        <AnimatePresence>
          {logs.map(log => (
            <motion.div
              key={log.id}
              variants={rowVariant}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className={`${styles.logRow} ${log.id === newLogId || log.id === (newLogId ?? 0) + 1 ? styles.newRow : ''}`}
            >
              <span className={styles.logTime} style={{ color: 'var(--text-muted)' }}>{log.time}</span>
              <span
                className={styles.logBadge}
                style={{ background: `${BADGE_COLORS[log.type]}15`, color: BADGE_COLORS[log.type], borderColor: `${BADGE_COLORS[log.type]}33` }}
              >
                {log.type}
              </span>
              <span className={styles.logMsg} style={{ color: 'var(--text)' }}>{log.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className={styles.cursor} />
      </div>
      <p className={styles.cardNote}>📌 Every action SAM takes is logged here in real-time</p>
    </div>
  );

  return (
    <div id="features" className={styles.wrapper}>
      <Section
        id="feature-sheets"
        step="01 / Auto-Save"
        title="No More Manual Data Entry."
        subtitle="The moment a booking is confirmed, SAM writes the customer's name, court, date, and time directly into Google Sheets — zero human involvement required."
        skill="Google Sheets API Integration · Real-Time Data Write · n8n Automation"
      >
        {sheetsVisual}
      </Section>

      <Section
        id="feature-calendar"
        step="02 / Smart Scheduling"
        title="Your Calendar Stays Perfect. Always."
        subtitle="SAM automatically creates a Google Calendar event for every confirmed booking, eliminating double bookings and keeping the entire team in sync — instantly."
        skill="Google Calendar API · Event Creation · Conflict Prevention"
        flip
      >
        {calendarVisual}
      </Section>

      <Section
        id="feature-logs"
        step="03 / Instant Alerts"
        title="Your Team is Notified Before You Blink."
        subtitle="Every booking triggers a real-time Telegram message to your team. Every action SAM takes is logged here so you always have full visibility into what happened and when."
        skill="Telegram Bot API · Real-Time Webhooks · Audit Logging"
      >
        {logsVisual}
      </Section>
    </div>
  );
};

export default FeatureShowcase;
