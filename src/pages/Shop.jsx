import { ShoppingCart, Star, Truck, Shield, Gift } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import bookShop from '../assets/images/book-shop.webp';
import bookHero from '../assets/images/book-hero.png';

const products = [
  { name: 'Commander Adam & the Spaceship', format: 'Paperback', price: '$16.96', image: bookShop, description: 'The heartfelt bedtime adventure.', features: ['Full-color illustrations', 'Softcover binding', 'Ages 3-10'] },
  { name: 'Commander Adam & the Spaceship', format: 'Hardcover', price: '$28.98', image: bookHero, description: 'The premium edition.', features: ['Full-color illustrations', 'Durable hardcover', 'Ages 3-10', 'Perfect for gifting'], badge: 'Premium' },
];

const features = [
  { icon: Truck, title: 'Fast Shipping', text: 'Free delivery worldwide' },
  { icon: Shield, title: 'Secure Payment', text: '100% secure checkout' },
  { icon: Gift, title: 'Great Quality', text: 'Premium paper & binding' },
  { icon: Star, title: 'Happy Readers', text: '5-star rated by parents' },
];

export default function Shop() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Shop</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Shop <span className="text-gradient-gold">Books</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Bring home inspiring stories that kids will love.</p>
        </div>
      </section>
      <section className="py-16 bg-[#050a14]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8 stagger">
            {products.map((product, idx) => (
              <div key={idx} className="card-elegant overflow-hidden hover-lift group">
                <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                  {product.badge && <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#f5a623] text-[#0a1628] text-xs font-bold rounded-full">{product.badge}</span>}
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs text-[#f5a623] font-semibold uppercase tracking-wider">{product.format}</span>
                  <h3 className="font-display text-xl font-bold text-white mt-1 mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  <ul className="space-y-1.5 mb-6">{product.features.map((f, i) => (<li key={i} className="flex items-center gap-2 text-gray-400 text-sm"><span className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" /> {f}</li>))}</ul>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-white">{product.price}</span>
                    <button className="flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0a1628] font-bold px-5 py-2.5 rounded-full text-sm transition-all duration-300 hover:scale-105"><ShoppingCart size={16} /> Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#0a0f1a]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {features.map((f) => (<div key={f.title} className="text-center"><div className="w-14 h-14 bg-[#f5a623]/10 rounded-2xl flex items-center justify-center mx-auto mb-3"><f.icon size={24} className="text-[#f5a623]" /></div><h4 className="font-display text-sm font-bold text-white mb-1">{f.title}</h4><p className="text-gray-500 text-xs">{f.text}</p></div>))}
          </div>
        </div>
      </section>
    </>
  );
}
