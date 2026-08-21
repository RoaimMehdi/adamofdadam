import { Palette, Download, Sparkles, Rocket, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import bookHero from '../assets/images/book-hero.png';
import blogImg1 from '../assets/images/blog-1.png';
import blogImg2 from '../assets/images/blog-2.png';

const activities = [
  { title: 'Color Commander Adam', description: 'Color in Commander Adam as he explores the galaxy.', icon: Rocket, difficulty: 'Easy', age: 'Ages 3-6' },
  { title: 'Design Your Spaceship', description: 'Draw and decorate your very own spaceship.', icon: Sparkles, difficulty: 'Medium', age: 'Ages 5-8' },
  { title: 'Create a Planet', description: 'Imagine a new planet nobody has ever seen.', icon: Star, difficulty: 'Creative', age: 'Ages 4-10' },
  { title: 'Illustrate a Scene', description: 'Pick your favorite scene and create your own illustration.', icon: Palette, difficulty: 'Advanced', age: 'Ages 6-10' },
];

export default function LetsDraw() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Creative Corner</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Let's <span className="text-gradient-gold">Draw!</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Explore fun activities and creative resources.</p>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Activities" title="Creative Fun for Kids" description="Download free drawing activities." />
          <div className="grid sm:grid-cols-2 gap-6 stagger">
            {activities.map((a) => (
              <div key={a.title} className="card-elegant p-6 hover-lift group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5a623]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#f5a623]/20 transition-colors"><a.icon size={22} className="text-[#f5a623]" /></div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-white mb-1">{a.title}</h3>
                    <div className="flex gap-2 mb-3"><span className="px-2 py-0.5 bg-[#f5a623]/10 text-[#f5a623] text-xs font-semibold rounded-full">{a.difficulty}</span><span className="px-2 py-0.5 bg-white/5 text-gray-500 text-xs font-semibold rounded-full">{a.age}</span></div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{a.description}</p>
                    <button className="inline-flex items-center gap-2 text-[#f5a623] hover:text-[#f7bc5c] font-semibold text-sm transition-colors"><Download size={14} /> Download Activity</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Inspiration" title="Get Inspired" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger">
            {[bookHero, blogImg1, blogImg2, bookHero].map((img, idx) => (<div key={idx} className="rounded-[16px] overflow-hidden hover-lift img-zoom"><img src={img} alt="Inspiration" className="w-full aspect-square object-cover" /></div>))}
          </div>
        </div>
      </section>
    </>
  );
}
