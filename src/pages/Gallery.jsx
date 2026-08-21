import { useState, useEffect, useRef } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

// Import Artwork images
import art1 from '../assets/images/gallery/artwork/FB_IMG_1772492667136.jpg';
import art2 from '../assets/images/gallery/artwork/FB_IMG_1772492740476.jpg';
import art3 from '../assets/images/gallery/artwork/FB_IMG_1772732771981.jpg';
import art4 from '../assets/images/gallery/artwork/FB_IMG_1772735089898.jpg';
import art5 from '../assets/images/gallery/artwork/FB_IMG_1772735097526.jpg';
import art6 from '../assets/images/gallery/artwork/FB_IMG_1772735298899.jpg';
import art7 from '../assets/images/gallery/artwork/FB_IMG_1772735378206.jpg';
import art8 from '../assets/images/gallery/artwork/FB_IMG_1772735388335.jpg';
import art9 from '../assets/images/gallery/artwork/FB_IMG_1772735423300.jpg';
import art10 from '../assets/images/gallery/artwork/FB_IMG_1772735436038.jpg';
import art11 from '../assets/images/gallery/artwork/FB_IMG_1772735616638.jpg';
import art12 from '../assets/images/gallery/artwork/FB_IMG_1772735635914.jpg';
import art13 from '../assets/images/gallery/artwork/FB_IMG_1772735650171.jpg';
import art14 from '../assets/images/gallery/artwork/FB_IMG_1772735673475.jpg';
import art15 from '../assets/images/gallery/artwork/FB_IMG_1772735687349.jpg';
import art16 from '../assets/images/gallery/artwork/FB_IMG_1772735698354.jpg';
import art17 from '../assets/images/gallery/artwork/FB_IMG_1772735711517.jpg';
import art18 from '../assets/images/gallery/artwork/FB_IMG_1772735737014.jpg';
import art19 from '../assets/images/gallery/artwork/FB_IMG_1772735745818.jpg';
import art20 from '../assets/images/gallery/artwork/FB_IMG_1772735761784.jpg';
import art21 from '../assets/images/gallery/artwork/FB_IMG_1772735767858.jpg';
import art22 from '../assets/images/gallery/artwork/FB_IMG_1772735955363.jpg';
import art23 from '../assets/images/gallery/artwork/img_10_1772491873583.jpg';
import art24 from '../assets/images/gallery/artwork/img_11_1772491879489.jpg';
import art25 from '../assets/images/gallery/artwork/img_13_1772491470850.jpg';
import art26 from '../assets/images/gallery/artwork/img_13_1772491920417.jpg';
import art27 from '../assets/images/gallery/artwork/img_14_1772492065477.jpg';
import art28 from '../assets/images/gallery/artwork/img_15_1772491494196.jpg';
import art29 from '../assets/images/gallery/artwork/img_16_1772491501275.jpg';
import art30 from '../assets/images/gallery/artwork/img_16_1772492080019.jpg';
import art31 from '../assets/images/gallery/artwork/img_17_1772491516759.jpg';
import art32 from '../assets/images/gallery/artwork/img_17_1772492087674.jpg';
import art33 from '../assets/images/gallery/artwork/img_18_1772492222396.jpg';
import art34 from '../assets/images/gallery/artwork/img_2_1772491299746.jpg';
import art35 from '../assets/images/gallery/artwork/img_5_1772491816322.jpg';
import art36 from '../assets/images/gallery/artwork/img_6_1772491822651.jpg';
import art37 from '../assets/images/gallery/artwork/img_8_1772491845240.jpg';
import art38 from '../assets/images/gallery/artwork/img_9_1772491867295.jpg';
import art39 from '../assets/images/gallery/artwork/Resized_20260304_092209.jpeg';
import art40 from '../assets/images/gallery/artwork/Resized_Screenshot_20260304_092255_Messages.jpeg';
import art41 from '../assets/images/gallery/artwork/Resized_Screenshot_20260304_092323_Messages.jpeg';
import art42 from '../assets/images/gallery/artwork/Screenshot_20260305_123636_Facebook.jpg';
import art43 from '../assets/images/gallery/artwork/Screenshot_20260305_124307_Gallery.jpg';

// Import Adam images
import adam1 from '../assets/images/gallery/adam/FB_IMG_1772493094833.jpg';
import adam2 from '../assets/images/gallery/adam/FB_IMG_1772732415235.jpg';
import adam3 from '../assets/images/gallery/adam/FB_IMG_1772732449887.jpg';
import adam4 from '../assets/images/gallery/adam/FB_IMG_1772732455193.jpg';
import adam5 from '../assets/images/gallery/adam/FB_IMG_1772732458703.jpg';
import adam6 from '../assets/images/gallery/adam/FB_IMG_1772732461850.jpg';
import adam7 from '../assets/images/gallery/adam/FB_IMG_1772732494044.jpg';
import adam8 from '../assets/images/gallery/adam/FB_IMG_1772732506594.jpg';
import adam9 from '../assets/images/gallery/adam/FB_IMG_1772732531187.jpg';
import adam10 from '../assets/images/gallery/adam/FB_IMG_1772732537747.jpg';
import adam11 from '../assets/images/gallery/adam/FB_IMG_1772732558499.jpg';
import adam12 from '../assets/images/gallery/adam/FB_IMG_1772732706772.jpg';
import adam13 from '../assets/images/gallery/adam/FB_IMG_1772732730446.jpg';
import adam14 from '../assets/images/gallery/adam/FB_IMG_1772732741509.jpg';
import adam15 from '../assets/images/gallery/adam/FB_IMG_1772732753935.jpg';
import adam16 from '../assets/images/gallery/adam/FB_IMG_1772732783162.jpg';
import adam17 from '../assets/images/gallery/adam/FB_IMG_1772735053903.jpg';
import adam18 from '../assets/images/gallery/adam/FB_IMG_1772735945696.jpg';
import adam19 from '../assets/images/gallery/adam/img_11_1772491453324.jpg';
import adam20 from '../assets/images/gallery/adam/img_14_1772491485270.jpg';

const artworkImages = [
  { src: art1, title: 'Artwork 1' },
  { src: art2, title: 'Artwork 2' },
  { src: art3, title: 'Artwork 3' },
  { src: art4, title: 'Artwork 4' },
  { src: art5, title: 'Artwork 5' },
  { src: art6, title: 'Artwork 6' },
  { src: art7, title: 'Artwork 7' },
  { src: art8, title: 'Artwork 8' },
  { src: art9, title: 'Artwork 9' },
  { src: art10, title: 'Artwork 10' },
  { src: art11, title: 'Artwork 11' },
  { src: art12, title: 'Artwork 12' },
  { src: art13, title: 'Artwork 13' },
  { src: art14, title: 'Artwork 14' },
  { src: art15, title: 'Artwork 15' },
  { src: art16, title: 'Artwork 16' },
  { src: art17, title: 'Artwork 17' },
  { src: art18, title: 'Artwork 18' },
  { src: art19, title: 'Artwork 19' },
  { src: art20, title: 'Artwork 20' },
  { src: art21, title: 'Artwork 21' },
  { src: art22, title: 'Artwork 22' },
  { src: art23, title: 'Artwork 23' },
  { src: art24, title: 'Artwork 24' },
  { src: art25, title: 'Artwork 25' },
  { src: art26, title: 'Artwork 26' },
  { src: art27, title: 'Artwork 27' },
  { src: art28, title: 'Artwork 28' },
  { src: art29, title: 'Artwork 29' },
  { src: art30, title: 'Artwork 30' },
  { src: art31, title: 'Artwork 31' },
  { src: art32, title: 'Artwork 32' },
  { src: art33, title: 'Artwork 33' },
  { src: art34, title: 'Artwork 34' },
  { src: art35, title: 'Artwork 35' },
  { src: art36, title: 'Artwork 36' },
  { src: art37, title: 'Artwork 37' },
  { src: art38, title: 'Artwork 38' },
  { src: art39, title: 'Artwork 39' },
  { src: art40, title: 'Artwork 40' },
  { src: art41, title: 'Artwork 41' },
  { src: art42, title: 'Artwork 42' },
  { src: art43, title: 'Artwork 43' },
];

const adamImages = [
  { src: adam1, title: 'Adam 1' },
  { src: adam2, title: 'Adam 2' },
  { src: adam3, title: 'Adam 3' },
  { src: adam4, title: 'Adam 4' },
  { src: adam5, title: 'Adam 5' },
  { src: adam6, title: 'Adam 6' },
  { src: adam7, title: 'Adam 7' },
  { src: adam8, title: 'Adam 8' },
  { src: adam9, title: 'Adam 9' },
  { src: adam10, title: 'Adam 10' },
  { src: adam11, title: 'Adam 11' },
  { src: adam12, title: 'Adam 12' },
  { src: adam13, title: 'Adam 13' },
  { src: adam14, title: 'Adam 14' },
  { src: adam15, title: 'Adam 15' },
  { src: adam16, title: 'Adam 16' },
  { src: adam17, title: 'Adam 17' },
  { src: adam18, title: 'Adam 18' },
  { src: adam19, title: 'Adam 19' },
  { src: adam20, title: 'Adam 20' },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('artwork');
  const [lightbox, setLightbox] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const images = activeTab === 'artwork' ? artworkImages : adamImages;

  const openLightbox = (img, index) => {
    setLightbox(img);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightbox(null);

  const nextImage = () => {
    const next = (lightboxIndex + 1) % images.length;
    setLightboxIndex(next);
    setLightbox(images[next]);
  };

  const prevImage = () => {
    const prev = (lightboxIndex - 1 + images.length) % images.length;
    setLightboxIndex(prev);
    setLightbox(images[prev]);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (!lightbox) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, lightboxIndex, images]);

  return (
    <>
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-[#0a0f1a]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#f5a623]/10 text-[#f5a623] text-xs font-bold uppercase tracking-widest mb-4">Gallery</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Artwork <span className="text-gradient-gold">&</span> Adam
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore the visual world of Commander Adam — illustrations, artwork, and moments from the journey.
          </p>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="sticky top-[72px] z-40 bg-[#0a0f1a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="flex gap-1 py-3">
            <button
              onClick={() => setActiveTab('artwork')}
              className={`flex-1 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'artwork'
                  ? 'bg-[#f5a623] text-[#0a1628]'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              🎨 Artwork ({artworkImages.length})
            </button>
            <button
              onClick={() => setActiveTab('adam')}
              className={`flex-1 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'adam'
                  ? 'bg-[#f5a623] text-[#0a1628]'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              👦 Adam ({adamImages.length})
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-[#0a0f1a] min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          {/* Section Title */}
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl font-bold text-white">
              {activeTab === 'artwork' ? '🎨 Artwork Collection' : '👦 Adam\'s Moments'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {images.length} images
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="break-inside-avoid group cursor-pointer relative rounded-xl overflow-hidden border border-white/5 hover:border-[#f5a623]/30 transition-all duration-300"
                onClick={() => openLightbox(img, idx)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <span className="text-[10px] text-[#f5a623] font-semibold uppercase tracking-wider">{activeTab}</span>
                    <h3 className="text-xs font-bold text-white">{img.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn size={14} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={closeLightbox}
          >
            <X size={24} />
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <ChevronRight size={24} />
          </button>

          {/* Image */}
          <div className="max-w-5xl w-full px-16" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <div className="mt-4 text-center">
              <span className="text-xs text-[#f5a623] font-semibold uppercase tracking-wider">{activeTab}</span>
              <h3 className="text-sm font-bold text-white mt-1">
                {lightbox.title} — {lightboxIndex + 1} / {images.length}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
