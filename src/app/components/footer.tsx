import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer
      className="relative z-10 border-t"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3
              className="mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '24px',
                color: 'var(--text-primary)',
              }}
            >
              Fabric Studio
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: 'var(--text-muted)',
                lineHeight: '1.7',
              }}
            >
              Curated premium fabrics from the world's finest mills. Discover textures that inspire.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontFamily: "'Roboto Mono', monospace",
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
              }}
            >
              Collections
            </h4>
            <ul className="flex flex-col gap-2.5">
              {['Silk & Satin', 'Linen', 'Wool & Cashmere', 'Cotton', 'Denim'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors hover:underline"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontFamily: "'Roboto Mono', monospace",
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
              }}
            >
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {['About Us', 'Our Mills', 'Sustainability', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors hover:underline"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontFamily: "'Roboto Mono', monospace",
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
              }}
            >
              Support
            </h4>
            <ul className="flex flex-col gap-2.5">
              {['Contact Us', 'Shipping & Returns', 'FAQ', 'Size Guide', 'Fabric Care'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors hover:underline"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: '12px',
              color: 'var(--text-muted)',
            }}
          >
            © 2026 Fabric Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors"
                style={{
                  fontFamily: "'Roboto Mono', monospace",
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
