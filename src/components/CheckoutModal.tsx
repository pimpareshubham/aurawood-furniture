'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CartItem } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onSuccess: () => void;
}

export default function CheckoutModal({ isOpen, onClose, cartItems, onSuccess }: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setErrorMsg('Please provide your name and email address.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // 1. Insert order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_name: name,
          customer_email: email,
          total_price: total,
          status: 'pending'
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Insert order items
      const itemsToInsert = cartItems.map(item => ({
        order_id: orderData.id,
        item_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(itemsToInsert);

      if (itemsError) throw itemsError;

      // Successful order
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 3000);
    } catch (err: any) {
      console.error('Order checkout error:', err);
      setErrorMsg(err.message || 'Something went wrong during checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="checkout-backdrop" onClick={onClose}>
        <style jsx>{`
          .checkout-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(8px);
            z-index: 1200;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .checkout-box {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            width: 100%;
            max-width: 500px;
            padding: 2.5rem;
            position: relative;
            box-shadow: var(--shadow-lg);
            text-align: center;
          }
          .close-btn {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 1px solid var(--border);
            background-color: var(--bg-card);
            color: var(--text-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: var(--transition-smooth);
          }
          .close-btn:hover {
            background-color: var(--text-primary);
            color: var(--bg-primary);
          }
          .title {
            font-size: 1.8rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            text-align: left;
            margin-bottom: 1.25rem;
          }
          .label {
            font-size: 0.88rem;
            font-weight: 600;
            color: var(--text-secondary);
          }
          .input {
            width: 100%;
            height: 48px;
            border-radius: var(--radius-md);
            border: 1px solid var(--border);
            background-color: var(--bg-primary);
            color: var(--text-primary);
            padding: 0 1rem;
            font-family: inherit;
            font-size: 1rem;
            transition: var(--transition-fast);
          }
          .input:focus {
            outline: none;
            border-color: var(--accent);
            box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.15);
          }
          .order-summary {
            background-color: var(--bg-secondary);
            border-radius: var(--radius-md);
            padding: 1rem 1.5rem;
            margin: 1.5rem 0 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 1rem;
            font-weight: 600;
          }
          .submit-btn {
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
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
          }
          .submit-btn:hover {
            background-color: var(--accent);
            color: #fff;
            transform: translateY(-2px);
          }
          .submit-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
          .error-alert {
            color: #d9534f;
            font-size: 0.88rem;
            margin-bottom: 1rem;
            text-align: left;
          }
          .success-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem 0;
            gap: 1rem;
          }
          .success-icon {
            color: #2ecc71;
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="checkout-box"
          onClick={(e) => e.stopPropagation()}
        >
          {!success && (
            <button className="close-btn" onClick={onClose} aria-label="Close checkout">
              <X size={18} />
            </button>
          )}

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="success-container"
              >
                <CheckCircle size={64} className="success-icon" />
                <h3 style={{ fontSize: '1.6rem', fontWeight: 600 }}>Order Placed!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Thank you for shopping with AuraWood. Your handcrafted pieces will start processing shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="title">Secure Checkout</h2>

                {errorMsg && <div className="error-alert">{errorMsg}</div>}

                <div className="form-group">
                  <label className="label">Full Name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="label">Email Address</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="order-summary">
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--accent)', fontSize: '1.2rem', fontWeight: 700 }}>
                    ${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                  <ShieldCheck size={20} />
                  {loading ? 'Processing...' : 'Complete Purchase'}
                </button>
              </form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
