import { Gamepad2, Rocket, Trophy, Star, Shield } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function LetsFight() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Games</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Let's <span className="text-gradient-gold">Fight!</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Join Commander Adam on space missions!</p>
        </div>
      </section>
      <section className="py-20 bg-[#050a14]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="card-elegant overflow-hidden reveal-scale">
            <div className="aspect-video bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center relative">
              <div className="text-center z-10">
                <div className="w-24 h-24 bg-[#f5a623]/10 rounded-full flex items-center justify-center mx-auto mb-6"><Gamepad2 size={48} className="text-[#f5a623]" /></div>
                <h2 className="font-display text-2xl font-bold text-white mb-3">Space Mission Ready</h2>
                <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">Join the adventure and explore the galaxy.</p>
                <button className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0a1628] font-bold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#f5a623]/20 text-sm"><Rocket size={18} /> Start Mission</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Achievements" title="Earn Your Stars" description="Complete missions and earn badges!" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 stagger">
            {[{ icon: Rocket, title: 'First Flight', desc: 'Complete first mission' }, { icon: Star, title: 'Star Collector', desc: 'Gather 100 points' }, { icon: Shield, title: 'Galaxy Defender', desc: 'Defend a planet' }, { icon: Trophy, title: 'Commander', desc: 'Complete all missions' }].map((b) => (
              <div key={b.title} className="card-elegant p-5 text-center hover-lift group"><div className="w-14 h-14 bg-[#f5a623]/10 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#f5a623]/20 transition-colors"><b.icon size={24} className="text-[#f5a623]" /></div><h3 className="font-display text-sm font-bold text-white mb-1">{b.title}</h3><p className="text-gray-500 text-xs">{b.desc}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
