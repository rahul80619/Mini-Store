'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiShoppingCart } from 'react-icons/fi';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

const ProductCard = ({ product }: { product: Product }) => (
  <Link href={`/product/${product._id}`} className="product-card glass">
    <div className="product-img-wrapper" style={{background: 'var(--bg-secondary)', padding: '10px'}}>
      <img src={product.image || 'https://via.placeholder.com/300'} alt={product.name} className="product-img" style={{borderRadius: '8px'}} />
    </div>
    <div className="product-info" style={{marginTop: '16px'}}>
      <span className="product-category" style={{color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem'}}>{product.category}</span>
      <h3 className="product-title" style={{fontSize: '1.2rem', marginBottom: '8px', lineHeight: '1.3'}}>{product.name}</h3>
      <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span className="product-price" style={{fontSize: '1.3rem', fontWeight: 'bold'}}>${product.price.toFixed(2)}</span>
        <button className="btn-primary" style={{padding: '6px 16px', fontSize: '0.9rem', borderRadius: '4px'}}>View</button>
      </div>
    </div>
  </Link>
);

const CategoryAutoSlider = ({ images, title }: { images: string[], title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); // 4 seconds per slide
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <div style={{ position: 'relative', width: '100%', height: '350px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px', background: 'var(--bg-secondary)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
      {images.map((img, idx) => (
        <div 
          key={idx}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentIndex === idx ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            zIndex: currentIndex === idx ? 1 : 0
          }}
        >
          <img src={img} alt={`${title} slide ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          {/* Subtle overlay for text readability */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }}></div>
          <div style={{ position: 'absolute', bottom: '32px', left: '32px', zIndex: 2 }}>
             <span style={{ color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.9rem', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Featured Gallery</span>
             <h3 style={{ color: 'white', fontSize: '2.8rem', fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.5)', textTransform: 'capitalize', margin: 0 }}>{title}</h3>
          </div>
        </div>
      ))}
      {/* Slider Indicators */}
      <div style={{ position: 'absolute', bottom: '32px', right: '32px', display: 'flex', gap: '10px', zIndex: 10 }}>
         {images.map((_, idx) => (
            <div 
              key={idx} 
              style={{
                 width: currentIndex === idx ? '30px' : '10px', 
                 height: '10px', 
                 borderRadius: '5px', 
                 background: currentIndex === idx ? 'var(--accent-primary)' : 'rgba(255,255,255,0.4)', 
                 transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                 cursor: 'pointer'
              }} 
              onClick={() => setCurrentIndex(idx)}
            />
         ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const premiumCategories = ['electronics', 'fashion', 'home'];

  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search) qs.append('search', search);
      if (category) qs.append('category', category);
      
      const res = await fetch(`/api/products?${qs.toString()}`);
      if (res.ok) {
        const rawProducts = await res.json();
        // Force strict isolation: Only fetch/show premium categories on this page
        const filtered = rawProducts.filter((p: Product) => premiumCategories.includes(p.category));
        setProducts(filtered);
      }
    } catch (e) {
      console.error('Failed to fetch products');
    }
    setLoading(false);
  };

  const handleViewMore = (cat: string) => {
    setCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCategoryGrid = (catList: string[]) => (
    <div style={{display: 'flex', flexDirection: 'column', gap: '80px', marginTop: '40px'}}>
      {catList.map((cat, index) => {
         const catProducts = products.filter(p => p.category === cat).slice(0, 4);
         if (catProducts.length === 0) return null;
         return (
           <section key={cat}>
             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)'}}>
               <h2 style={{fontSize: '2.5rem', textTransform: 'capitalize', fontWeight: 600}}>{cat} Collection</h2>
               <button 
                 onClick={() => handleViewMore(cat)} 
                 style={{background: 'transparent', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.1rem'}}
               >
                 View More <FiArrowRight />
               </button>
             </div>
             
             {/* Dynamic Auto-Slider using ONLY Related Photos */}
             <CategoryAutoSlider images={Array.from(new Set(catProducts.map(p => p.image).filter(Boolean)))} title={cat} />

             <div className="product-grid">
               {catProducts.map(p => <ProductCard key={p._id} product={p} />)}
             </div>

             {/* Dynamic Advertisement Banners on Front Page */}
             {cat === 'electronics' && (
               <div className="glass" style={{marginTop: '80px', padding: '40px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(225, 29, 72, 0.05), rgba(139, 92, 246, 0.05))', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(225, 29, 72, 0.2)', flexDirection: 'row', flexWrap: 'wrap', gap: '24px'}}>
                 <div style={{flex: '1 1 400px'}}>
                   <span style={{color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 800}}>Limited Time Offer</span>
                   <h2 style={{fontSize: '2.5rem', marginBottom: '8px', color: 'var(--text-primary)'}}>Summer Fashion Clearance 👗</h2>
                   <p style={{color: 'var(--text-secondary)', fontSize: '1.2rem'}}>Get up to 60% off on all premium clothing. Upgrade your wardrobe with our latest exclusive collections today.</p>
                 </div>
                 <button onClick={() => handleViewMore('fashion')} className="btn-primary" style={{padding: '16px 32px', fontSize: '1.1rem', borderRadius: '30px', flexShrink: 0}}>Shop Fashion Now</button>
               </div>
             )}

             {cat === 'fashion' && (
               <div className="glass" style={{marginTop: '80px', padding: '40px', borderRadius: '24px', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(59, 130, 246, 0.05))', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(16, 185, 129, 0.2)', flexDirection: 'row', flexWrap: 'wrap', gap: '24px'}}>
                 <div style={{flex: '1 1 400px'}}>
                   <span style={{color: '#10b981', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 800}}>Home & Living</span>
                   <h2 style={{fontSize: '2.5rem', marginBottom: '8px', color: 'var(--text-primary)'}}>Transform Your Space 🛋️</h2>
                   <p style={{color: 'var(--text-secondary)', fontSize: '1.2rem'}}>Discover ultimate comfort and luxury with our newly arrived smart home appliances and minimal decor.</p>
                 </div>
                 <button onClick={() => handleViewMore('home')} className="btn-primary" style={{padding: '16px 32px', fontSize: '1.1rem', borderRadius: '30px', background: 'var(--grad-megamart)', flexShrink: 0}}>Explore Home</button>
               </div>
             )}
           </section>
         )
      })}
    </div>
  );

  return (
    <div className="container">
      {/* Promotional Mega Mart Banner directly linking the isolated section */}
      <Link href="/megamart" className="glass promo-banner">
        <div>
          <h2 className="promo-title"><FiShoppingCart /> Visit Mega Mart</h2>
          <p className="promo-desc">Shop for all your daily life essentials including fresh fruit, bakery, dairy, and veggies.</p>
        </div>
        <div className="promo-btn">Explore Now <FiArrowRight /></div>
      </Link>

      {/* Header & Filter Controls */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', flexWrap: 'wrap', gap: '20px'}}>
        <div>
          <h1 style={{fontSize: '3rem', fontWeight: 800}}>Premium Collections</h1>
          {(search || category) && (
            <p style={{color: 'var(--text-secondary)', marginTop: '8px', fontSize: '1.1rem'}}>
              Showing results {(category ? `for ${category}` : '')} {(search ? `matching "${search}"` : '')}
            </p>
          )}
        </div>
        <div style={{display: 'flex', gap: '16px'}}>
          <input
            type="text"
            className="input-base"
            placeholder="Search premium store..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{width: '250px'}}
          />
          <select 
            className="input-base" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            style={{width: '220px', textTransform: 'capitalize'}}
          >
            <option value="">All Premium Categories</option>
            {premiumCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{textAlign: 'center', padding: '100px', color: 'var(--text-secondary)', fontSize: '1.5rem'}}>Loading...</div>
      ) : products.length === 0 ? (
        <div style={{textAlign: 'center', padding: '100px', color: 'var(--text-secondary)'}}>
          <h2 style={{fontSize: '2rem', marginBottom: '24px'}}>No products found matching your criteria.</h2>
          <button className="btn-outline" onClick={() => { setSearch(''); setCategory(''); }}>Clear Filters</button>
        </div>
      ) : !search && !category ? (
        // Premium default 4 item rendering
         renderCategoryGrid(premiumCategories)
      ) : (
        // Detail/Filter view
        <div className="product-grid" style={{marginTop: '40px'}}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
