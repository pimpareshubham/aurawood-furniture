'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import ProductCard, { Product } from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCatalog({ onAddToCart, onViewDetails }: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office'];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('furniture_items')
          .select('*')
          .order('name', { ascending: true });

        if (error) throw error;
        setProducts(data || []);
        setFilteredProducts(data || []);
      } catch (err: any) {
        console.error('Error fetching products:', err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  return (
    <section id="catalog" className="catalog-section" style={{ padding: '6rem 0' }}>
      <style jsx>{`
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .subtitle {
          font-family: var(--font-brand);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent);
          font-weight: 600;
          font-size: 0.85rem;
          margin-bottom: 0.8rem;
        }
        .title {
          font-size: 2.8rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        .tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3.5rem;
          flex-wrap: wrap;
        }
        .tab-btn {
          font-family: var(--font-brand);
          font-weight: 600;
          font-size: 0.95rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.6rem 1.4rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          position: relative;
          transition: var(--transition-fast);
        }
        .tab-btn:hover {
          color: var(--text-primary);
        }
        .tab-btn.active {
          color: var(--text-primary);
        }
        .active-indicator {
          position: absolute;
          bottom: 0;
          left: 1.4rem;
          right: 1.4rem;
          height: 2px;
          background-color: var(--accent);
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 2.5rem;
        }
        .loading-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 300px;
          flex-direction: column;
          gap: 1rem;
        }
        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: spin 1s linear repeat-infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
          }
          .title {
            font-size: 2.2rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="subtitle">Curated Collection</span>
          <h2 className="title">Browse Our Collections</h2>
        </div>

        <div className="tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="active-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner" />
            <p style={{ color: 'var(--text-secondary)' }}>Loading pieces...</p>
          </div>
        ) : (
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={onViewDetails}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
