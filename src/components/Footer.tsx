'use client';

import Link from 'next/link';
import { FiFacebook, FiInstagram, FiTwitter, FiGithub, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-secondary)',
      padding: '60px 0 20px',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          {/* Brand Info */}
          <div>
            <h2 className="logo" style={{ marginBottom: '16px' }}>SKILLINFY STORE</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.8' }}>
              Your premium destination for high-quality electronics, fashion, and home goods. We provide the best shopping experience wrapped in a modern design.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.5rem' }}><FiFacebook /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.5rem' }}><FiInstagram /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.5rem' }}><FiTwitter /></a>
              <a href="#" style={{ color: 'var(--text-secondary)', fontSize: '1.5rem' }}><FiGithub /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: 600 }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              <li><Link href="/" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>View Products</Link></li>
              <li><Link href="/cart" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Shopping Cart</Link></li>
              <li><Link href="/orders" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Track Orders</Link></li>
              <li><Link href="/checkout" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Checkout</Link></li>
              <li><Link href="/admin" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Admin Portal</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', fontWeight: 600 }}>Stay in the Loop</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Sign up with your email to get weekly updates on our newest premium collections.</p>
            <form style={{ display: 'flex', gap: '8px' }} onSubmit={(e) => { e.preventDefault(); alert('Subscribed to newsletter!'); }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <FiMail style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="input-base" 
                  style={{ paddingLeft: '40px' }} 
                  required 
                />
              </div>
              <button type="submit" className="btn-primary" style={{ padding: '10px 16px' }}>Subscribe</button>
            </form>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem'
        }}>
          <p>&copy; {new Date().getFullYear()} Skillinfy Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
