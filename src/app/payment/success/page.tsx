'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || searchParams.get('orderId');
  const [status, setStatus] = useState('confirming');
  const { clearCart } = useCartStore();

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }

    const confirmPayment = async () => {
      try {
        const res = await fetch('/api/payment/confirm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId })
        });
        
        if (res.ok) {
          clearCart();
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
    };
    
    confirmPayment();
  }, [orderId, clearCart, router]);

  if (status === 'confirming') {
    return <div style={{textAlign: 'center'}}>Confirming your payment...</div>;
  }

  if (status === 'error') {
    return (
      <div style={{textAlign: 'center'}}>
        <h1 style={{color: 'var(--danger)', fontSize: '2rem', marginBottom: '16px'}}>Payment Confirmed (with warnings)</h1>
        <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>Your payment might have succeeded, but we had trouble verifying it. Please check your orders page.</p>
        <Link href="/orders" className="btn-primary">View Orders</Link>
      </div>
    );
  }

  return (
    <div style={{textAlign: 'center'}}>
      <div style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', fontSize: '40px', marginBottom: '24px'}}>✓</div>
      <h1 style={{fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px'}}>Payment Successful!</h1>
      <p style={{color: 'var(--text-secondary)', marginBottom: '8px'}}>Thank you for your purchase.</p>
      <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>Your order <strong>#{orderId}</strong> is now being processed.</p>
      <div style={{display: 'flex', gap: '16px', justifyContent: 'center'}}>
        <Link href="/orders" className="btn-primary">View My Orders</Link>
        <Link href="/" className="btn-outline">Continue Shopping</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <div className="container" style={{padding: '100px 0', maxWidth: '600px'}}>
      <div className="glass" style={{padding: '48px', borderRadius: '24px'}}>
        <Suspense fallback={<div style={{textAlign: 'center'}}>Loading...</div>}>
          <SuccessContent />
        </Suspense>
      </div>
    </div>
  );
}
