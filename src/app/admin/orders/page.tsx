'use client';

import { useEffect, useState } from 'react';

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) setOrders(await res.json());
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    await fetch(`/api/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    fetchOrders();
  };

  if (loading) return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Loading...</div>;

  return (
    <div className="container">
      <h1 style={{fontSize: '2rem', marginBottom: '32px'}}>Manage Orders</h1>

      <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
        {orders.map(o => (
          <div key={o._id} className="glass" style={{padding: '24px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px'}}>
              <div>
                <p><strong>Order ID:</strong> {o._id}</p>
                <p><strong>Customer:</strong> {o.user?.email}</p>
                <p><strong>Address:</strong> {o.shippingAddress}</p>
              </div>
              <div style={{textAlign: 'right'}}>
                <p style={{fontWeight: 700, fontSize: '1.2rem'}}>${o.totalAmount.toFixed(2)}</p>
                <select
                  value={o.status}
                  onChange={(e) => handleUpdateStatus(o._id, e.target.value)}
                  className="input-base"
                  style={{marginTop: '8px', padding: '6px 12px', minWidth: '150px'}}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
