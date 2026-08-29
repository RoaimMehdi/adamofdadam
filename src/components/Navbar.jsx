import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ShoppingCart, Sparkles } from 'lucide-react';
import logo from '../assets/images/logo.png';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Characters', path: '/characters' },
  { label: 'About', path: '/about', children: [
    { label: 'About The Author', path: '/about' },
    { label: 'Bio', path: '/bio' },
  ]},
  { label: 'Books', path: '/book' },
  { label: 'Stories', path: '/blog', children: [
    { label: 'Blog', path: '/blog' },
    { label: 'Reading & Children', path: '/reading-and-children' },
    { label: 'Press Releases', path: '/press-release' },
  ]},
  { label: 'Creative', path: '/gallery', children: [
    { label: 'Gallery', path: '/gallery' },
    { label: "Let's Draw", path: '/lets-draw' },
    { label: "Let's Fight", path: '/lets-fight' },
  ]},
  { label: 'Contact', path: '/contact' },
];

export default function Navbar({ onOpenStoryWindow }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <nav
        className="nav-root"
        style={{
          background: scrolled
            ? 'rgba(5,8,18,0.88)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo-link" id="nav-logo">
            <img src={logo} alt="Adam of Dadam" className="nav-logo-img" />
          </Link>

          {/* Desktop links */}
          <div className="nav-links">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="nav-item"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.path}
                  id={`nav-${item.label.toLowerCase()}`}
                  className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      size={11}
                      className="nav-chevron"
                      style={{ transform: openDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && (
                  <div className={`nav-dropdown ${openDropdown === item.label ? 'nav-dropdown-open' : ''}`}>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`nav-dropdown-item ${location.pathname === child.path ? 'nav-dropdown-item-active' : ''}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            {/* Story Window Button */}
            <button
              onClick={onOpenStoryWindow}
              id="nav-story-window-btn"
              className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#f5a623]/40 text-[#f5a623] text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(245,166,35,0.15)]"
              title="Open Story Within A Window Portal"
            >
              <Sparkles size={14} className="animate-pulse" />
              Story Window
            </button>

            {/* CTA Button */}
            <Link to="/shop" id="nav-shop-btn" className="nav-cta btn-gold px-5 py-2.5 text-[13px] uppercase tracking-widest">
              <ShoppingCart size={15} />
              Shop
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="nav-hamburger"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`nav-mobile ${isOpen ? 'nav-mobile-open' : ''}`}>
        <div className="nav-mobile-inner">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                to={item.path}
                className={`nav-mobile-link ${isActive(item.path) ? 'nav-mobile-link-active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="nav-mobile-sub">
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className={`nav-mobile-sub-link ${location.pathname === child.path ? 'nav-mobile-sub-link-active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button
            onClick={() => {
              setIsOpen(false);
              if (onOpenStoryWindow) onOpenStoryWindow();
            }}
            className="flex items-center justify-center gap-2 bg-white/10 border border-[#f5a623]/40 text-[#f5a623] font-bold px-6 py-3 rounded-xl text-sm uppercase tracking-widest mt-4"
          >
            <Sparkles size={16} /> Story Window Portal
          </button>

          <Link
            to="/shop"
            className="btn-gold px-6 py-3 text-sm uppercase tracking-widest mt-2 justify-center"
            onClick={() => setIsOpen(false)}
          >
            <ShoppingCart size={15} /> Shop
          </Link>
        </div>
      </div>


      <style>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          transition: background 0.4s ease, backdrop-filter 0.4s ease,
                      box-shadow 0.4s ease;
        }
        .nav-inner {
          max-width: 1400px; margin: 0 auto;
          padding: 0 48px;
          height: 72px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px;
        }
        @media(max-width:1023px) { .nav-inner { padding: 0 24px; } }

        /* Logo */
        .nav-logo-link { display: flex; align-items: center; flex-shrink: 0; }
        .nav-logo-img {
          height: 48px; width: auto;
          transition: transform 0.3s ease, filter 0.3s ease;
          filter: drop-shadow(0 0 0 transparent);
        }
        .nav-logo-link:hover .nav-logo-img {
          transform: scale(1.06);
          filter: drop-shadow(0 0 20px rgba(245,166,35,0.3));
        }

        /* Desktop links */
        .nav-links {
          display: none; align-items: center; gap: 2px; flex: 1;
          justify-content: center;
        }
        @media(min-width:1024px) { .nav-links { display: flex; } }

        .nav-item { position: relative; }
        .nav-link {
          display: flex; align-items: center; gap: 4px;
          padding: 8px 14px;
          font-family: 'Inter', sans-serif;
          font-size: 12px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          transition: color 0.25s ease;
          border-radius: 8px;
          white-space: nowrap;
        }
        .nav-link:hover { color: #f5a623; }
        .nav-link-active { color: #f5a623 !important; }
        .nav-chevron {
          transition: transform 0.25s cubic-bezier(0.16,1,0.3,1);
          opacity: 0.6;
        }

        /* Dropdown */
        .nav-dropdown {
          position: absolute; top: calc(100% + 8px); left: 50%;
          transform: translateX(-50%) translateY(8px);
          min-width: 210px;
          background: rgba(8,12,28,0.95);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 8px;
          backdrop-filter: blur(24px);
          box-shadow: 0 24px 56px rgba(0,0,0,0.5), 0 0 0 1px rgba(245,166,35,0.06);
          opacity: 0; pointer-events: none;
          transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.16,1,0.3,1);
        }
        .nav-dropdown-open {
          opacity: 1; pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }
        .nav-dropdown-item {
          display: block; padding: 10px 14px;
          font-size: 13px; font-weight: 500;
          border-radius: 10px;
          color: rgba(255,255,255,0.5);
          transition: all 0.2s ease;
          font-family: 'Nunito', sans-serif;
        }
        .nav-dropdown-item:hover {
          color: #f5a623; background: rgba(245,166,35,0.08);
        }
        .nav-dropdown-item-active {
          color: #f5a623; background: rgba(245,166,35,0.1);
        }

        /* CTA */
        .nav-cta { display: none; flex-shrink: 0; }
        @media(min-width:1024px) { .nav-cta { display: inline-flex; } }

        /* Hamburger */
        .nav-hamburger {
          display: flex; align-items: center; justify-content: center;
          width: 40px; height: 40px;
          border-radius: 10px;
          color: rgba(255,255,255,0.7);
          transition: all 0.2s ease;
        }
        .nav-hamburger:hover { background: rgba(255,255,255,0.08); color: #fff; }
        @media(min-width:1024px) { .nav-hamburger { display: none; } }

        /* Mobile menu */
        .nav-mobile {
          position: fixed; top: 72px; left: 0; right: 0; z-index: 49;
          background: rgba(5,8,18,0.97);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          max-height: 0; overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .nav-mobile-open { max-height: 600px; }
        @media(min-width:1024px) { .nav-mobile { display: none; } }

        .nav-mobile-inner {
          padding: 20px 24px 28px;
          display: flex; flex-direction: column; gap: 4px;
        }
        .nav-mobile-link {
          display: block; padding: 12px 16px;
          font-family: 'Inter', sans-serif;
          font-size: 14px; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.08em;
          border-radius: 12px;
          color: rgba(255,255,255,0.6);
          transition: all 0.2s ease;
        }
        .nav-mobile-link:hover, .nav-mobile-link-active {
          color: #f5a623; background: rgba(245,166,35,0.07);
        }
        .nav-mobile-sub { margin-left: 16px; margin-top: 2px; display: flex; flex-direction: column; gap: 2px; }
        .nav-mobile-sub-link {
          display: block; padding: 9px 14px;
          font-size: 13px; font-weight: 500; border-radius: 10px;
          color: rgba(255,255,255,0.38);
          transition: all 0.2s ease;
        }
        .nav-mobile-sub-link:hover, .nav-mobile-sub-link-active {
          color: #f5a623; background: rgba(245,166,35,0.06);
        }
      `}</style>
    </>
  );
}
