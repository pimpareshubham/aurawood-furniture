'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, Minimize2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { Product } from './ProductCard';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="backdrop">
        <style jsx>{`
          .backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(8px);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .modal-box {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            width: 100%;
            max-width: 1000px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            box-shadow: var(--shadow-lg);
            display: grid;
            grid-template-columns: 1.1fr 1fr;
          }
          .image-side {
            position: relative;
            height: 100%;
            min-height: 450px;
            background-color: var(--bg-secondary);
          }
          .content-side {
            padding: 3rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .close-btn {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 1px solid var(--border);
            background-color: var(--bg-card);
            color: var(--text-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 10;
            transition: var(--transition-smooth);
          }
          .close-btn:hover {
            background-color: var(--text-primary);
            color: var(--bg-primary);
            transform: rotate(90deg);
          }
          .category {
            font-family: var(--font-brand);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--accent);
            font-weight: 600;
            font-size: 0.8rem;
            margin-bottom: 0.8rem;
          }
          .name {
            font-size: 2.2rem;
            font-weight: 500;
            color: var(--text-primary);
            margin-bottom: 1rem;
            line-height: 1.2;
          }
          .rating-row {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
          }
          .rating-icon {
            color: #ffb800;
          }
          .price {
            font-size: 2rem;
            font-weight: 700;
            color: var(--accent);
            font-family: var(--font-brand);
            margin-bottom: 1.5rem;
          }
          .desc {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.6;
            margin-bottom: 2rem;
          }
          .meta-table {
            border-top: 1px solid var(--border);
            border-bottom: 1px solid var(--border);
            padding: 1rem 0;
            margin-bottom: 2rem;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            font-size: 0.88rem;
          }
          .meta-row {
            display: flex;
            justify-content: space-between;
          }
          .meta-label {
            color: var(--text-secondary);
            font-weight: 500;
          }
          .meta-val {
            color: var(--text-primary);
            font-weight: 600;
          }
          .action-row {
            display: flex;
            gap: 1rem;
            align-items: center;
          }
          .quantity-selector {
            display: flex;
            align-items: center;
            border: 1px solid var(--border);
            border-radius: var(--radius-md);
            overflow: hidden;
            height: 48px;
          }
          .qty-btn {
            background-color: transparent;
            border: none;
            width: 40px;
            height: 100%;
            cursor: pointer;
            color: var(--text-primary);
            font-size: 1.2rem;
            transition: var(--transition-fast);
          }
          .qty-btn:hover {
            background-color: var(--bg-secondary);
          }
          .qty-val {
            width: 40px;
            text-align: center;
            font-weight: 600;
          }
          .add-to-cart-btn {
            flex-grow: 1;
            height: 48px;
            border-radius: var(--radius-md);
            border: none;
            background-color: var(--text-primary);
            color: var(--bg-primary);
            font-family: var(--font-brand);
            font-weight: 600;
            font-size: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            cursor: pointer;
            transition: var(--transition-smooth);
          }
          .add-to-cart-btn:hover {
            background-color: var(--accent);
            color: #fff;
            transform: translateY(-2px);
          }
          @media (max-width: 900px) {
            .modal-box {
              grid-template-columns: 1fr;
              max-height: 95vh;
            }
            .image-side {
              height: 300px;
              min-height: auto;
            }
            .content-side {
              padding: 2rem;
            }
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="modal-box"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="close-btn" onClick={onClose} aria-label="Close details">
            <X size={20} />
          </button>

          <div className="image-side">
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>

          <div className="content-side">
            <span className="category">{product.category}</span>
            <h2 className="name">{product.name}</h2>

            <div className="rating-row">
              <Star className="rating-icon" size={18} fill="currentColor" />
              <span style={{ fontWeight: 600 }}>{product.rating.toFixed(2)}</span>
              <span style={{ color: 'var(--text-secondary)' }}>• Verified Item</span>
            </div>

            <div className="price">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>

            <p className="desc">{product.description}</p>

            <div className="meta-table">
              <div className="meta-row">
                <span className="meta-label">Dimensions</span>
                <span className="meta-val">{product.dimensions}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Material</span>
                <span className="meta-val">{product.material}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">Stock Status</span>
                <span className="meta-val" style={{ color: product.stock > 3 ? 'inherit' : '#d9534f' }}>
                  {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}
                </span>
              </div>
            </div>

            <div className="action-row">
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="qty-val">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              <button
                className="add-to-cart-btn"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                disabled={product.stock <= 0}
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
