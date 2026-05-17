"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./MockCheckout.module.css";
import Link from "next/link";

export default function MockCheckout() {
  const searchParams = useSearchParams();
  const [isClient, setIsClient] = useState(false);
  
  const amount = searchParams.get("amount") || "500.00";
  const name = searchParams.get("name") || "Guest";
  const court = searchParams.get("court") || "Court 1";
  const dateStr = searchParams.get("date") || new Date().toISOString().split('T')[0];

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate network delay for effect
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    try {
      const resumeUrl = searchParams.get("resumeUrl");
      const targetUrl = resumeUrl || "http://localhost:5678/webhook/mock-payment";
      
      const res = await fetch("/api/confirm-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetUrl, status: "Paid", amount, name, court, date: dateStr,
          timestamp: new Date().toISOString()
        })
      });
      if (!res.ok) console.error("Payment API proxy failed", await res.text());
    } catch (e) {
      console.error("Webhook failed", e);
    }

    setIsProcessing(false);
    setIsSuccess(true);
  };

  const downloadReceipt = () => {
    window.print();
  };

  if (!isClient) return null;

  if (isSuccess) {
    return (
      <div className={styles.container}>
        <div className={`${styles.ticketWrapper} ${styles.successAnim}`}>
          <div id="receipt-ticket" className={styles.ticket}>
            <div className={styles.ticketHeader}>
              <div className={styles.brandBadge}>SAM PAY</div>
              <div className={styles.checkmarkSmall}>✓</div>
              <h2>Booking Confirmed</h2>
            </div>
            
            <div className={styles.ticketBody}>
              <div className={styles.ticketRow}>
                <span className={styles.ticketLabel}>Name</span>
                <span className={styles.ticketValue}>{name}</span>
              </div>
              <div className={styles.ticketRow}>
                <span className={styles.ticketLabel}>Court</span>
                <span className={styles.ticketValue}>{court}</span>
              </div>
              <div className={styles.ticketRow}>
                <span className={styles.ticketLabel}>Date</span>
                <span className={styles.ticketValue}>{dateStr}</span>
              </div>
              <div className={styles.ticketRow}>
                <span className={styles.ticketLabel}>Amount Paid</span>
                <span className={styles.ticketValue}>Php {amount}</span>
              </div>
              <div className={styles.ticketRow}>
                <span className={styles.ticketLabel}>Receipt #</span>
                <span className={styles.ticketValue}>{Math.floor(Math.random() * 1000000)}</span>
              </div>
            </div>

            <div className={styles.ticketFooter}>
              <div className={styles.barcode}>
                <div className={styles.bar}></div><div className={styles.barThin}></div><div className={styles.barThick}></div><div className={styles.bar}></div><div className={styles.barThin}></div><div className={styles.barThick}></div><div className={styles.bar}></div><div className={styles.barThin}></div><div className={styles.barThick}></div><div className={styles.bar}></div><div className={styles.barThin}></div><div className={styles.bar}></div><div className={styles.barThick}></div><div className={styles.barThin}></div><div className={styles.bar}></div>
              </div>
              <p>Present this ticket upon entry.</p>
            </div>
          </div>

          <div className={styles.ticketActions}>
            <button onClick={downloadReceipt} className={styles.downloadButton}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Print / Save PDF
            </button>
            <Link href="/?action=payment_done" className={styles.doneLink}>
              Return to Chat
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = parseInt(amount);
  const total = subtotal;

  return (
    <div className={styles.container}>
      <div className={styles.checkoutWrapper}>
        {/* Left Side: Summary */}
        <div className={styles.summarySection}>
          <div className={styles.summaryHeader}>
            <div className={styles.brandBadge}>SAM PAY</div>
            <h2>Order Summary</h2>
          </div>
          
          <div className={styles.orderItems}>
            <div className={styles.item}>
              <div className={styles.itemInfo}>
                <h3>Service Reservation</h3>
                <p>{court} • {dateStr} • {name}</p>
              </div>
              <div className={styles.itemPrice}>Php {subtotal.toFixed(2)}</div>
            </div>
          </div>

          <div className={styles.totals}>
            <div className={`${styles.totalRow} ${styles.grandTotal}`}>
              <span>Total Due</span>
              <span>Php {total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Payment Form */}
        <div className={styles.paymentSection}>
          <h2>Payment Details</h2>
          <p className={styles.subtitle}>Complete your purchase securely.</p>
          
          <form onSubmit={handlePayment} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input type="email" placeholder="Email" required defaultValue={`${name.split(' ')[0].toLowerCase()}@example.com`} />
            </div>

            <div className={styles.cardBox}>
              <div className={styles.inputGroup}>
                <label>Card Information</label>
                <div className={styles.cardInputWrapper}>
                  <input type="text" placeholder="Card number" required defaultValue="4242 4242 4242 4242" className={styles.cardNumber} />
                  <div className={styles.cardExtras}>
                    <input type="text" placeholder="MM / YY" required defaultValue="12 / 25" />
                    <input type="text" placeholder="CVC" required defaultValue="123" />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Name on Card</label>
              <input type="text" placeholder="Full name" required defaultValue={name} />
            </div>

            <button type="submit" className={styles.payButton} disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <div className={styles.spinner}></div>
                  Processing...
                </>
              ) : (
                `Pay Php ${total.toFixed(2)}`
              )}
            </button>
            
            <div className={styles.secureFooter}>
              🔒 Payments are securely encrypted and mocked for demo purposes.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
