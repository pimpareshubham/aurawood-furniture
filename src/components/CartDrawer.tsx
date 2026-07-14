'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { Product } from './ProductCard';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout
}: CartDrawerProps) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="cart-backdrop" onClick={onClose}>
        <style jsx>{`
          .cart-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
            z-index: 1100;
            display: flex;
            justify-content: flex-end;
          }
          .cart-panel {
            background-color: var(--bg-card);
            border-left: 1px solid var(--border);
            width: 100%;
            max-width: 480px;
            height: 100vh;
            display: flex;
            flex-direction: column;
            box-shadow: var(--shadow-lg);
          }
          .cart-header {
            padding: 1.5rem 2rem;
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .cart-title {
            font-size: 1.4rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          .close-panel-btn {
            background: transparent;
            border: none;
            cursor: pointer;
            color: var(--text-primary);
            padding: 0.5rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: var(--transition-fast);
          }
          .close-panel-btn:hover {
            background-color: var(--bg-secondary);
          }
          .items-container {
            flex-grow: 1;
            overflow-y: auto;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 60%;
            color: var(--text-secondary);
            gap: 1rem;
          }
          .cart-item {
            display: grid;
            grid-template-columns: 80px 1fr auto;
            gap: 1rem;
            align-items: center;
            border-bottom: 1px solid var(--border);
            padding-bottom: 1.5rem;
          }
          .img-box {
            position: relative;
            height: 80px;
            width: 80px;
            border-radius: var(--radius-sm);
            overflow: hidden;
            background-color: var(--bg-secondary);
          }
          .item-details {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }
          .item-name {
            font-size: 1rem;
            font-weight: 600;
            color: var(--text-primary);
          }
          .item-price {
            font-size: 0.95rem;
            color: var(--accent);
            font-weight: 700;
          }
          .qty-actions {
            display: flex;
            align-items: center;
            border: 1px solid var(--border);
            border-radius: var(--radius-sm);
            width: fit-content;
            margin-top: 0.5rem;
          }
          .qty-btn {
            background: transparent;
            border: none;
            width: 28px;
            height: 28px;
            cursor: pointer;
            color: var(--text-primary);
            font-weight: bold;
          }
          .qty-btn:hover {
            background-color: var(--bg-secondary);
          }
          .qty-text {
            width: 30px;
            text-align: center;
            font-size: 0.85rem;
            font-weight: 600;
          }
          .del-btn {
            background: transparent;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            transition: var(--transition-fast);
            padding: 0.5rem;
            border-radius: var(--radius-sm);
          }
          .del-btn:hover {
            color: #d9534f;
            background-color: var(--bg-secondary);
          }
          .cart-footer {
            padding: 2rem;
            border-top: 1px solid var(--border);
            background-color: var(--bg-secondary);
          }
          .summary-row {
            display: flex;
            justify-content: space-between;
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
          }
          .checkout-btn {
            width: 100%;
            height: 48px;
            border: none;
            background-color: var(--text-primary);
            color: var(--bg-primary);
            border-radius: var(--radius-md);
            font-family: var(--font-brand);
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: var(--transition-smooth);
          }
          .checkout-btn:hover {
            background-color: var(--accent);
            color: #fff;
            transform: translateY(-2px);
          }
        `}</style>

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
          className="cart-panel"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="cart-header">
            <h2 className="cart-title">
              <ShoppingBag size={22} />
              Shopping Cart
            </h2>
            <button className="close-panel-btn" onClick={onClose} aria-label="Close cart">
              <X size={20} />
            </button>
          </div>

          <div className="items-container">
            {cartItems.length === 0 ? (
              <div className="empty-state">
                <ShoppingBag size={48} style={{ strokeWidth: 1 }} />
                <p>Your cart is empty</p>
                <button className="btn-secondary" style={{ padding: '0.6rem 1.2rem' }} onClick={onClose}>
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <div className="img-box">
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="80px"
                    />
                  </div>
                  <div className="item-details">
                    <span className="item-name">{item.product.name}</span>
                    <span className="item-price">${item.product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <div className="qty-actions">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                      >
                        -
                      </button>
                      <span className="qty-text">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQty(item.product.id, Math.min(item.product.stock, item.quantity + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="del-btn"
                    onClick={() => onRemoveItem(item.product.id)}
                    aria-label={`Remove ${item.product.name}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="cart-footer">
              <div className="summary-row">
                <span>Subtotal</span>
                <span style={{ color: 'var(--accent)', fontSize: '1.25rem' }}>
                  ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <button className="checkout-btn" onClick={onCheckout}>
                Proceed to Checkout
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
