import { Link } from 'react-router-dom';
import { Star, ExternalLink, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ReviewCard from '../components/ReviewCard';
import bookHero from '../assets/images/book-hero.png';
import { AmazonLogo, BarnesNobleLogo, EverandLogo, KoboLogo, BooktopiaLogo, IndigoLogo, BolLogo, BooksAMillionLogo, FnacLogo, SaxoLogo, BokusLogo, AgapeaLogo } from '../components/RetailerLogos';

const retailers = [
  { name: 'Amazon', url: 'https://www.amazon.com/dp/1958215521', Logo: AmazonLogo },
  { name: 'Barnes & Noble', url: 'https://www.barnesandnoble.com', Logo: BarnesNobleLogo },
  { name: 'Everand', url: 'https://www.everand.com', Logo: EverandLogo },
  { name: 'Kobo', url: 'https://www.kobo.com', Logo: KoboLogo },
  { name: 'Booktopia', url: 'https://www.booktopia.com.au', Logo: BooktopiaLogo },
  { name: 'Indigo', url: 'https://www.indigo.ca', Logo: IndigoLogo },
  { name: 'Bol.com', url: 'https://www.bol.com', Logo: BolLogo },
  { name: 'Books-A-Million', url: 'https://www.booksamillion.com', Logo: BooksAMillionLogo },
  { name: 'Fnac', url: 'https://www.fnac.com', Logo: FnacLogo },
  { name: 'Saxo', url: 'https://www.saxo.dk', Logo: SaxoLogo },
  { name: 'Bokus', url: 'https://www.bokus.com', Logo: BokusLogo },
  { name: 'Agapea', url: 'https://www.agapea.com', Logo: AgapeaLogo },
];

const reviews = [
  { text: 'This story is gentle, imaginative, and deeply moving.', author: 'Sarah L.', rating: 5 },
  { text: 'A beautiful book that my child asks for every night.', author: 'Michael R.', rating: 5 },
  { text: 'Commander Adam and the Spaceship is heartfelt and inspiring.', author: 'Emily T.', rating: 5 },
  { text: 'This book speaks to both children and parents.', author: 'Daniel K.', rating: 5 },
];

export default function Book() {
  return (
    <>
      <section className="py-24 lg:py-32" style={{ background: '#0b1a30' }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-6 border border-[#f5a623]/20">The Book</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">Commander Adam <span className="text-gradient-gold">&</span> the Spaceship</h1>
              <h2 className="font-display text-xl font-bold text-[#f5a623] mb-6">A Bedtime Story That Becomes an Adventure</h2>
              <p className="text-gray-400 leading-relaxed mb-4">Commander Adam and the Spaceship is a heartfelt children's book inspired by a true father and son story. What begins as a quiet bedtime routine gently transforms into an imaginative journey through space.</p>
              <p className="text-gray-400 leading-relaxed mb-4">Guided by his father's voice and filled with reassurance and belief, Adam explores the universe with curiosity and confidence.</p>
              <p className="text-gray-400 leading-relaxed mb-6">Illustrated by Adam himself, the story carries an authenticity that makes it both personal and deeply moving.</p>
              <ul className="space-y-3 mb-8">
                {['Encourages imagination & creativity', 'Promotes positive values & courage', 'Perfect for young readers ages 3-10'].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-gray-300 text-sm"><span className="w-5 h-5 rounded-full bg-[#f5a623]/20 flex items-center justify-center text-[#f5a623] text-[10px]">✓</span> {f}</li>
                ))}
              </ul>
              <div className="flex items-center gap-6 text-sm text-gray-500"><span className="flex items-center gap-1"><Star size={14} className="text-[#f5a623] fill-[#f5a623]" /> 5.0</span><span>Paperback & Hardcover</span><span>Ages 3-10</span></div>
            </div>
            <div className="flex justify-center reveal-right"><div className="relative"><div className="absolute inset-0 bg-[#f5a623]/10 rounded-[32px] transform rotate-3" /><img src={bookHero} alt="Book" className="relative w-full max-w-sm rounded-[24px] shadow-xl" /></div></div>
          </div>
        </div>
      </section>

      <section className="py-20" style={{ background: '#070f1e' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Watch" title="Book Trailer" />
          <div className="reveal-scale rounded-[24px] overflow-hidden shadow-xl"><video controls poster={bookHero} className="w-full aspect-video"><source src="/src/assets/video/Adam-Trailer.mp4" type="video/mp4" /></video></div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: '#0b1a30' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Available At" title="Buy The Book" description="Find Commander Adam and the Spaceship at your favorite retailer." />
          
          {/* Main Amazon CTA */}
          <div className="text-center mb-12 reveal">
            <a href="https://www.amazon.com/dp/1958215521" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#FF9900] hover:bg-[#e68a00] text-white font-bold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF9900]/30">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.44-2.186 1.44-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.7-3.182v.683zm3.186 7.705c-.209.189-.512.201-.753.074-1.056-.877-1.242-1.283-1.814-2.12-1.738 1.767-2.962 2.297-5.218 2.297-2.66 0-4.731-1.641-4.731-4.945 0-2.565 1.391-4.309 3.37-5.164 1.715-.754 4.11-.891 5.942-1.095v-.41c0-.753.058-1.642-.385-2.294-.384-.579-1.124-.82-1.775-.82-1.205 0-2.277.618-2.54 1.897-.054.285-.261.566-.549.58l-3.065-.33c-.259-.058-.547-.266-.472-.66C5.771 1.327 9.11 0 12.235 0c1.443 0 3.345.388 4.468 1.49 1.44 1.391 1.306 3.245 1.306 5.243v4.735c0 1.405.581 2.027 1.127 2.783.191.265.234.585-.007.786-.606.51-1.683 1.457-2.273 1.977l-.755-.517z"/></svg>
              Buy on Amazon
            </a>
          </div>

          {/* Retailer Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 stagger">
            {retailers.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="card-elegant p-5 flex flex-col items-center justify-center gap-3 hover-lift group text-center min-h-[120px]">
                {/* Logo */}
                <div className="h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <r.Logo />
                </div>
                {/* Name */}
                <span className="text-[10px] font-semibold text-gray-500 group-hover:text-[#f5a623] transition-colors uppercase tracking-wider">{r.name}</span>
                {/* Arrow */}
                <ExternalLink size={10} className="text-gray-700 group-hover:text-[#f5a623]/50 transition-colors" />
              </a>
            ))}
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500 reveal">
            <span className="flex items-center gap-2"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg> Free shipping on Amazon</span>
            <span className="flex items-center gap-2"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg> 12 retailers worldwide</span>
            <span className="flex items-center gap-2"><svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg> 5-star rated</span>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: '#070f1e' }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeader label="Reviews" title="What Readers Say" />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto stagger">{reviews.map((review, idx) => (<ReviewCard key={idx} {...review} />))}</div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: '#0b1a30' }}>
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <BookOpen size={48} className="text-[#f5a623] mx-auto mb-6" />
          <h2 className="font-display text-3xl font-extrabold text-white mb-4">Share The Adventure</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Give the gift of imagination.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0b1a30] font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 uppercase tracking-wide">Visit Shop <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
