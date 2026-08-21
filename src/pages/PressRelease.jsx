import { Download, FileText, Image, Mail } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import authorPhoto from '../assets/images/author-photo.jpg';
import bookHero from '../assets/images/book-hero.png';
import logo from '../assets/images/logo.png';

export default function PressRelease() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Press</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Press <span className="text-gradient-gold">Release</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">When Dreams Launch Into Reality.</p>
        </div>
      </section>
      <section className="py-16 bg-[#050a14]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="card-elegant p-8 sm:p-10 reveal">
            <div className="flex items-center gap-2 mb-6"><FileText size={20} className="text-[#f5a623]" /><span className="text-sm text-[#f5a623] font-semibold">Press Release — 2026</span></div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">When Dreams Launch Into Reality</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>What began as a father's bedtime story has become a published children's book that is capturing hearts around the world.</p>
              <p>The book tells the story of a young boy named Adam whose quiet bedtime routine transforms into an imaginative journey through space.</p>
              <p>"I wanted to create something that would show my son that bedtime stories can be doorways to infinite possibility," says Donald M. Cline.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <SectionHeader label="For Media" title="Press Kit" description="Download official assets." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {[{ icon: Image, title: 'Author Photo', desc: 'High-resolution headshot', file: authorPhoto }, { icon: Image, title: 'Book Cover', desc: 'Official cover artwork', file: bookHero }, { icon: Image, title: 'Logo', desc: 'Brand logo', file: logo }].map((item, idx) => (
              <div key={idx} className="card-elegant p-6 hover-lift"><div className="w-12 h-12 bg-[#f5a623]/10 rounded-xl flex items-center justify-center mb-4"><item.icon size={22} className="text-[#f5a623]" /></div><h3 className="font-display text-lg font-bold text-white mb-1">{item.title}</h3><p className="text-gray-400 text-sm mb-4">{item.desc}</p><a href={item.file} download className="inline-flex items-center gap-2 bg-white/5 hover:bg-[#f5a623]/10 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"><Download size={14} /> Download</a></div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#050a14]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="bg-[#f5a623]/5 border border-[#f5a623]/20 rounded-[24px] p-8 text-center reveal">
            <Mail size={36} className="text-[#f5a623] mx-auto mb-4" />
            <h2 className="font-display text-2xl font-bold text-white mb-3">Media Contact</h2>
            <p className="text-gray-400 mb-4 max-w-md mx-auto">For press inquiries and review copies.</p>
            <a href="mailto:press@adamofdadam.com" className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0a1628] font-bold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 text-sm"><Mail size={16} /> press@adamofdadam.com</a>
          </div>
        </div>
      </section>
    </>
  );
}
