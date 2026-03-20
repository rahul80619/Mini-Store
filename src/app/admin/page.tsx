'use client';

import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user } = useUserStore();
  const router = useRouter();

  if (!user || user.role !== 'admin') {
    if (typeof window !== 'undefined') router.push('/');
    return null;
  }

  return (
    <div className="container" style={{maxWidth: '800px', padding: '40px 24px'}}>
      <h1 style={{fontSize: '2.5rem', fontWeight: 700, marginBottom: '32px'}}>Admin Dashboard</h1>
      
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px'}}>
        <Link href="/admin/products" className="glass" style={{padding: '32px', textAlign: 'center', transition: 'transform 0.3s'}}>
          <h2 style={{fontSize: '1.5rem', marginBottom: '16px'}}>Manage Products</h2>
          <p style={{color: 'var(--text-secondary)'}}>Add, update, delete products and adjust inventory stock.</p>
        </Link>
        
        <Link href="/admin/orders" className="glass" style={{padding: '32px', textAlign: 'center', transition: 'transform 0.3s'}}>
          <h2 style={{fontSize: '1.5rem', marginBottom: '16px'}}>Manage Orders</h2>
          <p style={{color: 'var(--text-secondary)'}}>View and manage customer orders, update order status.</p>
        </Link>
      </div>
    </div>
  );
}
