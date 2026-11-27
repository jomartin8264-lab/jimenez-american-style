import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart } from '../contexts/CartContext';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import useSEO from '../hooks/useSEO';

const Catalog = () => {
  const { products } = useCart();

  useSEO({
    title: 'Catálogo de Ropa - Jiménez American Style',
    description: 'Explora nuestro catálogo en tiempo real con prendas americanas para dama, caballero, niños y accesorios exclusivos.'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [categories, setCategories] = useState(['Todos', 'Dama', 'Caballero', 'Niños', 'Accesorios', 'Otros']);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const docSnap = await getDoc(doc(db, "config", "categories"));
        if (docSnap.exists()) {
          setCategories(['Todos', ...docSnap.data().list]);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const filteredProducts = products.filter(product => {
    // Si la prenda fue registrada como exclusiva para tienda física, no mostrar en la web
    if (product.availableOnline === false) return false;

    // Si la prenda está agotada (stock <= 0 o inválido), no mostrar en la web
    const stockNum = Number(product.stock);
    if (isNaN(stockNum) || stockNum <= 0) return false;

    const q = searchTerm.toLowerCase();
    const matchesSearch = product.name?.toLowerCase().includes(q) || 
                          (product.code && product.code.toLowerCase().includes(q)) ||
                          (product.sku && product.sku.toLowerCase().includes(q));
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '100px', paddingBottom: '5rem' }}>
        <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <h1 style={{ fontFamily: 'Outfit', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              Nuestro <span className="text-accent">Catálogo</span>
            </h1>
            <p style={{ color: 'var(--color-text-light)' }}>Explora las últimas tendencias de moda americana.</p>
          </div>
          
          <div style={{ position: 'relative', maxWidth: '400px', width: '100%' }}>
            <input 
              type="text" 
              placeholder="Buscar prenda o código..." 
              className="input-field"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '3rem', borderRadius: '50px' }}
            />
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
          </div>
        </header>

        {/* FILTROS DE CATEGORÍA */}
        <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : ''}`}
              style={{ 
                padding: '0.6rem 2rem', 
                borderRadius: '50px',
                fontSize: '0.9rem',
                backgroundColor: selectedCategory === cat ? 'var(--color-secondary)' : 'var(--color-surface)',
                color: selectedCategory === cat ? '#000000' : 'var(--color-text)',
                border: selectedCategory === cat ? 'none' : '1px solid var(--color-border)',
                fontWeight: selectedCategory === cat ? '700' : '500',
                boxShadow: selectedCategory === cat ? '0 4px 12px rgba(197, 168, 92, 0.3)' : 'var(--shadow-sm)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID DE PRODUCTOS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1.5rem' }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--color-text-light)' }}>
            <p style={{ fontSize: '1.2rem' }}>No encontramos prendas que coincidan con tu búsqueda.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Catalog;
