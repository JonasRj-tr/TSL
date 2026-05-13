import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const images = [
  "https://i.postimg.cc/zXnynHR9/691121796-1519134596291574-5519733882489417913-n.jpg",
  "https://i.postimg.cc/Vkmd4sjD/691156547-1166838638908294-5977240209647703507-n.jpg",
  "https://i.postimg.cc/CxSzJMj9/691204134-2821201814889172-6132585345508538281-n.jpg",
  "https://i.postimg.cc/Bn4XNZTs/691359645-1342347854422438-8041320154110103210-n.jpg",
  "https://i.postimg.cc/PrmCmv8F/691364457-970140112651014-3086855147623851037-n.jpg",
  "https://i.postimg.cc/cL0rT1Rq/691400418-2485967058475299-6055285181056092049-n.jpg",
  "https://i.postimg.cc/8zNjwkhX/691809966-2698146543912622-5003918973319276540-n-(1).jpg",
  "https://i.postimg.cc/P5TPKfmK/691831892-1256328359917871-7804939169182697657-n-(1).jpg",
  "https://i.postimg.cc/P5TPKfWX/691878021-1885607975456846-1996024880692407879-n.jpg",
  "https://i.postimg.cc/kXx2xRts/692632660-2035224270762988-9185415511606319118-n.jpg",
  "https://i.postimg.cc/htcfM49C/692671613-976146178112367-5943564395393847538-n.jpg",
  "https://i.postimg.cc/52b6p9wZ/692809463-2878154855868571-4766223116246237441-n.jpg",
  "https://i.postimg.cc/g2mn4cVG/692891053-2492662174513040-9203829902465688914-n.jpg",
  "https://i.postimg.cc/c4QvQt89/693081719-1004454208594906-330951536675760488-n.jpg",
  "https://i.postimg.cc/yYFDF3Sv/693081719-1483654823299269-6112162549540050819-n.jpg",
  "https://i.postimg.cc/pXDmD5nc/693840761-1297864505258273-243828603260521525-n.jpg",
  "https://i.postimg.cc/sDpMpGZK/694282002-1527913305393833-6473222229567882288-n.jpg",
  "https://i.postimg.cc/bNQZQS2W/694308250-26770145802606160-358540580585397886-n.jpg",
  "https://i.postimg.cc/YCMh821y/695666549-1156493639938579-402461892261331592-n-(1).jpg",
  "https://i.postimg.cc/Vkmd4sqQ/696258483-2042202233367632-5873108012709069051-n.jpg",
  "https://i.postimg.cc/rFSDSRtb/696351717-1832707854356166-2213869355551533462-n.jpg",
  "https://i.postimg.cc/Ghk4kTsj/699429328-986109257227722-7494736641017455971-n.jpg",
  "https://i.postimg.cc/CLjRjnfj/699465483-3450402371795473-6732394199378349890-n.jpg"
];

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto-play every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextImage, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-brand-dark/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-primary font-black text-xs uppercase tracking-[0.3em] block mb-4"
          >
            Nossa Experiência
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Trabalhos em Campo
          </motion.h2>
        </div>

        <div className="relative group">
          {/* Main Carousel Wrapper */}
          <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0"
              >
                <img 
                  src={images[currentIndex]} 
                  alt={`Trabalho TSL ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent"></div>
              </motion.div>
            </AnimatePresence>

            {/* Controls Overlay */}
            <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-8">
              <button 
                onClick={prevImage}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-brand-primary hover:border-brand-primary transition-all group/btn"
              >
                <ChevronLeft className="group-hover/btn:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={nextImage}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-brand-primary hover:border-brand-primary transition-all group/btn"
              >
                <ChevronRight className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Bottom Info & Maximize */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <p className="text-white font-black text-xs uppercase tracking-widest mb-1">Galeria de Projetos</p>
                <p className="text-gray-400 text-[10px] uppercase tracking-tighter">Foto {currentIndex + 1} de {images.length}</p>
              </div>
              <button 
                onClick={() => setSelectedImage(images[currentIndex])}
                className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
              >
                <Maximize2 size={20} />
              </button>
            </div>
          </div>

          {/* Thumbnails Row */}
          <div className="mt-8 flex gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${
                  idx === currentIndex ? 'border-brand-primary opacity-100 scale-105' : 'border-transparent opacity-40 hover:opacity-70'
                }`}
              >
                <img src={img} className="w-full h-full object-cover" alt="thumb" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 p-3 text-white hover:bg-white/10 rounded-full transition-all"
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImage} 
              className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_50px_rgba(255,215,0,0.2)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
