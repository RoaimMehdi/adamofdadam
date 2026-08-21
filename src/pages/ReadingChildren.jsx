import { BookOpen, Heart, Lightbulb, Smile } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import blogImg3 from '../assets/images/blog-3.jpg';
import blogImg4 from '../assets/images/blog-4.jpg';
import blogImg5 from '../assets/images/blog-5.png';

const tips = [
  { icon: BookOpen, title: 'Read Together Daily', text: 'Make reading a shared ritual. Even 15 minutes creates lasting bonds.' },
  { icon: Lightbulb, title: 'Ask Questions', text: 'Engage your child with questions about the story.' },
  { icon: Heart, title: 'Choose Adventures', text: 'Books like Commander Adam blend comfort with adventure.' },
  { icon: Smile, title: 'Make It Fun', text: 'Use different voices for characters and act out scenes.' },
];

export default function ReadingChildren() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Reading & Children</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">The Magic of <span className="text-gradient-gold">Reading Together</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Tips, inspiration, and resources for parents.</p>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Tips for Parents" title="Encourage the Love of Reading" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {tips.map((tip) => (<div key={tip.title} className="card-elegant p-6 hover-lift group"><div className="w-12 h-12 bg-[#f5a623]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#f5a623]/20 transition-colors"><tip.icon size={22} className="text-[#f5a623]" /></div><h3 className="font-display text-lg font-bold text-white mb-2">{tip.title}</h3><p className="text-gray-400 text-sm leading-relaxed">{tip.text}</p></div>))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 gap-6 text-center reveal">
            {[{ num: '20min', label: 'Daily Reading Goal' }, { num: '1000+', label: 'Words Learned' }, { num: '85%', label: 'Better Sleep' }].map((stat) => (<div key={stat.label}><div className="text-3xl sm:text-4xl font-extrabold text-gradient-gold mb-1">{stat.num}</div><p className="text-gray-500 text-sm">{stat.label}</p></div>))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <SectionHeader label="Articles" title="Helpful Reads" />
          <div className="grid md:grid-cols-3 gap-8 stagger">
            {[{ title: "Space Stories Build Curiosity", img: blogImg3, date: 'Feb 2026' }, { title: "Storytelling & Space", img: blogImg4, date: 'Mar 2026' }, { title: "Best Bedtime Stories", img: blogImg5, date: 'Jun 2026' }].map((a, i) => (
              <div key={i} className="card-elegant overflow-hidden hover-lift group"><div className="aspect-video overflow-hidden img-zoom"><img src={a.img} alt={a.title} className="w-full h-full object-cover" /></div><div className="p-5"><span className="text-xs text-[#f5a623] font-semibold">{a.date}</span><h3 className="font-display text-lg font-bold text-white mt-1 group-hover:text-[#f5a623] transition-colors">{a.title}</h3></div></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
