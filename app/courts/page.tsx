import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Courts & Pricing | Pikelbol',
  description: 'Book a court at Pikelbol. 2 pro courts available daily from 10 AM to Midnight. PHP 500/hr.',
};

export default function CourtsPage() {
  return (
    <main style={{ paddingTop: 72, minHeight: '100vh', background: '#f8f8f6' }}>
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16 }}>Courts &amp; Pricing</h1>
        <p style={{ color: '#777', fontSize: 18 }}>Booking interface coming soon. Chat with Sam to reserve your court now.</p>
      </div>
    </main>
  );
}
