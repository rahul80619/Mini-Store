'use client';

import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
        <h2 style={{fontSize: '2rem', marginBottom: '16px'}}>Your Cart is Empty</h2>
        <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>Looks like you haven't added anything to your cart yet.</p>
        <Link href="/" className="btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{display: 'flex', gap: '48px', alignItems: 'flex-start'}}>
      <div style={{flex: 2}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <h1 style={{fontSize: '2rem', fontWeight: 700}}>Shopping Cart</h1>
          <button onClick={clearCart} className="btn-outline" style={{padding: '8px 16px', color: 'var(--danger)', borderColor: 'var(--danger)'}}>
            Clear Cart
          </button>
        </div>
        
        <div className="glass" style={{display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px'}}>
          {items.map(item => (
            <div key={item.id} style={{display: 'flex', gap: '24px', alignItems: 'center', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)'}}>
              <img src={item.image} alt={item.name} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px'}} />
              <div style={{flex: 1}}>
                <h3 style={{fontSize: '1.2rem', marginBottom: '8px'}}>{item.name}</h3>
                <p style={{color: 'var(--accent-primary)', fontWeight: 700}}>${item.price.toFixed(2)}</p>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-secondary)', padding: '8px 16px', borderRadius: '30px'}}>
                <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} style={{background: 'transparent', color: 'var(--text-primary)'}}><FiMinus /></button>
                <span style={{fontWeight: 600, width: '20px', textAlign: 'center'}}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{background: 'transparent', color: 'var(--text-primary)'}}><FiPlus /></button>
              </div>
              <p style={{fontWeight: 700, minWidth: '80px', textAlign: 'right'}}>${(item.price * item.quantity).toFixed(2)}</p>
              <button onClick={() => removeItem(item.id)} style={{background: 'transparent', color: 'var(--danger)', fontSize: '1.2rem', marginLeft: '16px'}}>
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="glass" style={{flex: 1, padding: '32px', position: 'sticky', top: '100px'}}>
        <h2 style={{fontSize: '1.5rem', marginBottom: '24px'}}>Order Summary</h2>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)'}}>
          <span>Subtotal</span>
          <span>${totalAmount().toFixed(2)}</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '24px', color: 'var(--text-secondary)'}}>
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '24px', marginBottom: '32px', fontSize: '1.2rem', fontWeight: 700}}>
          <span>Total</span>
          <span style={{color: 'var(--accent-primary)'}}>${totalAmount().toFixed(2)}</span>
        </div>
        
        <Link href="/checkout" className="btn-primary" style={{display: 'block', textAlign: 'center', padding: '16px', fontSize: '1.1rem'}}>
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
