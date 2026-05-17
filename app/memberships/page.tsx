import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Membership Plans | Pikelbol',
  description: 'Join the Pikelbol community. Exclusive access, discounted rates, and early league registration.',
};

export default function MembershipsPage() {
  return (
    <main style={{ paddingTop: 72, minHeight: '100vh', background: '#f8f8f6' }}>
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16 }}>Membership Plans</h1>
        <p style={{ color: '#777', fontSize: 18 }}>Membership tiers and benefits coming soon.</p>
      </div>
    </main>
  );
}
