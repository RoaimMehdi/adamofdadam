import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Rocket, Heart } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ReviewCard from '../components/ReviewCard';
import WaveDivider from '../components/WaveDivider';
import { Planet, Rocket as RocketDeco, Ring, SaturnPlanet } from '../components/SpaceDecorations';
import heroBg from '../assets/images/hero-bg.jpg';
import bookHero from '../assets/images/book-hero.png';
import authorPhoto from '../assets/images/author-photo.jpg';
import characterAdam from '../assets/images/character-adam.jpg';
import characterDad from '../assets/images/character-dad.jpg';

const reviews = [
  { text: 'This story is gentle, imaginative, and deeply moving. It captures the magic of bedtime and the power of feeling believed in.', author: 'Sarah L.', rating: 5 },
  { text: 'A beautiful book that my child asks for every night. The message of courage and imagination truly shines.', author: 'Michael R.', rating: 5 },
  { text: 'This book speaks to both children and parents. It is warm, reassuring, and filled with wonder.', author: 'Daniel K.', rating: 5 },
  { text: 'Commander Adam and the Spaceship is heartfelt and inspiring. A perfect blend of comfort, creativity, and love.', author: 'Emily T.', rating: 5 },
];

export default function Home() {
  return (
    <>
      {/* ======================== HERO SECTION ======================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(7,15,30,0.92) 0%, rgba(11,26,48,0.85) 40%, rgba(7,15,30,0.7) 100%)' }} />
        </div>
        <div className="absolute inset-0 stars-bg pointer-events-none" />

        {/* Realistic Saturn Planet & Space Decorations */}
        <SaturnPlanet size={240} top="10%" right="4%" />
        <Planet size={45} color="#4da6ff" bottom="20%" left="4%" />
        <Planet size={28} color="#e74c8b" top="55%" right="15%" />
        <Ring top="18%" right="6%" size={70} color="#f5a623" />
        <RocketDeco top="22%" left="72%" size="4rem" opacity={0.15} rotate={-40} />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-0 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen">
            {/* Left: Text content */}
            <div className="pt-20 lg:pt-0">
              <div className="reveal delay-100">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-6 border border-[#f5a623]/20 backdrop-blur-sm">
                  <Sparkles size={14} /> The Book
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-extrabold leading-[1.05] mb-6 reveal delay-200">
                <span className="text-white block">Commander Adam</span>
                <span className="text-gradient-gold block">& The Spaceship</span>
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg reveal delay-300">
                A young boy's bedtime becomes the launch point for an unforgettable space adventure. As Adam settles into bed, his father's voice guides him into a world where imagination knows no limits. What begins as a quiet nighttime ritual transforms into a thrilling mission through space, where Adam becomes Commander Adam, the greatest astronaut in the world.
              </p>

              <div className="flex flex-wrap gap-4 reveal delay-400">
                <Link to="/book" className="btn-gold px-7 py-3.5 text-sm tracking-widest">
                  Read More <ArrowRight size={16} />
                </Link>
                <Link to="/characters" className="btn-outline px-7 py-3.5 text-sm tracking-widest">
                  Meet Characters
                </Link>
              </div>
            </div>

            {/* Right: Book + Author image */}
            <div className="relative flex justify-center lg:justify-end reveal-scale mt-6 lg:mt-0">
              <div className="relative max-w-full">
                <div className="relative z-10">
                  <div className="absolute -inset-4 bg-[#f5a623]/10 rounded-[28px] blur-xl" />
                  <img src={authorPhoto} alt="Author" className="relative w-[280px] sm:w-[340px] h-[360px] sm:h-[420px] object-cover rounded-[24px] shadow-2xl shadow-black/50 border border-white/10" />
                  <div className="absolute -bottom-3 left-4 sm:left-6 right-4 sm:right-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent rounded-b-[24px] p-4 pt-10">
                    <span className="font-display text-lg sm:text-xl text-white italic drop-shadow-lg">Adam Of Dadam</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 sm:-bottom-10 -left-4 sm:-left-20 z-20 float-animation">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-[#f5a623]/20 rounded-xl blur-lg" />
                    <img src={bookHero} alt="Commander Adam" className="relative w-[130px] sm:w-[180px] rounded-xl shadow-2xl shadow-black/60 border-2 border-white/10" />
                  </div>
                </div>
                <div className="absolute -top-6 -right-4 sm:-right-6 z-20 text-3xl sm:text-4xl opacity-40 float-animation" style={{ transform: 'rotate(-30deg)' }}>🚀</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" style={{ animation: 'float 2.5s ease-in-out infinite' }}>
          <span style={{ fontFamily: 'Inter,sans-serif', fontSize: 9, letterSpacing: '0.4em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#f5a623]/60 to-transparent" />
        </div>
      </section>

      {/* ======================== MARQUEE ======================== */}
      <section className="overflow-hidden" style={{ background: '#0b1a30', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)', padding: '20px 0' }}>
        <div className="marquee-container">
          <div className="marquee-content">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="inline-flex items-center gap-10 mx-10">
                <span style={{ fontFamily: 'Inter,sans-serif', fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: 'rgba(255,255,255,0.18)' }}>Stories That Ignite Dreams</span>
                <span style={{ color: '#f5a623', fontSize: 8, opacity: 0.6 }}>◆</span>
                <span style={{ fontFamily: 'Inter,sans-serif', fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: 'rgba(255,255,255,0.18)' }}>Imagination Knows No Limits</span>
                <span style={{ color: '#f5a623', fontSize: 8, opacity: 0.6 }}>◆</span>
                <span style={{ fontFamily: 'Inter,sans-serif', fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: 'rgba(255,255,255,0.18)' }}>Bedtime Adventures</span>
                <span style={{ color: '#f5a623', fontSize: 8, opacity: 0.6 }}>◆</span>
                <span style={{ fontFamily: 'Inter,sans-serif', fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: 'rgba(255,255,255,0.18)' }}>Commander Adam</span>
                <span style={{ color: '#f5a623', fontSize: 8, opacity: 0.6 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== AUTHOR / INTRO SECTION ======================== */}
      <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0b1a30' }}>
        <SaturnPlanet size={160} top="5%" right="2%" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Author image */}
            <div className="reveal-left">
              <div className="relative">
                <div className="absolute inset-0 bg-[#f5a623]/5 rounded-[32px] transform rotate-3" />
                <img src={authorPhoto} alt="Author" className="relative rounded-[24px] w-full max-w-md object-cover aspect-[4/5] shadow-2xl shadow-black/30 border border-white/10" />
              </div>
            </div>

            {/* Right: Text */}
            <div className="reveal-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4 border border-[#f5a623]/20">Author</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">Where Imagination <span className="text-gradient-gold">Takes Flight</span></h2>
              <p className="text-gray-400 leading-relaxed mb-4">Commander Adam and the Spaceship is more than just a story. It is an invitation into a world where curiosity leads the way and courage unlocks endless possibilities.</p>
              <p className="text-gray-400 leading-relaxed mb-4">Crafted with heart and creativity, this book captures the magic of those quiet moments before sleep, when imagination begins to wander and dreams feel limitless.</p>
              <p className="text-gray-400 leading-relaxed mb-4">What starts as a gentle bedtime reflection transforms into an extraordinary journey beyond the stars, encouraging young readers to explore, believe, and connect with the world around them.</p>
              <p className="text-gray-400 leading-relaxed mb-8">Each page is designed to spark wonder, nurture emotional growth, and inspire children to see adventure in everyday moments. This story celebrates storytelling that is meaningful, imaginative, and timeless.</p>
              <Link to="/about" className="inline-flex items-center gap-2 bg-white/5 hover:bg-[#f5a623]/10 text-white font-bold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 text-sm border border-white/10 hover:border-[#f5a623]/30 uppercase">
                Read More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="#0b1a30" to="#0e1f38" />

      {/* ======================== CHARACTERS SECTION ======================== */}
      <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0e1f38' }}>
        {/* Background stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3 + 0.1,
                animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite ${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-6 backdrop-blur-sm">
              <Sparkles size={14} className="text-[#f5a623]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5a623]">Based on a True Story</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">Meet The <span className="text-gradient-gold">Characters</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Commander Adam */}
            <div className="group reveal-left">
              <div className="relative overflow-hidden rounded-[24px] mb-6">
                <div className="absolute -inset-1 bg-gradient-to-br from-[#4da6ff]/30 to-[#1a3a6a]/30 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 group-hover:border-[#4da6ff]/30 transition-all duration-500">
                  <img src={characterAdam} alt="Commander Adam" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a30] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <Rocket size={14} className="text-[#4da6ff]" />
                      <span className="text-[10px] text-[#4da6ff] font-bold uppercase tracking-widest">Main Character</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">Commander Adam</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed text-center px-4">An imaginative young boy who becomes a brave astronaut through the power of storytelling and belief.</p>
            </div>

            {/* Dad */}
            <div className="group reveal-right">
              <div className="relative overflow-hidden rounded-[24px] mb-6">
                <div className="absolute -inset-1 bg-gradient-to-br from-[#f5a623]/30 to-[#e74c8b]/30 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
                <div className="relative overflow-hidden rounded-[24px] border border-white/10 group-hover:border-[#f5a623]/30 transition-all duration-500">
                  <img src={characterDad} alt="Dad" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a30] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <Heart size={14} className="text-[#f5a623]" />
                      <span className="text-[10px] text-[#f5a623] font-bold uppercase tracking-widest">Supporting Role</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">Dad</h3>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed text-center px-4">A loving father who transforms bedtime into a journey of comfort, courage, and wonder.</p>
            </div>
          </div>

          {/* CTA to Characters page */}
          <div className="text-center mt-12">
            <Link to="/characters" className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f5a623] to-[#e09100] text-[#0a1628] font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#f5a623]/20">
              <Sparkles size={16} />
              Meet All Characters
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <WaveDivider from="#0e1f38" to="#111d35" />

      {/* ======================== REVIEWS SECTION ======================== */}
      <section className="py-24 lg:py-32" style={{ background: '#111d35' }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeader label="Reviews" title="Words From Readers" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, idx) => (
              <ReviewCard key={idx} {...review} />
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="#111d35" to="#0b1a30" />

      {/* ======================== TRAILER ======================== */}
      <section className="py-24 lg:py-32 relative" style={{ background: '#0b1a30' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Watch" title="Book Trailer" description="Experience the adventure that begins at bedtime." />
          <div className="reveal-scale rounded-[24px] overflow-hidden shadow-2xl shadow-black/40 border border-white/5">
            <video controls poster={bookHero} className="w-full aspect-video">
              <source src="/src/assets/video/Adam-Trailer.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <WaveDivider from="#0b1a30" to="#0e1f38" />

      {/* ======================== CTA ======================== */}
      <section className="py-24 lg:py-32 relative stars-bg" style={{ background: '#0e1f38' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-6 border border-[#f5a623]/20">Available Now</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">Ready for an <span className="text-gradient-gold">Adventure</span>?</h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto text-lg">Join Commander Adam on an unforgettable journey through space.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/book" className="btn-gold px-10 py-4 text-base tracking-widest">
              Read The Book <ArrowRight size={18} />
            </Link>
            <Link to="/shop" className="btn-outline px-10 py-4 text-base tracking-widest">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Custom CSS */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>
    </>
  );
}
