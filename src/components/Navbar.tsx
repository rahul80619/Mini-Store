'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { useThemeStore } from '@/store/themeStore';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiShoppingCart, FiUser, FiLogOut, FiSun, FiMoon } from 'react-icons/fi';

export default function Navbar() {
  const { items } = useCartStore();
  const { user, loadUser, setUser } = useUserStore();
  const { theme, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    loadUser();
  }, [loadUser]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link href="/" className="logo">SKILLINFY STORE</Link>
        <div className="nav-links">
          {mounted && (
            <button onClick={toggleTheme} style={{background: 'transparent', color: 'var(--text-primary)', fontSize: '1.2rem', display: 'flex'}}>
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
          )}
          <Link href="/" className="nav-item">Premium</Link>
          <Link href="/megamart" className="nav-item nav-item-mega">Mega Mart 🛒</Link>
          <Link href="/cart" className="nav-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <FiShoppingCart />
            Cart {totalItems > 0 && <span style={{backgroundColor: 'var(--accent-primary)', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem'}}>{totalItems}</span>}
          </Link>
          {user ? (
            <>
              {user.role === 'admin' && <Link href="/admin" className="nav-item">Admin</Link>}
              <Link href="/orders" className="nav-item">Orders</Link>
              <div style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-secondary)'}} onClick={handleLogout}>
                <FiLogOut /> Logout
              </div>
            </>
          ) : (
            <Link href="/login" className="nav-item" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <FiUser /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
