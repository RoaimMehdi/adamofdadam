import { Link } from 'react-router-dom';
import { Mail, MapPin, Heart, ArrowUp } from 'lucide-react';
import logo from '../assets/images/logo.png';

const FacebookIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>);
const InstagramIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>);

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative" style={{ background: '#070f1e' }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5"><img src={logo} alt="Adam of Dadam" className="h-14 w-auto" /></Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">Stories that inspire. Adventures that last a lifetime.</p>
            <div className="flex gap-3">
              <a href="https://facebook.com/AdamofDadam" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#f5a623]/20 flex items-center justify-center text-gray-500 hover:text-[#f5a623] transition-all duration-300"><FacebookIcon /></a>
              <a href="https://instagram.com/adamofdadam" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#f5a623]/20 flex items-center justify-center text-gray-500 hover:text-[#f5a623] transition-all duration-300"><InstagramIcon /></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[{ label: 'Home', path: '/' }, { label: 'Characters', path: '/characters' }, { label: 'About the Book', path: '/book' }, { label: 'About the Author', path: '/about' }, { label: 'Contact', path: '/contact' }, { label: 'Shop', path: '/shop' }].map((l) => (<li key={l.path}><Link to={l.path} className="text-gray-500 hover:text-[#f5a623] text-sm transition-colors duration-300">{l.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-3">
              {[{ label: 'Bio', path: '/bio' }, { label: 'Blog', path: '/blog' }, { label: 'Reading & Children', path: '/reading-and-children' }, { label: 'Press Releases', path: '/press-release' }, { label: 'Gallery', path: '/gallery' }].map((l) => (<li key={l.path}><Link to={l.path} className="text-gray-500 hover:text-[#f5a623] text-sm transition-colors duration-300">{l.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Contact</h4>
            <div className="space-y-4 mb-6">
              <a href="mailto:hello@adamofdadam.com" className="flex items-center gap-3 text-gray-500 hover:text-[#f5a623] text-sm transition-colors"><Mail size={16} /> hello@adamofdadam.com</a>
              <div className="flex items-center gap-3 text-gray-500 text-sm"><MapPin size={16} /> Worldwide</div>
            </div>
            <p className="text-white text-sm font-semibold mb-3">Stay Inspired</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#f5a623]/50 transition-colors" />
              <button className="bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0b1a30] font-bold px-4 py-2 rounded-lg text-sm transition-colors">→</button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} Adam of Dadam. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <p className="text-gray-600 text-sm flex items-center gap-1">Made with <Heart size={12} className="text-[#f5a623] fill-[#f5a623]" /> for young dreamers</p>
            <button onClick={scrollToTop} className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#f5a623]/20 flex items-center justify-center text-gray-500 hover:text-[#f5a623] transition-all duration-300"><ArrowUp size={16} /></button>
          </div>
        </div>
      </div>
    </footer>
  );
}
