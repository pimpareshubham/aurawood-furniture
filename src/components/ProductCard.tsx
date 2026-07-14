'use client';

import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import Image from 'next/image';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  rating: number;
  dimensions: string;
  material: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="card"
    >
      <style jsx>{`
        .card {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
          cursor: pointer;
        }
        .card:hover {
          border-color: var(--accent);
          box-shadow: var(--shadow-md);
        }
        .image-wrapper {
          position: relative;
          height: 320px;
          width: 100%;
          overflow: hidden;
          background-color: var(--bg-secondary);
        }
        .product-image {
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .card:hover .product-image {
          transform: scale(1.08);
        }
        .category-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: var(--bg-primary);
          color: var(--text-primary);
          padding: 0.4rem 0.8rem;
          font-size: 0.75rem;
          font-family: var(--font-brand);
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          z-index: 5;
        }
        .card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }
        .title {
          font-size: 1.25rem;
          color: var(--text-primary);
          font-weight: 600;
        }
        .price {
          font-size: 1.25rem;
          color: var(--accent);
          font-weight: 700;
          font-family: var(--font-brand);
        }
        .description {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .card-footer {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.88rem;
          color: var(--text-primary);
          font-weight: 600;
        }
        .rating-icon {
          color: #ffb800;
        }
        .add-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          border: none;
          background-color: var(--text-primary);
          color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .add-btn:hover {
          background-color: var(--accent);
          color: #fff;
          transform: scale(1.05);
        }
      `}</style>

      <div className="image-wrapper" onClick={() => onViewDetails(product)}>
        <span className="category-badge">{product.category}</span>
        <div className="product-image" style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      <div className="card-body">
        <div className="card-header" onClick={() => onViewDetails(product)}>
          <h3 className="title">{product.name}</h3>
          <span className="price">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <p className="description" onClick={() => onViewDetails(product)}>
          {product.description}
        </p>

        <div className="card-footer">
          <div className="rating" onClick={() => onViewDetails(product)}>
            <Star className="rating-icon" size={16} fill="currentColor" />
            <span>{product.rating.toFixed(2)}</span>
          </div>

          <button
            className="add-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
