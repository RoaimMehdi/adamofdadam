import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, Compass } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ReviewCard from '../components/ReviewCard';
import authorPhoto from '../assets/images/author-photo.jpg';

const values = [
  { icon: Target, title: 'My Mission', text: 'To inspire children to believe in themselves and their dreams.' },
  { icon: Eye, title: 'My Vision', text: 'To create a world where every child loves reading and learning.' },
  { icon: Heart, title: 'My Values', text: 'Creativity, kindness, courage, and curiosity.' },
  { icon: Compass, title: 'My Journey', text: 'From a dreamer to a storyteller inspiring young minds.' },
];

export default function About() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">About</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">Adam of <span className="text-gradient-gold">Dadam</span></h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">Adam Of Dadam is a passionate storyteller dedicated to creating books that entertain, educate, and empower children.</p>
              <p className="text-gray-400 leading-relaxed mb-8">Through engaging characters and exciting adventures, his stories encourage kids to dream big, be kind, and never stop exploring.</p>
              <Link to="/bio" className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0a1628] font-bold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 text-sm">Learn More <ArrowRight size={16} /></Link>
            </div>
            <div className="flex justify-center reveal-right"><div className="relative"><div className="absolute inset-0 bg-[#f5a623]/10 rounded-[32px] transform rotate-3" /><img src={authorPhoto} alt="Adam of Dadam" className="relative rounded-[24px] w-full max-w-md object-cover aspect-[4/5] shadow-xl" /></div></div>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeader label="Who We Are" title="Our Foundation" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
            {values.map((v) => (<div key={v.title} className="card-elegant p-6 text-center hover-lift group"><div className="w-14 h-14 bg-[#f5a623]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#f5a623]/20 transition-colors"><v.icon size={24} className="text-[#f5a623]" /></div><h3 className="font-display text-lg font-bold text-white mb-2">{v.title}</h3><p className="text-gray-400 text-sm">{v.text}</p></div>))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <SectionHeader label="The Story" title="About the Author" />
          <div className="card-elegant p-8 sm:p-10 reveal">
            <p className="text-gray-400 leading-relaxed mb-4">Donald M. Cline, MD is a physician and father whose storytelling grew from comforting children during moments of fear. Inspired by his son, Adam, he created Commander Adam and the Spaceship as a celebration of imagination, connection, and belief.</p>
            <p className="text-gray-400 leading-relaxed mb-4">Illustrated by Adam himself, the book reflects a shared journey of creativity and love. Donald writes with the hope that every child feels encouraged, capable, and free to dream beyond limits.</p>
            <p className="text-gray-500 leading-relaxed">Through engaging characters and exciting adventures, his stories encourage kids to dream big, be kind, and never stop exploring.</p>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[#050a14]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <SectionHeader label="Reviews" title="Words From Readers" />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto stagger">
            {[{ text: 'This story is gentle, imaginative, and deeply moving.', author: 'Sarah L.', rating: 5 }, { text: 'A beautiful book that my child asks for every night.', author: 'Michael R.', rating: 5 }, { text: 'Commander Adam and the Spaceship is heartfelt and inspiring.', author: 'Emily T.', rating: 5 }].map((r, i) => (<ReviewCard key={i} {...r} />))}
          </div>
        </div>
      </section>
    </>
  );
}
