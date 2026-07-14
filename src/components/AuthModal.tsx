'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogIn, UserPlus } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthStateChange: () => void;
}

export default function AuthModal({ isOpen, onClose, onAuthStateChange }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        setSuccessMsg('Registration successful! Please check your email for confirmation.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setSuccessMsg('Logged in successfully!');
        setTimeout(() => {
          onAuthStateChange();
          onClose();
        }, 1500);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="auth-backdrop" onClick={onClose}>
        <style jsx>{`
          .auth-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(8px);
            z-index: 1300;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .auth-box {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            width: 100%;
            max-width: 420px;
            padding: 2.5rem;
            position: relative;
            box-shadow: var(--shadow-lg);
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
            text-align: center;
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
            margin-bottom: 1rem;
          }
          .submit-btn:hover {
            background-color: var(--accent);
            color: #fff;
            transform: translateY(-2px);
          }
          .error-alert {
            color: #d9534f;
            font-size: 0.88rem;
            margin-bottom: 1rem;
            text-align: left;
          }
          .success-alert {
            color: #2e7d32;
            font-size: 0.88rem;
            margin-bottom: 1rem;
            text-align: left;
          }
          .toggle-mode {
            text-align: center;
            font-size: 0.88rem;
            color: var(--text-secondary);
          }
          .toggle-btn {
            background: transparent;
            border: none;
            color: var(--accent);
            font-weight: 600;
            cursor: pointer;
            margin-left: 0.25rem;
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="auth-box"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="close-btn" onClick={onClose} aria-label="Close authentication">
            <X size={18} />
          </button>

          <h2 className="title">{isSignUp ? 'Create Account' : 'Sign In'}</h2>

          {errorMsg && <div className="error-alert">{errorMsg}</div>}
          {successMsg && <div className="success-alert">{successMsg}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="label">Email Address</label>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {isSignUp ? <UserPlus size={18} /> : <LogIn size={18} />}
              {loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <div className="toggle-mode">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button className="toggle-btn" onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
