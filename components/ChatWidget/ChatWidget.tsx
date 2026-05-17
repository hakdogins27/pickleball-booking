"use client";

import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage, ChatMessage } from '@/lib/api-client';
import styles from './ChatWidget.module.css';

const formatMessage = (text: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  
  return text.split('\n').map((line, lineIdx) => {
    let cleanLine = line.trim();
    let isBullet = false;
    
    // Check and strip list bullets
    if (cleanLine.startsWith('* ') || cleanLine.startsWith('- ')) {
      cleanLine = cleanLine.substring(2);
      isBullet = true;
    } else if (cleanLine.startsWith('• ')) {
      cleanLine = cleanLine.substring(2);
      isBullet = true;
    }

    // Parse bold tags: **text**
    const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);
    const renderedLine = parts.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={partIdx}>{part.slice(2, -2)}</strong>;
      }
      
      // Parse URLs inside non-bold text
      const urlParts = part.split(urlRegex);
      return urlParts.map((subPart, subIdx) => {
        if (subPart.match(urlRegex)) {
          const isCheckout = subPart.includes('/checkout');
          return (
            <a
              key={subIdx}
              href={subPart}
              target={isCheckout ? '_self' : '_blank'}
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 600 }}
            >
              Click here to Checkout
            </a>
          );
        }
        return subPart;
      });
    });

    return (
      <div key={lineIdx} style={{ 
        display: 'block', 
        paddingLeft: isBullet ? '16px' : '0px', 
        textIndent: isBullet ? '-12px' : '0px',
        marginBottom: '4px',
        minHeight: line.trim() === '' ? '8px' : 'auto'
      }}>
        {isBullet && <span style={{ marginRight: '6px' }}>•</span>}
        {renderedLine}
      </div>
    );
  });
};

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('chatMessages');
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('chatSessionId');
      if (stored) return stored;
      const id = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      sessionStorage.setItem('chatSessionId', id);
      return id;
    }
    return '';
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sync messages to storage whenever they change
    if (messages.length > 0) {
      sessionStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    // Only set initial welcome if there's no history at all
    if (messages.length === 0 && !sessionStorage.getItem('chatMessages')) {
      setMessages([
        { role: 'assistant', content: "Hi! I'm Sam. I can help you book a court or answer any questions about our facility. How can I help you today?" }
      ]);
    }
  }, []);

  useEffect(() => {
    let t1: NodeJS.Timeout;
    let t2: NodeJS.Timeout;

    if (typeof window !== 'undefined' && sessionId) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('action') === 'payment_done') {
        setIsOpen(true);
        window.history.replaceState({}, document.title, window.location.pathname);
        t1 = setTimeout(() => {
          // Send a local message without hitting the AI to avoid confusing it
          setMessages(prev => [...prev, { role: 'user', content: 'I have successfully paid.' }]);
          setIsTyping(true);

          t2 = setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
              role: 'assistant',
              content: '🎉 Payment received! Your request is fully confirmed and the system has been updated. SAM is on it!'
            }]);
          }, 1500);
        }, 800);
      }
    }

    return () => {
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
    };
  }, [sessionId]);

  useEffect(() => {
    // Scroll to bottom on new messages
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    // Listen for global open chat event (from Navbar)
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-sam-chat', handleOpenChat);
    return () => window.removeEventListener('open-sam-chat', handleOpenChat);
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = async (forcedText?: string | React.MouseEvent) => {
    const messageToSend = typeof forcedText === 'string' ? forcedText : inputText;
    if (!messageToSend.trim()) return;

    setError(null);
    const userMessage: ChatMessage = { role: 'user', content: messageToSend };
    setMessages(prev => [...prev, userMessage]);
    if (typeof forcedText !== 'string') setInputText('');
    setIsTyping(true);

    try {
      // Notify dashboard that orchestration is starting
      window.dispatchEvent(new CustomEvent('sam-chat-event', { detail: { type: 'start', message: messageToSend } }));

      const response = await sendChatMessage({
        message: messageToSend,
        history: messages,
        sessionId: sessionId,
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
      
      // Notify dashboard of response
      window.dispatchEvent(new CustomEvent('sam-chat-event', { detail: { type: 'response', message: response.message } }));
    } catch (err) {
      setError("SAM is having trouble connecting. Check your network or try again.");
      window.dispatchEvent(new CustomEvent('sam-chat-event', { detail: { type: 'error' } }));
    } finally {
      setIsTyping(false);
    }
  };

  const resetChat = () => {
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem('chatSessionId', newSessionId);
    sessionStorage.removeItem('chatMessages');
    setSessionId(newSessionId);
    setMessages([
      { role: 'assistant', content: "Hi! I'm Sam. I can help you book a court or answer any questions about our facility. How can I help you today?" }
    ]);
  };

  return (
    <>
      {!isOpen && (
        <button
          className={styles.chatBubble}
          onClick={toggleChat}
          style={{ background: 'var(--primary)', color: '#fff', boxShadow: '0 8px 32px var(--primary-border)' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
        </button>
      )}

      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.header} style={{ background: 'var(--primary)' }}>
            <div className={styles.headerIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
            </div>
            <div className={styles.headerInfo}>
              <h3 style={{ color: '#fff' }}>SAM: AI Assistant</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)' }}>Automated Agent • Replies instantly</p>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
              <button 
                className={styles.closeBtn} 
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: 8, borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((msg, index) => (
              <div
                key={`msg-${index}-${msg.role}`}
                className={`${styles.msg} ${msg.role === 'assistant' ? styles.bot : styles.user}`}
                style={msg.role === 'user' ? { background: 'var(--primary)', color: '#fff' } : {}}
              >
                {formatMessage(msg.content)}
              </div>
            ))}
            {isTyping && (
              <div className={styles.typing}>
                <span style={{ background: 'var(--primary)' }}></span>
                <span style={{ background: 'var(--primary)' }}></span>
                <span style={{ background: 'var(--primary)' }}></span>
              </div>
            )}
            {error && (
              <div style={{ padding: '12px 16px', background: '#FEF2F2', border: '1px solid #FEE2E2', borderRadius: '12px', margin: '8px 0', fontSize: '13px', color: '#991B1B', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{error}</span>
                <button 
                  onClick={() => handleSendMessage(messages[messages.length - 1]?.content)}
                  style={{ background: '#991B1B', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}
                >
                  RETRY
                </button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.inputArea}>
            <input
              className={styles.input}
              type="text"
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button className={styles.sendBtn} onClick={handleSendMessage}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          
          <div 
            style={{ 
              padding: '0 24px 10px', 
              textAlign: 'center', 
              fontSize: '10px', 
              color: 'var(--text-muted)',
              opacity: 0.6
            }}
          >
            <button 
              onClick={resetChat}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'inherit', 
                fontSize: 'inherit', 
                textDecoration: 'underline',
                cursor: 'pointer',
                padding: '0'
              }}
            >
              Reset conversation
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
