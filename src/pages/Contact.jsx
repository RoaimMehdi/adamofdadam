import { useState } from 'react';
import { Send, Mail, MapPin } from 'lucide-react';
const FacebookIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>);
const InstagramIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 3000); setForm({ name: '', email: '', message: '' }); };

  return (
    <>
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Contact</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">Let's <span className="text-gradient-gold">Connect</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">We would love to hear from you. Share your thoughts, questions, or feedback.</p>
        </div>
      </section>
      <section className="py-16 bg-[#050a14]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="card-elegant p-8 reveal-left">
              <h2 className="font-display text-2xl font-bold text-white mb-6">Send a Message</h2>
              {submitted && <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-6 text-green-400 text-sm font-semibold">✅ Thank you! Your message has been sent.</div>}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div><label className="block text-sm font-semibold text-gray-400 mb-2">Your Name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#f5a623] transition-colors" /></div>
                <div><label className="block text-sm font-semibold text-gray-400 mb-2">Your Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#f5a623] transition-colors" /></div>
                <div><label className="block text-sm font-semibold text-gray-400 mb-2">Your Message</label><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what you think..." rows={5} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#f5a623] transition-colors resize-none" /></div>
                <button type="submit" className="w-full bg-[#f5a623] hover:bg-[#f7bc5c] text-[#0a1628] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#f5a623]/20 text-sm"><Send size={16} /> Send Message</button>
              </form>
            </div>
            <div className="space-y-6 reveal-right">
              <div className="card-elegant p-8">
                <h3 className="font-display text-xl font-bold text-white mb-6">Get In Touch</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@adamofdadam.com" className="flex items-center gap-3 text-gray-400 hover:text-[#f5a623] transition-colors"><div className="w-10 h-10 bg-[#f5a623]/10 rounded-xl flex items-center justify-center"><Mail size={18} className="text-[#f5a623]" /></div><div><p className="text-xs text-gray-500">Email</p><p className="text-sm font-semibold text-white">hello@adamofdadam.com</p></div></a>
                  <div className="flex items-center gap-3 text-gray-400"><div className="w-10 h-10 bg-[#f5a623]/10 rounded-xl flex items-center justify-center"><MapPin size={18} className="text-[#f5a623]" /></div><div><p className="text-xs text-gray-500">Location</p><p className="text-sm font-semibold text-white">Worldwide</p></div></div>
                </div>
              </div>
              <div className="card-elegant p-8">
                <h3 className="font-display text-xl font-bold text-white mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a href="https://facebook.com/AdamofDadam" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 hover:bg-[#f5a623]/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#f5a623] transition-all duration-300"><FacebookIcon /></a>
                  <a href="https://instagram.com/adamofdadam" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 hover:bg-[#f5a623]/20 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#f5a623] transition-all duration-300"><InstagramIcon /></a>
                </div>
              </div>
              <div className="bg-[#f5a623]/5 border border-[#f5a623]/20 rounded-2xl p-8">
                <h3 className="font-display text-xl font-bold text-white mb-3">Every Message Matters</h3>
                <p className="text-gray-400 text-sm leading-relaxed">Every message is appreciated and helps keep the story growing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
