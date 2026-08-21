import { Star, Quote } from 'lucide-react';

export default function ReviewCard({ text, author, rating = 5 }) {
  return (
    <div className="card-elegant p-6 hover-lift">
      <Quote size={24} className="text-[#f5a623]/30 mb-3" />
      <p className="text-gray-400 text-sm leading-relaxed mb-4 italic">"{text}"</p>
      <div className="flex items-center justify-between">
        <span className="text-white font-semibold text-sm">{author}</span>
        <div className="flex gap-0.5">{[...Array(rating)].map((_, i) => (<Star key={i} size={12} className="text-[#f5a623] fill-[#f5a623]" />))}</div>
      </div>
    </div>
  );
}
