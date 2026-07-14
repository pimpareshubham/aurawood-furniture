'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { ArrowLeft, PlusCircle, LayoutGrid } from 'lucide-react';

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Living Room');
  const [imageUrl, setImageUrl] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [material, setMaterial] = useState('');
  const [stock, setStock] = useState('10');
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'aurawood2026') {
      setIsAdmin(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Authorization Password.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description || !imageUrl) {
      setErrorMsg('Please fill in Name, Price, Description, and Image URL.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { error } = await supabase
        .from('furniture_items')
        .insert({
          name,
          description,
          price: parseFloat(price),
          category,
          image_url: imageUrl,
          rating: 4.80, // Default rating for new items
          dimensions: dimensions || 'Custom size',
          material: material || 'Premium wood',
          stock: parseInt(stock)
        });

      if (error) throw error;

      setSuccessMsg('Product added successfully to the catalog!');
      // Reset form
      setName('');
      setDescription('');
      setPrice('');
      setImageUrl('');
      setDimensions('');
      setMaterial('');
      setStock('10');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to add product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="admin-login-container">
        <style jsx>{`
          .admin-login-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: var(--bg-primary);
            padding: 2rem;
          }
          .login-card {
            background-color: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            width: 100%;
            max-width: 400px;
            padding: 3rem 2.5rem;
            box-shadow: var(--shadow-lg);
            text-align: center;
          }
          .title {
            font-size: 2rem;
            margin-bottom: 2rem;
          }
          .form-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            text-align: left;
            margin-bottom: 1.5rem;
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
            font-size: 1rem;
          }
          .input:focus {
            outline: none;
            border-color: var(--accent);
          }
          .btn {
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
            margin-bottom: 1rem;
          }
          .btn:hover {
            background-color: var(--accent);
            color: #fff;
          }
          .err {
            color: #d9534f;
            font-size: 0.88rem;
            margin-bottom: 1rem;
          }
          .back-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-secondary);
            text-decoration: none;
            font-size: 0.9rem;
          }
          .back-link:hover {
            color: var(--text-primary);
          }
        `}</style>

        <div className="login-card">
          <h1 className="title">Admin Portal</h1>
          <form onSubmit={handleAdminLogin}>
            {authError && <div className="err">{authError}</div>}
            <div className="form-group">
              <label className="label">Admin Key (aurawood2026)</label>
              <input
                type="password"
                className="input"
                placeholder="Enter password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn">Verify Access</button>
          </form>
          <Link href="/" className="back-link">
            <ArrowLeft size={16} /> Return to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      <style jsx>{`
        .admin-dashboard-container {
          min-height: 100vh;
          background-color: var(--bg-primary);
          padding: 4rem 2rem;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 800px;
          margin: 0 auto 3rem;
        }
        .title {
          font-size: 2.2rem;
        }
        .card {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          max-width: 800px;
          margin: 0 auto;
          padding: 3rem;
          box-shadow: var(--shadow-md);
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group.full {
          grid-column: span 2;
        }
        .label {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .input, .select, .textarea {
          width: 100%;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          background-color: var(--bg-primary);
          color: var(--text-primary);
          padding: 0.75rem 1rem;
          font-family: inherit;
          font-size: 0.95rem;
        }
        .input:focus, .select:focus, .textarea:focus {
          outline: none;
          border-color: var(--accent);
        }
        .textarea {
          resize: vertical;
          min-height: 120px;
        }
        .btn-submit {
          grid-column: span 2;
          height: 52px;
          background-color: var(--text-primary);
          color: var(--bg-primary);
          border: none;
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
          margin-top: 1rem;
        }
        .btn-submit:hover {
          background-color: var(--accent);
          color: #fff;
          transform: translateY(-2px);
        }
        .btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .alert-error {
          background-color: rgba(217, 83, 79, 0.1);
          color: #d9534f;
          padding: 1rem;
          border-radius: var(--radius-md);
          margin-bottom: 2rem;
          font-size: 0.9rem;
        }
        .alert-success {
          background-color: rgba(46, 125, 50, 0.1);
          color: #2e7d32;
          padding: 1rem;
          border-radius: var(--radius-md);
          margin-bottom: 2rem;
          font-size: 0.9rem;
        }
        @media (max-width: 600px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group.full {
            grid-column: span 1;
          }
          .btn-submit {
            grid-column: span 1;
          }
          .card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>

      <div className="header">
        <h1 className="title">Add New Product</h1>
        <Link href="/" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem' }}>
          <LayoutGrid size={16} /> View Store
        </Link>
      </div>

      <div className="card">
        {errorMsg && <div className="alert-error">{errorMsg}</div>}
        {successMsg && <div className="alert-success">{successMsg}</div>}

        <form onSubmit={handleAddProduct} className="form-grid">
          <div className="form-group">
            <label className="label">Product Name</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Elysian Velvet Sofa"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="label">Price ($)</label>
            <input
              type="number"
              step="0.01"
              className="input"
              placeholder="e.g. 1249.99"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="label">Category</label>
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Living Room">Living Room</option>
              <option value="Bedroom">Bedroom</option>
              <option value="Dining">Dining</option>
              <option value="Office">Office</option>
            </select>
          </div>

          <div className="form-group">
            <label className="label">Stock Quantity</label>
            <input
              type="number"
              className="input"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          <div className="form-group full">
            <label className="label">Image URL</label>
            <input
              type="url"
              className="input"
              placeholder="e.g. https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="label">Dimensions (optional)</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. 220 x 95 x 85 cm"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="label">Material (optional)</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Solid Walnut & Italian Velvet"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
            />
          </div>

          <div className="form-group full">
            <label className="label">Description</label>
            <textarea
              className="textarea"
              placeholder="Describe the styling, craftsmanship, and comfort of the piece..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            <PlusCircle size={20} />
            {loading ? 'Adding Product...' : 'Publish Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
