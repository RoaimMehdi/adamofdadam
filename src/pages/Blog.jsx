import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import blogImg1 from '../assets/images/blog-1.png';
import blogImg2 from '../assets/images/blog-2.png';
import blogImg3 from '../assets/images/blog-3.jpg';
import blogImg4 from '../assets/images/blog-4.jpg';
import blogImg5 from '../assets/images/blog-5.png';
import blogImg6 from '../assets/images/blog-6.png';

const posts = [
  { title: 'How Commander Adam Encourages Kids to Dream Big', excerpt: 'Discover how bedtime stories inspire children.', img: blogImg1, date: 'Jan 2026', author: 'Adam of Dadam', category: 'Inspiration' },
  { title: "How Children's Book Space Stories Build Curiosity", excerpt: 'Space-themed stories ignite natural curiosity.', img: blogImg2, date: 'Feb 2026', author: 'Adam of Dadam', category: 'Education' },
  { title: 'How Storytelling Helps Children Learn About Space', excerpt: 'The power of narrative in teaching children.', img: blogImg3, date: 'Mar 2026', author: 'Adam of Dadam', category: 'Storytelling' },
  { title: "Children's Book Printing Guide For 2026", excerpt: "Everything you need to know about printing.", img: blogImg4, date: 'Apr 2026', author: 'Adam of Dadam', category: 'Publishing' },
  { title: "Children's Books About Space", excerpt: "A curated list of the best space-themed books.", img: blogImg5, date: 'May 2026', author: 'Adam of Dadam', category: 'Reviews' },
  { title: 'How to Choose the Best Bedtime Stories', excerpt: 'Tips for parents on selecting bedtime stories.', img: blogImg6, date: 'Jun 2026', author: 'Adam of Dadam', category: 'Parenting' },
];

const categories = ['All', 'Inspiration', 'Education', 'Storytelling', 'Publishing', 'Reviews', 'Parenting'];

export default function Blog() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Blog</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Stories That <span className="text-gradient-gold">Inspire</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Updates, reflections, and creative moments from Commander Adam's world.</p>
        </div>
      </section>
      <section className="py-6 bg-[#050a14] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (<button key={cat} className="px-4 py-2 rounded-full text-sm font-semibold bg-white/5 text-gray-400 hover:bg-[#f5a623]/10 hover:text-[#f5a623] transition-all duration-300">{cat}</button>))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#0a0f1a]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger">
            {posts.map((post, idx) => (
              <article key={idx} className="card-elegant overflow-hidden hover-lift group">
                <div className="aspect-video overflow-hidden img-zoom"><img src={post.img} alt={post.title} className="w-full h-full object-cover" /></div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold">{post.category}</span>
                    <span className="flex items-center gap-1 text-gray-500 text-xs"><Calendar size={12} /> {post.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-[#f5a623] transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-gray-500 text-xs"><User size={12} /> {post.author}</span>
                    <span className="text-[#f5a623] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Read More <ArrowRight size={14} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
