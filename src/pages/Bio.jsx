import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Stethoscope, Heart, Pen } from 'lucide-react';
import authorBio from '../assets/images/author-bio.jpg';
import authorPhoto from '../assets/images/author-photo.jpg';

const milestones = [
  { icon: Stethoscope, title: 'Physician', text: 'Donald M. Cline, MD — a dedicated physician.' },
  { icon: Heart, title: 'Father', text: 'Inspired by his son Adam, who illustrated the book.' },
  { icon: Pen, title: 'Author', text: 'Created Commander Adam from bedtime stories.' },
  { icon: BookOpen, title: 'Storyteller', text: 'Crafts stories that celebrate imagination and belief.' },
];

export default function Bio() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Bio</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">Author <span className="text-gradient-gold">Bio</span></h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">Donald M. Cline, MD is a physician, father, and passionate storyteller whose journey into children's literature began with a simple act of love.</p>
              <p className="text-gray-400 leading-relaxed mb-8">Through his writing, Donald channels the warmth and wonder of those quiet nighttime moments into stories that inspire courage and creativity.</p>
              <Link to="/about" className="inline-flex items-center gap-2 text-[#f5a623] hover:text-[#f7bc5c] font-bold text-sm uppercase tracking-wider transition-colors line-reveal">Full About <ArrowRight size={16} /></Link>
            </div>
            <div className="flex justify-center reveal-right"><div className="relative"><div className="absolute inset-0 bg-[#f5a623]/10 rounded-[32px] transform rotate-3" /><img src={authorBio} alt="Author Bio" className="relative rounded-[24px] w-full max-w-md object-cover aspect-[3/4] shadow-xl" /></div></div>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {milestones.map((m) => (<div key={m.title} className="card-elegant p-6 text-center hover-lift group"><div className="w-14 h-14 bg-[#f5a623]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#f5a623]/20 transition-colors"><m.icon size={24} className="text-[#f5a623]" /></div><h3 className="font-display text-lg font-bold text-white mb-2">{m.title}</h3><p className="text-gray-400 text-sm">{m.text}</p></div>))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-10 items-start reveal">
            <div className="img-zoom rounded-[24px] overflow-hidden shadow-xl"><img src={authorPhoto} alt="Donald M. Cline, MD" className="w-full object-cover aspect-square" /></div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">Donald M. Cline, MD</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>Donald M. Cline, MD is a physician and father whose storytelling grew from comforting children during moments of fear.</p>
                <p>Inspired by his son Adam, who illustrated the book with his own acrylic artwork, the story carries an authenticity that makes it both personal and deeply moving.</p>
                <p>Donald writes with the hope that every child feels encouraged, capable, and free to dream beyond limits.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
