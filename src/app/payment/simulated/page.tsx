'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function SimulatedPaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (!orderId) router.push('/');
  }, [orderId, router]);

  const completePayment = () => {
    router.push(`/payment/success?orderId=${orderId}`);
  };

  return (
    <div className="container" style={{padding: '80px 0', maxWidth: '500px'}}>
      <div className="glass" style={{padding: '40px', borderRadius: '24px', textAlign: 'center'}}>
        <div style={{fontWeight: 700, fontSize: '1.5rem', marginBottom: '24px', letterSpacing: '1px'}}>MOCK STRIPE CHECKOUT</div>
        <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>
          This is a simulated payment gateway. In a live production environment with valid STRIPE_SECRET_KEY, you would be redirected to the actual Stripe Checkout page.
        </p>
        
        <div style={{background: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', marginBottom: '32px'}}>
          <p style={{marginBottom: '8px'}}>Pay for order: <strong style={{color: 'var(--accent-primary)'}}>#{orderId}</strong></p>
          <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Test card: 4242 4242 4242 4242</p>
        </div>

        <button onClick={completePayment} className="btn-primary" style={{width: '100%', padding: '16px', fontSize: '1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'}}>
          Simulate Successful Payment
        </button>
      </div>
    </div>
  );
}

export default function SimulatedPayment() {
  return (
    <Suspense fallback={<div className="container" style={{textAlign: 'center', padding: '100px 0'}}>Loading Environment...</div>}>
      <SimulatedPaymentContent />
    </Suspense>
  );
}
