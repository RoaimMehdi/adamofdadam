import { useState, useEffect, useRef } from 'react';
import { Rocket, Heart, Star, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import characterAdam from '../assets/images/character-adam.jpg';
import characterDad from '../assets/images/character-dad.jpg';
import bookHero from '../assets/images/book-hero.png';

const characters = [
  {
    name: 'Commander Adam',
    role: 'Main Character',
    image: characterAdam,
    icon: Rocket,
    color: '#4da6ff',
    gradient: 'from-[#4da6ff]/20 to-[#1a3a6a]/20',
    borderColor: 'border-[#4da6ff]/30',
    glowColor: 'shadow-[#4da6ff]/20',
    description: 'An imaginative young boy who becomes a brave astronaut through the power of storytelling and belief.',
    fullBio: 'Commander Adam is a young boy with an extraordinary imagination. When his father begins telling him bedtime stories, Adam transforms into the greatest astronaut the world has ever known. With courage, curiosity, and a heart full of wonder, he explores the universe beyond the stars.',
    traits: ['Brave', 'Imaginative', 'Curious', 'Determined'],
  },
  {
    name: 'Dad',
    role: 'Supporting Role',
    image: characterDad,
    icon: Heart,
    color: '#f5a623',
    gradient: 'from-[#f5a623]/20 to-[#8a5a10]/20',
    borderColor: 'border-[#f5a623]/30',
    glowColor: 'shadow-[#f5a623]/20',
    description: 'A loving father who transforms bedtime into a journey of comfort, courage, and wonder.',
    fullBio: 'Dad is the heart and soul of the story. His voice becomes the guide that takes Adam on incredible space adventures. Through his words, he instills confidence, love, and the belief that anything is possible — turning quiet bedtime moments into extraordinary journeys.',
    traits: ['Loving', 'Creative', 'Supportive', 'Wise'],
  },
];

export default function Characters() {
  const [activeCard, setActiveCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleCardClick = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a] overflow-hidden">
      {/* ======================== HERO SECTION ======================== */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Animated stars background */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 60 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.6 + 0.2,
                animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite ${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Floating planets */}
        <div className="absolute top-20 right-[10%] w-16 h-16 rounded-full bg-gradient-to-br from-[#4da6ff]/30 to-[#1a3a6a]/20 border border-[#4da6ff]/20 animate-float" />
        <div className="absolute bottom-32 left-[8%] w-10 h-10 rounded-full bg-gradient-to-br from-[#f5a623]/30 to-[#8a5a10]/20 border border-[#f5a623]/20 animate-float-delayed" />

        {/* Content */}
        <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-8 backdrop-blur-sm">
            <Sparkles size={14} className="text-[#f5a623]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5a623]">Based on a True Story</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Meet The
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] via-[#ff6b6b] to-[#4da6ff]"> Characters</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Every great adventure needs unforgettable characters. Discover the heroes of Commander Adam and the Spaceship.
          </p>

          {/* Scroll indicator */}
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll to explore</span>
            <ChevronRight size={20} className="text-[#f5a623] rotate-90" />
          </div>
        </div>
      </section>

      {/* ======================== CHARACTERS GRID ======================== */}
      <section ref={cardsRef} className="py-24 lg:py-32 relative" style={{ background: 'linear-gradient(180deg, #0a0f1a 0%, #0e1f38 100%)' }}>
        {/* Section stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Star className="absolute top-[15%] left-[5%] text-[#4da6ff]/20" size={80} />
          <Star className="absolute bottom-[20%] right-[8%] text-[#f5a623]/15" size={60} />
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {characters.map((char, index) => {
              const Icon = char.icon;
              const isActive = activeCard === index;

              return (
                <div
                  key={char.name}
                  className={`group cursor-pointer transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                  }`}
                  style={{ transitionDelay: `${index * 200 + 300}ms` }}
                  onClick={() => handleCardClick(index)}
                >
                  {/* Card */}
                  <div className={`relative overflow-hidden rounded-[28px] border transition-all duration-500 ${
                    isActive ? `${char.borderColor} shadow-2xl ${char.glowColor}` : 'border-white/5 hover:border-white/10'
                  }`}>
                    {/* Image container */}
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={char.image}
                        alt={char.name}
                        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                          isActive ? 'scale-110' : 'group-hover:scale-105'
                        }`}
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/40 to-transparent" />

                      {/* Animated particles */}
                      {isActive && (
                        <div className="absolute inset-0 pointer-events-none">
                          {Array.from({ length: 15 }).map((_, i) => (
                            <div
                              key={i}
                              className="absolute rounded-full"
                              style={{
                                width: `${Math.random() * 4 + 2}px`,
                                height: `${Math.random() * 4 + 2}px`,
                                backgroundColor: char.color,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                animation: `floatUp ${Math.random() * 2 + 1}s ease-out infinite ${Math.random() * 0.5}s`,
                                opacity: 0.6,
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {/* Role badge */}
                      <div className="absolute top-6 left-6">
                        <div className={`flex items-center gap-2 bg-[#0a1628]/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2`}>
                          <Icon size={12} style={{ color: char.color }} />
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em]" style={{ color: char.color }}>
                            {char.role}
                          </span>
                        </div>
                      </div>

                      {/* Name and description */}
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-3">{char.name}</h2>
                        <p className="text-gray-400 text-sm leading-relaxed">{char.description}</p>

                        {/* Expand indicator */}
                        <div className="flex items-center gap-2 mt-4 text-[10px] uppercase tracking-widest font-bold" style={{ color: char.color }}>
                          <span>{isActive ? 'Click to collapse' : 'Click to learn more'}</span>
                          <ChevronRight size={12} className={`transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                        </div>
                      </div>
                    </div>

                    {/* Expanded content */}
                    <div className={`transition-all duration-500 overflow-hidden ${
                      isActive ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="px-8 pb-8 pt-4 border-t border-white/5" style={{ background: `linear-gradient(180deg, ${char.color}08 0%, transparent 100%)` }}>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">{char.fullBio}</p>

                        {/* Traits */}
                        <div className="flex flex-wrap gap-2">
                          {char.traits.map((trait) => (
                            <span
                              key={trait}
                              className="inline-flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-semibold text-white/70"
                            >
                              <Sparkles size={10} style={{ color: char.color }} />
                              {trait}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Story quote */}
          <div className="mt-24 text-center">
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#f5a623]/50" />
              <Star size={16} className="text-[#f5a623]" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#f5a623]/50" />
            </div>

            <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-white/90 max-w-3xl mx-auto leading-snug mb-6">
              "Every bedtime story is a launchpad for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] to-[#4da6ff]">imagination</span>."
            </blockquote>
            <p className="text-gray-500 text-sm uppercase tracking-widest">— Commander Adam and the Spaceship</p>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book"
              className="group flex items-center gap-3 bg-gradient-to-r from-[#f5a623] to-[#e09100] text-[#0a1628] font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#f5a623]/20"
            >
              Read Their Story
              <Rocket size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/"
              className="flex items-center gap-3 bg-white/5 border border-white/10 text-white/70 font-semibold px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all duration-300 hover:border-[#f5a623]/30 hover:text-[#f5a623]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Inline CSS for custom animations */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0.6; }
          100% { transform: translateY(-100px) scale(0); opacity: 0; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite 2s; }
      `}</style>
    </div>
  );
}
