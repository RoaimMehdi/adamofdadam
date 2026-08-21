export default function SectionHeader({ label, title, description }) {
  return (
    <div className="text-center mb-16 reveal">
      {label && <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4 border border-[#f5a623]/20">{label}</span>}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">{title}</h2>
      {description && <p className="max-w-2xl mx-auto text-base leading-relaxed text-gray-400">{description}</p>}
    </div>
  );
}
