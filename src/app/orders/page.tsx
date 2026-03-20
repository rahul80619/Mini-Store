'use client';

import { useEffect, useState } from 'react';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUserStore();
  const router = useRouter();

  useEffect(() => {
    if (user === null && !loading) router.push('/login');
    
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (e) {
        console.error('Failed to fetch orders');
      }
      setLoading(false);
    };

    fetchOrders();
  }, [user]);

  if (loading) return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Loading...</div>;

  return (
    <div className="container" style={{maxWidth: '800px'}}>
      <h1 style={{fontSize: '2.5rem', fontWeight: 700, marginBottom: '32px'}}>Your Orders</h1>
      
      {orders.length === 0 ? (
        <div style={{textAlign: 'center', padding: '60px', color: 'var(--text-secondary)', background: 'var(--bg-card)', borderRadius: '16px'}}>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
          {orders.map(order => (
            <div key={order._id} className="glass" style={{padding: '24px', position: 'relative'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)'}}>
                <div>
                  <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px'}}>Order ID: {order._id}</p>
                  <p style={{fontSize: '0.9rem'}}>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div style={{textAlign: 'right'}}>
                  <p style={{fontWeight: 700, fontSize: '1.2rem', color: 'var(--accent-primary)', marginBottom: '4px'}}>${order.totalAmount.toFixed(2)}</p>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    backgroundColor: order.status === 'pending' ? 'rgba(234, 179, 8, 0.2)' : order.status === 'delivered' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    color: order.status === 'pending' ? '#eab308' : order.status === 'delivered' ? '#10b981' : '#6366f1'
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} style={{display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)'}}>
                    <span>{item.quantity}x • System Product</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
