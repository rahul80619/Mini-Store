'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetails() {
  const { id } = useParams() as { id: string };
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (e) {
        console.error('Failed to fetch product');
      }
      setLoading(false);
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading) return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Loading...</div>;
  if (!product) return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Product not found</div>;

  const handleAddToCart = () => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    });
    router.push('/cart');
  };

  return (
    <div className="container" style={{display: 'flex', gap: '48px', alignItems: 'flex-start', marginTop: '40px'}}>
      <div style={{flex: 1, background: 'var(--bg-secondary)', borderRadius: '16px', overflow: 'hidden'}}>
        <img src={product.image || 'https://via.placeholder.com/600'} alt={product.name} style={{width: '100%', display: 'block'}} />
      </div>
      <div style={{flex: 1, padding: '24px 0'}}>
        <span style={{color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1.5px', fontSize: '0.9rem', fontWeight: 600}}>{product.category}</span>
        <h1 style={{fontSize: '3rem', margin: '16px 0', lineHeight: 1.1}}>{product.name}</h1>
        <p style={{fontSize: '2rem', fontWeight: 700, marginBottom: '24px'}}>${product.price.toFixed(2)}</p>
        <p style={{color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '32px', lineHeight: 1.8}}>{product.description}</p>
        
        <div style={{display: 'flex', gap: '16px', alignItems: 'center'}}>
          <button onClick={handleAddToCart} className="btn-primary" style={{padding: '16px 40px', fontSize: '1.1rem'}} disabled={product.stock === 0}>
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <span style={{color: 'var(--text-secondary)'}}>{product.stock} items available</span>
        </div>
      </div>
    </div>
  );
}
