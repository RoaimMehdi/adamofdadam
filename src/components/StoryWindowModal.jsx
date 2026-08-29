import { useState } from 'react';
import { X, BookOpen, User, Award, ChevronLeft, ChevronRight, ShoppingBag, Sparkles, Check, Volume2, ShieldCheck } from 'lucide-react';
import bookShop from '../assets/images/book-shop.webp';
import bookHero from '../assets/images/book-hero.png';
import authorPhoto from '../assets/images/author-photo.jpg';

const STORY_PAGES = [
  {
    title: "Chapter 1: The Midnight Launch",
    excerpt: "Under a blanket of twinkling distant stars, young Commander Adam adjusted his cosmic helmet. The engine of the Starlight Explorer hummed with soft golden energy as earth faded into a peaceful blue marble behind him.",
    image: bookHero,
    caption: "Adam looking out from the observation dome into deep space."
  },
  {
    title: "Chapter 2: Friends Across the Galaxy",
    excerpt: "Guided by the glowing nebula compass, Adam navigated through a field of glittering stardust particles, discovering strange friendly creatures who sang melodies in forgotten galactic languages.",
    image: bookShop,
    caption: "The starry library ship where galactic tales are kept for dreamers."
  },
  {
    title: "Chapter 3: The Gift of Wonder",
    excerpt: "Every journey in space brought a story back home. With a heart full of courage and dreams, Adam proved that true adventures live within every reader who dares to look up at the night sky.",
    image: authorPhoto,
    caption: "Author's inspiration room where Commander Adam's adventures come alive."
  }
];

export default function StoryWindowModal({ isOpen, onClose, onSelectVoucher }) {
  const [activeTab, setActiveTab] = useState('story'); // 'story' | 'profile' | 'perks'
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isLoggedOn, setIsLoggedOn] = useState(true);
  const [customerName, setCustomerName] = useState('Commander Explorer');
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const currentPage = STORY_PAGES[currentPageIndex];

  const handleCopyVoucher = () => {
    navigator.clipboard.writeText('STORYGIFT15');
    setCopiedCode(true);
    if (onSelectVoucher) onSelectVoucher('STORYGIFT15');
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* ─────────────────────────────────────────────────────────────
         FRAMED "STORY WITHIN A WINDOW" WINDOW CONTAINER
         • Window titlebar with 🔴 🟡 🟢 controls
         • Double metallic gold & glass framing border
         • Interactive customer login state & story reader
      ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#060b17] border-2 border-[#f5a623]/40 rounded-2xl shadow-[0_0_80px_rgba(245,166,35,0.25)] flex flex-col overflow-hidden text-white">
        
        {/* WINDOW TITLE BAR */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-r from-[#0d172e] via-[#132247] to-[#0d172e] border-b border-[#f5a623]/20 select-none">
          {/* Left: Window Control Pills */}
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] hover:bg-red-600 transition-colors shadow-sm flex items-center justify-center group" title="Close Window">
              <X size={9} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
            </button>
            <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-sm" title="Minimize" />
            <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-sm" title="Expand" />
          </div>

          {/* Center: Window Title */}
          <div className="flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-wider text-[#f5a623] uppercase">
            <Sparkles size={14} className="animate-pulse" />
            <span>Story Within A Window — Customer Portal</span>
          </div>

          {/* Right: Close Action */}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        {/* WINDOW SUB-BAR: CUSTOMER STATUS & TAB SWITCHER */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-3 bg-[#0a1122] border-b border-white/5 gap-3">
          {/* Customer Logon Status Pill */}
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <span className={`w-2 h-2 rounded-full ${isLoggedOn ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
            <span>Customer Logon:</span>
            <strong className="text-[#f5a623] font-semibold">{isLoggedOn ? customerName : 'Guest Reader'}</strong>
            {isLoggedOn && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono uppercase">
                Active Member
              </span>
            )}
          </div>

          {/* Window Navigation Tabs */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setActiveTab('story')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'story'
                  ? 'bg-[#f5a623] text-[#060b17] font-bold shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen size={13} />
              Story Window
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'profile'
                  ? 'bg-[#f5a623] text-[#060b17] font-bold shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <User size={13} />
              Customer Profile
            </button>
            <button
              onClick={() => setActiveTab('perks')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'perks'
                  ? 'bg-[#f5a623] text-[#060b17] font-bold shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Award size={13} />
              VIP Perks
            </button>
          </div>
        </div>

        {/* TAB CONTENT VIEWPORT */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* ─────────────────────────────────────────────────────────────
             TAB 1: STORY WITHIN A WINDOW VIEWPORT
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'story' && (
            <div className="space-y-6">
              {/* Inner Framed Storybook Box */}
              <div className="relative rounded-2xl border border-[#f5a623]/30 bg-gradient-to-b from-[#0e172a] to-[#070d1a] p-6 sm:p-8 shadow-inner overflow-hidden">
                {/* Decorative Framed Corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#f5a623]" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#f5a623]" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#f5a623]" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#f5a623]" />

                <div className="grid md:grid-cols-2 gap-6 items-center">
                  {/* Framed Image Display */}
                  <div className="relative rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl group">
                    <img
                      src={currentPage.image}
                      alt={currentPage.title}
                      className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                      <p className="text-[11px] text-gray-300 italic">{currentPage.caption}</p>
                    </div>
                  </div>

                  {/* Story Text & Controls */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#f5a623] uppercase tracking-widest">
                        Page {currentPageIndex + 1} of {STORY_PAGES.length}
                      </span>
                      <button
                        onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                          isPlayingAudio
                            ? 'bg-[#f5a623]/20 border-[#f5a623] text-[#f5a623]'
                            : 'border-white/20 text-gray-400 hover:text-white'
                        }`}
                      >
                        <Volume2 size={12} className={isPlayingAudio ? 'animate-bounce' : ''} />
                        {isPlayingAudio ? 'Narration Playing...' : 'Listen Audio'}
                      </button>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white leading-tight">
                      {currentPage.title}
                    </h3>

                    <p className="text-gray-300 text-sm leading-relaxed font-serif">
                      "{currentPage.excerpt}"
                    </p>

                    {/* Page Switch Controls */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <button
                        disabled={currentPageIndex === 0}
                        onClick={() => setCurrentPageIndex((prev) => prev - 1)}
                        className="flex items-center gap-1 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold disabled:opacity-40 disabled:pointer-events-none transition-all"
                      >
                        <ChevronLeft size={16} /> Previous
                      </button>

                      <div className="flex gap-1.5">
                        {STORY_PAGES.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentPageIndex(idx)}
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                              currentPageIndex === idx ? 'bg-[#f5a623] w-6' : 'bg-white/20 hover:bg-white/40'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        disabled={currentPageIndex === STORY_PAGES.length - 1}
                        onClick={() => setCurrentPageIndex((prev) => prev + 1)}
                        className="flex items-center gap-1 px-4 py-2 rounded-xl bg-[#f5a623] hover:bg-[#f7bc5c] text-[#060b17] text-xs font-extrabold disabled:opacity-40 disabled:pointer-events-none transition-all"
                      >
                        Next Page <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
             TAB 2: CUSTOMER LOGON PROFILE
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#f5a623] to-[#e8a020] flex items-center justify-center text-[#060b17] text-2xl font-bold font-display shadow-lg">
                    {customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white font-display">{customerName}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">Authenticated Customer • Gold Voyager Tier</p>
                    <span className="inline-block mt-2 px-2.5 py-0.5 bg-[#f5a623]/20 border border-[#f5a623]/40 text-[#f5a623] rounded-full text-[11px] font-mono">
                      VIP ID: #ADM-88492
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {isLoggedOn ? (
                    <button
                      onClick={() => setIsLoggedOn(false)}
                      className="px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold transition-all"
                    >
                      Log Out
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsLoggedOn(true)}
                      className="px-5 py-2 rounded-xl bg-[#f5a623] hover:bg-[#f7bc5c] text-[#060b17] text-xs font-bold transition-all shadow-md"
                    >
                      Log On as Explorer
                    </button>
                  )}
                </div>
              </div>

              {/* Profile Details Grid */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <span className="text-2xl font-extrabold text-[#f5a623] font-display">12</span>
                  <p className="text-xs text-gray-400 mt-1">Stories Read</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <span className="text-2xl font-extrabold text-emerald-400 font-display">15%</span>
                  <p className="text-xs text-gray-400 mt-1">Member Discount</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center">
                  <span className="text-2xl font-extrabold text-sky-400 font-display">3</span>
                  <p className="text-xs text-gray-400 mt-1">Books Collected</p>
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
             TAB 3: VIP PERKS & SHOP VOUCHER
          ───────────────────────────────────────────────────────────── */}
          {activeTab === 'perks' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#f5a623]/20 via-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-[#f5a623]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5a623] text-[#060b17] text-xs font-extrabold uppercase">
                    <Sparkles size={12} /> Exclusive Customer Voucher
                  </span>
                  <h4 className="text-2xl font-bold text-white mt-2 font-display">15% OFF Merchandise</h4>
                  <p className="text-xs text-gray-300 mt-1">Use voucher code at checkout in our shop!</p>
                </div>

                <div className="flex items-center gap-2 bg-[#060b17] p-2 rounded-xl border border-white/10">
                  <code className="text-[#f5a623] font-mono text-sm font-bold px-3">STORYGIFT15</code>
                  <button
                    onClick={handleCopyVoucher}
                    className="flex items-center gap-1.5 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#060b17] px-4 py-2 rounded-lg text-xs font-bold transition-all"
                  >
                    {copiedCode ? <Check size={14} /> : <ShoppingBag size={14} />}
                    {copiedCode ? 'Copied!' : 'Claim & Copy'}
                  </button>
                </div>
              </div>

              {/* Badges */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center gap-3">
                  <ShieldCheck size={28} className="text-[#f5a623]" />
                  <div>
                    <h5 className="text-sm font-bold text-white">Framed Collector Badge</h5>
                    <p className="text-xs text-gray-400">Unlocked by viewing Story within a Window</p>
                  </div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center gap-3">
                  <Award size={28} className="text-emerald-400" />
                  <div>
                    <h5 className="text-sm font-bold text-white">Free Worldwide Shipping</h5>
                    <p className="text-xs text-gray-400">Applied automatically to all hardcovers</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* WINDOW FOOTER */}
        <div className="px-6 py-3 bg-[#0a1122] border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#f5a623]" />
            <span>Framed Window Engine v2.4</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-white font-medium hover:underline"
          >
            Close Story Window ✕
          </button>
        </div>

      </div>
    </div>
  );
}
