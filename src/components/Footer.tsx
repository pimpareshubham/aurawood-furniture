'use client';

export default function Footer() {
  return (
    <footer id="about" style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      padding: '5rem 0',
      color: 'var(--text-secondary)'
    }}>
      <style jsx>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }
        .footer-brand {
          font-family: var(--font-brand);
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text-primary);
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
        }
        .footer-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 320px;
        }
        .footer-title {
          font-family: var(--font-brand);
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .footer-link {
          text-decoration: none;
          color: var(--text-secondary);
          transition: var(--transition-fast);
          font-size: 0.95rem;
          cursor: pointer;
        }
        .footer-link:hover {
          color: var(--accent);
          padding-left: 4px;
        }
        .copyright {
          border-top: 1px solid var(--border);
          padding-top: 2rem;
          text-align: center;
          font-size: 0.88rem;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">AURAWOOD</div>
            <p className="footer-desc">
              Crafting premium, luxury furniture that defines exceptional spaces. Combining natural solid woods with rich Italian velvet upholstery.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Products</h3>
            <ul className="footer-links">
              <li><a className="footer-link">Living Room</a></li>
              <li><a className="footer-link">Bedroom</a></li>
              <li><a className="footer-link">Dining Room</a></li>
              <li><a className="footer-link">Office Spaces</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Company</h3>
            <ul className="footer-links">
              <li><a className="footer-link">Our Heritage</a></li>
              <li><a className="footer-link">Sustainability</a></li>
              <li><a className="footer-link">Press & Media</a></li>
              <li><a className="footer-link">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Support</h3>
            <ul className="footer-links">
              <li><a className="footer-link">Shipping & Returns</a></li>
              <li><a className="footer-link">Care Guide</a></li>
              <li><a className="footer-link">Warranty Information</a></li>
              <li><a className="footer-link">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="copyright">
          &copy; {new Date().getFullYear()} AuraWood. All rights reserved. Made for premium luxury living.
        </div>
      </div>
    </footer>
  );
}
