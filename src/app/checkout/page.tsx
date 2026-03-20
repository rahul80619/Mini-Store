'use client';

import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCartStore();
  const { user } = useUserStore();
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    if (typeof window !== 'undefined') router.push('/login?redirect=/checkout');
    return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Redirecting to login...</div>;
  }

  if (items.length === 0) {
    if (typeof window !== 'undefined') router.push('/cart');
    return null;
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderItems = items.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: orderItems, shippingAddress: address })
      });

      if (res.ok) {
        const order = await res.json();
        const payRes = await fetch('/api/payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order._id })
        });
        const payData = await payRes.json();
        
        if (payRes.ok && payData.url) {
          window.location.href = payData.url;
          return; // halt here
        } else {
          setError(payData.error || 'Failed to initialize payment');
        }
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to place order');
      }
    } catch {
      setError('An error occurred');
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{maxWidth: '600px'}}>
      <h1 style={{fontSize: '2.5rem', fontWeight: 700, marginBottom: '32px', textAlign: 'center'}}>Checkout</h1>
      
      <div className="glass" style={{padding: '32px'}}>
        <h2 style={{fontSize: '1.5rem', marginBottom: '24px'}}>Order Total: <span style={{color: 'var(--accent-primary)'}}>${totalAmount().toFixed(2)}</span></h2>
        
        {error && <div style={{background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '12px', borderRadius: '8px', marginBottom: '24px'}}>{error}</div>}
        
        <form onSubmit={handleCheckout} style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
          <div>
            <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>Shipping Address</label>
            <textarea
              required
              className="input-base"
              rows={4}
              placeholder="Enter your full shipping address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{padding: '16px', fontSize: '1.1rem', marginTop: '16px'}} disabled={loading}>
            {loading ? 'Processing...' : 'Place Order securely'}
          </button>
        </form>
      </div>
    </div>
  );
}
