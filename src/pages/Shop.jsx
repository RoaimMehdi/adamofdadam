import { useState, useMemo } from 'react';
import { ShoppingCart, Star, Truck, Shield, Gift, Search, X, Plus, Minus, Check, Tag, Sparkles, Filter } from 'lucide-react';
import bookShop from '../assets/images/book-shop.webp';
import bookHero from '../assets/images/book-hero.png';
import authorPhoto from '../assets/images/author-photo.jpg';

// Comprehensive Catalog of Products Sorted Alphabetically
const PRODUCTS_CATALOG = [
  {
    id: 'p1',
    name: 'Commander Adam & the Spaceship (Hardcover)',
    letter: 'C',
    category: 'Books',
    price: 28.98,
    image: bookHero,
    badge: 'Premium Edition',
    description: 'The luxury hardcover edition of the original beloved space adventure.',
    features: ['Premium hardcover binding', 'Foil stamped title', 'Autographed bookmark included', 'Perfect for gifting']
  },
  {
    id: 'p2',
    name: 'Commander Adam & the Spaceship (Paperback)',
    letter: 'C',
    category: 'Books',
    price: 16.96,
    image: bookShop,
    badge: 'Customer Favorite',
    description: 'The classic paperback bedtime adventure that started the series.',
    features: ['Vibrant color pages', 'Softcover binding', 'High-grade paper', 'Ages 3-10']
  }
];

const ALPHABET_RANGES = [
  { id: 'ALL', label: 'All Items' },
  { id: 'A-D', label: 'A – D', letters: ['A', 'B', 'C', 'D'] },
  { id: 'E-H', label: 'E – H', letters: ['E', 'F', 'G', 'H'] },
  { id: 'I-L', label: 'I – L', letters: ['I', 'J', 'K', 'L'] },
  { id: 'M-P', label: 'M – P', letters: ['M', 'N', 'O', 'P'] },
  { id: 'Q-T', label: 'Q – T', letters: ['Q', 'R', 'S', 'T'] },
  { id: 'U-Z', label: 'U – Z', letters: ['U', 'V', 'W', 'X', 'Y', 'Z'] },
];

const ALL_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const CATEGORIES = ['All Categories', 'Books', 'Apparel', 'Accessories', 'Collectibles'];

const STORE_FEATURES = [
  { icon: Truck, title: 'Fast Global Delivery', text: 'Free shipping on orders over $40' },
  { icon: Shield, title: '100% Secure Checkout', text: 'Encrypted payment processing' },
  { icon: Gift, title: 'Collector Packaging', text: 'Includes gift card & bookmarks' },
  { icon: Star, title: '5-Star Parent Rating', text: 'Over 10,000 satisfied readers' },
];

export default function Shop() {
  const [selectedRange, setSelectedRange] = useState('ALL');
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Available letters in actual catalog
  const existingLetters = useMemo(() => {
    const set = new Set(PRODUCTS_CATALOG.map((p) => p.letter));
    return set;
  }, []);

  // Filtered Products Calculation
  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOG.filter((p) => {
      // 1. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        const matchesCat = p.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }

      // 2. Category Filter
      if (selectedCategory !== 'All Categories' && p.category !== selectedCategory) {
        return false;
      }

      // 3. Specific Letter Filter (if user clicked a letter directly)
      if (selectedLetter) {
        return p.letter === selectedLetter;
      }

      // 4. Alphabet Range Tab Filter
      if (selectedRange !== 'ALL') {
        const range = ALPHABET_RANGES.find((r) => r.id === selectedRange);
        if (range && range.letters) {
          return range.letters.includes(p.letter);
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedLetter, selectedRange]);

  // Group filtered products by Letter for clear Alphabetical Headers
  const groupedProducts = useMemo(() => {
    const groups = {};
    filteredProducts.forEach((product) => {
      const letter = product.letter;
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(product);
    });
    return groups;
  }, [filteredProducts]);

  // Cart Helper functions
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

    setToastMessage(`Added "${product.name}" to your cart!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = discountApplied ? subtotal * 0.15 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const applyVoucher = (e) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === 'STORYGIFT15') {
      setDiscountApplied(true);
      setToastMessage('VIP 15% discount applied!');
      setTimeout(() => setToastMessage(null), 3000);
    } else {
      setToastMessage('Invalid voucher code. Try "STORYGIFT15"');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  return (
    <div className="bg-[#050914] text-white min-h-screen">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[999999] bg-[#f5a623] text-[#060b17] font-bold px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Cart Button */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 left-6 z-[99999] bg-gradient-to-r from-[#f5a623] to-[#e8a020] text-[#060b17] font-bold p-4 rounded-full shadow-[0_0_30px_rgba(245,166,35,0.4)] hover:scale-110 transition-all flex items-center gap-2 group"
        title="View Cart"
      >
        <ShoppingCart size={22} />
        {totalCartItems > 0 && (
          <span className="bg-[#060b17] text-[#f5a623] px-2 py-0.5 rounded-full text-xs font-extrabold">
            {totalCartItems}
          </span>
        )}
      </button>

      {/* Hero Header */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#0a1122] via-[#070c1a] to-[#050914] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#f5a623]/10 blur-[120px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f5a623]/10 border border-[#f5a623]/30 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={14} /> Official Galactic Shop
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Browse Merchandise <span className="text-gradient-gold">A – Z</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto font-serif">
            Organized alphabetical tabs for seamless browsing of books, plushies, apparel, and collector merchandise.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products by name, category, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#f5a623] transition-all text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
         ORGANIZED ALPHABETICAL TABS & FILTERING ENGINE
      ───────────────────────────────────────────────────────────── */}
      <section className="py-8 bg-[#080e1c] border-y border-white/5 sticky top-[72px] z-40 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-6">

          {/* 1. Range Tabs Bar (All, A-D, E-H, etc.) */}
          <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono uppercase tracking-wider hidden md:inline-block mr-2">
                <Tag size={13} className="inline mr-1 text-[#f5a623]" /> Alphabet Tabs:
              </span>
              {ALPHABET_RANGES.map((range) => (
                <button
                  key={range.id}
                  onClick={() => {
                    setSelectedRange(range.id);
                    setSelectedLetter(null); // reset single letter selection
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedRange === range.id && !selectedLetter
                      ? 'bg-[#f5a623] text-[#060b17] shadow-[0_0_15px_rgba(245,166,35,0.4)]'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/5'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>

            {/* Category Dropdown Filter */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Filter size={14} className="text-[#f5a623]" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white/10 border border-white/15 text-white text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:border-[#f5a623]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#080e1c] text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Quick A-Z Letter Selector Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-white/5 pt-4">
            <span className="text-[11px] text-gray-400 font-mono uppercase mr-2 hidden sm:inline">Index:</span>
            <button
              onClick={() => setSelectedLetter(null)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                selectedLetter === null
                  ? 'bg-[#f5a623]/20 border border-[#f5a623] text-[#f5a623]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              ALL
            </button>
            {ALL_LETTERS.map((letter) => {
              const hasItems = existingLetters.has(letter);
              const isSelected = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  disabled={!hasItems}
                  onClick={() => setSelectedLetter(letter)}
                  className={`w-7 h-7 rounded-lg text-xs font-mono font-extrabold flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#f5a623] text-[#060b17] shadow-md scale-110'
                      : hasItems
                      ? 'bg-white/5 text-white hover:bg-white/20 border border-white/10'
                      : 'text-white/20 cursor-not-allowed opacity-30'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
         ALPHABETICAL PRODUCTS DISPLAY SECTION
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-[#050914]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          {/* Results Summary */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
            <p className="text-sm text-gray-400 font-mono">
              Showing <strong className="text-[#f5a623] font-sans">{filteredProducts.length}</strong> merchandise items
              {selectedLetter && <span> under letter "<strong className="text-white">{selectedLetter}</strong>"</span>}
              {selectedRange !== 'ALL' && !selectedLetter && <span> in range "<strong className="text-white">{selectedRange}</strong>"</span>}
            </p>
            {(selectedLetter || selectedRange !== 'ALL' || selectedCategory !== 'All Categories' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedRange('ALL');
                  setSelectedLetter(null);
                  setSelectedCategory('All Categories');
                  setSearchQuery('');
                }}
                className="text-xs text-[#f5a623] hover:underline font-semibold flex items-center gap-1"
              >
                <X size={13} /> Reset Filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-24 bg-white/5 rounded-3xl border border-white/5">
              <Sparkles size={48} className="mx-auto text-gray-600 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Merchandise Found</h3>
              <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
                No items match your selected alphabetical filter or search terms.
              </p>
              <button
                onClick={() => {
                  setSelectedRange('ALL');
                  setSelectedLetter(null);
                  setSelectedCategory('All Categories');
                  setSearchQuery('');
                }}
                className="px-6 py-2.5 bg-[#f5a623] text-[#060b17] font-bold rounded-xl text-xs uppercase tracking-wider"
              >
                Show All Merchandise
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {Object.keys(groupedProducts).sort().map((letter) => (
                <div key={letter} className="space-y-6">
                  
                  {/* Alphabetical Section Badge Header */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f5a623] to-[#e8a020] text-[#060b17] font-display font-black text-xl flex items-center justify-center shadow-lg">
                      {letter}
                    </div>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-[#f5a623]/40 via-white/10 to-transparent" />
                    <span className="text-xs text-gray-500 font-mono">
                      {groupedProducts[letter].length} Item{groupedProducts[letter].length > 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Grid of Products in Section */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupedProducts[letter].map((product) => (
                      <div
                        key={product.id}
                        className="bg-[#0b1222] border border-white/10 rounded-2xl overflow-hidden hover:border-[#f5a623]/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col group"
                      >
                        {/* Product Image & Badge */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
                          {product.badge && (
                            <span className="absolute top-3 left-3 z-10 px-3 py-1 bg-[#f5a623] text-[#060b17] text-[11px] font-extrabold rounded-full shadow-md">
                              {product.badge}
                            </span>
                          )}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-[#f5a623] font-semibold uppercase tracking-wider">
                                {product.category}
                              </span>
                              <span className="font-mono text-gray-500">A-Z Index: {product.letter}</span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-white group-hover:text-[#f5a623] transition-colors leading-snug">
                              {product.name}
                            </h3>

                            <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                              {product.description}
                            </p>

                            {/* Features list */}
                            <ul className="mt-3 space-y-1">
                              {product.features.map((feat, i) => (
                                <li key={i} className="flex items-center gap-1.5 text-gray-400 text-[11px]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" />
                                  {feat}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Price & Add to Cart Button */}
                          <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <div>
                              <span className="text-xs text-gray-500 block">Price</span>
                              <span className="text-xl font-extrabold text-white font-display">
                                ${product.price.toFixed(2)}
                              </span>
                            </div>

                            <button
                              onClick={() => addToCart(product)}
                              className="flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#060b17] font-bold px-4 py-2.5 rounded-xl text-xs transition-all duration-300 hover:scale-105 shadow-md"
                            >
                              <ShoppingCart size={15} /> Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Features Bar */}
      <section className="py-16 bg-[#080e1c] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STORE_FEATURES.map((f) => (
              <div key={f.title} className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-12 h-12 bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-xl flex items-center justify-center mx-auto mb-3 text-[#f5a623]">
                  <f.icon size={22} />
                </div>
                <h4 className="font-display text-sm font-bold text-white mb-1">{f.title}</h4>
                <p className="text-gray-400 text-xs">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
         SHOPPING CART DRAWER MODAL
      ───────────────────────────────────────────────────────────── */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[999999] flex justify-end bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#060b17] border-l border-[#f5a623]/30 text-white flex flex-col h-full shadow-2xl">
            
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a1122]">
              <div className="flex items-center gap-2">
                <ShoppingCart size={20} className="text-[#f5a623]" />
                <h3 className="font-display text-lg font-bold">Your Galactic Cart</h3>
                <span className="bg-[#f5a623]/20 border border-[#f5a623]/40 text-[#f5a623] text-xs font-mono font-bold px-2 py-0.5 rounded-full">
                  {totalCartItems}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-gray-400 space-y-3">
                  <ShoppingCart size={48} className="mx-auto opacity-30" />
                  <p className="text-sm">Your shopping cart is currently empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2 bg-[#f5a623] text-[#060b17] font-bold rounded-xl text-xs uppercase"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg border border-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                      <p className="text-xs text-[#f5a623] font-semibold mt-0.5">
                        ${item.price.toFixed(2)}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-mono font-bold">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-white">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0a1122] space-y-4">
                {/* Voucher Code Form */}
                <form onSubmit={applyVoucher} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Voucher (e.g. STORYGIFT15)"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono placeholder-gray-500 focus:outline-none focus:border-[#f5a623]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-[#f5a623] font-bold text-xs rounded-xl border border-[#f5a623]/30"
                  >
                    Apply
                  </button>
                </form>

                {/* Subtotals */}
                <div className="space-y-1.5 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>VIP Voucher Discount (15%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="text-emerald-400 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10 font-display">
                    <span>Total Amount</span>
                    <span className="text-[#f5a623]">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => {
                    alert('✨ Thank you for ordering! Your merchandise package is being prepared for space launch!');
                    setCart([]);
                    setIsCartOpen(false);
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#f5a623] to-[#e8a020] hover:from-[#f7bc5c] hover:to-[#f5a623] text-[#060b17] font-extrabold rounded-xl text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
                >
                  <Check size={16} /> Complete Checkout
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
