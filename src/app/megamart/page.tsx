'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';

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
      <span className="product-category" style={{color: 'var(--mega-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem'}}>{product.category}</span>
      <h3 className="product-title" style={{fontSize: '1.2rem', marginBottom: '8px', lineHeight: '1.3'}}>{product.name}</h3>
      <div style={{marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span className="product-price" style={{fontSize: '1.3rem', fontWeight: 'bold'}}>${product.price.toFixed(2)}</span>
        <button className="btn-primary" style={{padding: '6px 16px', fontSize: '0.9rem', borderRadius: '4px', background: 'var(--grad-megamart)'}}>View</button>
      </div>
    </div>
  </Link>
);

export default function MegaMartPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const dailyCategories = ['food', 'fruit', 'dairy', 'bakery', 'vegetable'];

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
        // Force strict isolation: Only show daily categories
        const filtered = rawProducts.filter((p: Product) => dailyCategories.includes(p.category));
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
      {catList.map((cat) => {
         const catProducts = products.filter(p => p.category === cat).slice(0, 4);
         if (catProducts.length === 0) return null;
         return (
           <section key={cat}>
             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)'}}>
               <h2 style={{fontSize: '2.5rem', textTransform: 'capitalize', fontWeight: 600}}>{cat} Aisle</h2>
               <button 
                 onClick={() => handleViewMore(cat)} 
                 style={{background: 'transparent', color: 'var(--mega-color)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.1rem'}}
               >
                 View All {cat} <FiArrowRight />
               </button>
             </div>
             <div className="product-grid">
               {catProducts.map(p => <ProductCard key={p._id} product={p} />)}
             </div>
           </section>
         )
      })}
    </div>
  );

  return (
    <div className="container">
      <Link href="/" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem'}}>
        <FiArrowLeft /> Back to Premium Store
      </Link>

      <div style={{display: 'flex', flexDirection: 'column', gap: '50px', background: 'var(--bg-card)', padding: '40px', borderRadius: '24px', position: 'relative', overflow: 'hidden', animation: 'fadeIn 0.5s ease', marginBottom: '40px'}}>
        <div style={{position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--grad-megamart)'}}></div>
        <h1 style={{fontSize: '3.5rem', letterSpacing: '1px', color: 'transparent', WebkitBackgroundClip: 'text', backgroundClip: 'text', backgroundImage: 'var(--grad-megamart)'}}>Mega Mart Essentials</h1>
        <p style={{color: 'var(--text-secondary)', fontSize: '1.2rem'}}>Your daily freshness delivered fast.</p>
      </div>

      {/* Header & Filter Controls */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', flexWrap: 'wrap', gap: '20px'}}>
        <div>
          <h2 style={{fontSize: '2rem', fontWeight: 700}}>Browse Aisles</h2>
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
            placeholder="Search groceries..."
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
            <option value="">All Groceries</option>
            {dailyCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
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
        // Mega Mart default 4 item rendering
         renderCategoryGrid(dailyCategories)
      ) : (
        // Detail/Filter view
        <div className="product-grid" style={{marginTop: '40px'}}>
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
