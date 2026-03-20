'use client';

import { useEffect, useState } from 'react';

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formConfig, setFormConfig] = useState<any>({ open: false, isEdit: false, data: {} });

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) setProducts(await res.json());
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const { _id, ...body } = formConfig.data;
    
    const method = formConfig.isEdit ? 'PUT' : 'POST';
    const url = formConfig.isEdit ? `/api/products/${_id}` : '/api/products';
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    setFormConfig({ open: false, isEdit: false, data: {} });
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  if (loading) return <div className="container" style={{textAlign: 'center', padding: '60px'}}>Loading...</div>;

  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
        <h1 style={{fontSize: '2rem'}}>Manage Products</h1>
        <button className="btn-primary" onClick={() => setFormConfig({ open: true, isEdit: false, data: { name: '', description: '', price: 0, category: '', image: '', stock: 0 } })}>Add Product</button>
      </div>

      {formConfig.open && (
        <div className="glass" style={{padding: '32px', marginBottom: '32px'}}>
          <h2 style={{marginBottom: '24px'}}>{formConfig.isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSave} style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
            <input required className="input-base" type="text" placeholder="Name" value={formConfig.data.name} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, name: e.target.value}})} />
            <textarea required className="input-base" rows={3} placeholder="Description" value={formConfig.data.description} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, description: e.target.value}})} />
            <div style={{display: 'flex', gap: '16px'}}>
              <input required className="input-base" type="number" step="0.01" placeholder="Price" value={formConfig.data.price} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, price: parseFloat(e.target.value)}})} />
              <input required className="input-base" type="text" placeholder="Category" value={formConfig.data.category} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, category: e.target.value}})} />
            </div>
            <div style={{display: 'flex', gap: '16px'}}>
              <input required className="input-base" type="text" placeholder="Image URL" value={formConfig.data.image} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, image: e.target.value}})} />
              <input required className="input-base" type="number" placeholder="Stock" value={formConfig.data.stock} onChange={(e) => setFormConfig({...formConfig, data: {...formConfig.data, stock: parseInt(e.target.value, 10)}})} />
            </div>
            <div style={{display: 'flex', gap: '16px', marginTop: '16px'}}>
              <button type="submit" className="btn-primary" style={{flex: 1}}>Save</button>
              <button type="button" className="btn-outline" style={{flex: 1}} onClick={() => setFormConfig({ open: false, isEdit: false, data: {} })}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', background: 'var(--bg-card)', borderRadius: '16px', overflow: 'hidden'}}>
          <thead>
            <tr style={{background: 'rgba(255,255,255,0.05)'}}>
              <th style={{padding: '16px', textAlign: 'left'}}>Name</th>
              <th style={{padding: '16px', textAlign: 'left'}}>Price</th>
              <th style={{padding: '16px', textAlign: 'left'}}>Stock</th>
              <th style={{padding: '16px', textAlign: 'left'}}>Category</th>
              <th style={{padding: '16px', textAlign: 'right'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id} style={{borderBottom: '1px solid var(--border-color)'}}>
                <td style={{padding: '16px'}}>{p.name}</td>
                <td style={{padding: '16px'}}>${p.price.toFixed(2)}</td>
                <td style={{padding: '16px', color: p.stock === 0 ? 'var(--danger)' : 'var(--text-primary)'}}>{p.stock}</td>
                <td style={{padding: '16px'}}>{p.category}</td>
                <td style={{padding: '16px', textAlign: 'right'}}>
                  <button onClick={() => setFormConfig({ open: true, isEdit: true, data: p })} style={{background: 'transparent', color: 'var(--accent-primary)', marginRight: '16px'}}>Edit</button>
                  <button onClick={() => handleDelete(p._id)} style={{background: 'transparent', color: 'var(--danger)'}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
