import { useState } from "react";
import { useNavigate } from "react-router";
import { Book, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function JournalCover() {
  const [isOpening, setIsOpening] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      navigate('/country/japan');
    }, 1500);
  };

  return (
    <div className="size-full bg-gradient-to-br from-stone-100 via-stone-50 to-white flex items-center justify-center p-4 overflow-hidden">
      <AnimatePresence>
        {!isOpening ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ 
              rotateY: -90,
              x: -500,
              opacity: 0,
              transition: { duration: 1.5, ease: "easeInOut" }
            }}
            className="relative"
            style={{ perspective: "1000px" }}
          >
            {/* Journal Cover */}
            <button
              onClick={handleOpen}
              className="relative w-[400px] h-[550px] bg-gradient-to-br from-stone-200 to-stone-100 rounded-lg shadow-2xl border-8 border-stone-300/50 hover:shadow-stone-400/20 transition-all duration-300 hover:scale-105 group"
            >
              {/* Leather texture overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.3),transparent)] rounded-lg pointer-events-none" />
              
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-stone-400/40 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-stone-400/40 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-stone-400/40 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-stone-400/40 rounded-br-lg" />

              {/* Cross-stitch C illustration */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 bg-white rounded-lg p-4 shadow-lg">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* Cross-stitch pattern for letter C */}
                  {/* Create a pixelated/cross-stitch effect */}
                  <g fill="#78716c">
                    {/* Top curve */}
                    <rect x="30" y="10" width="8" height="8" />
                    <rect x="38" y="10" width="8" height="8" />
                    <rect x="46" y="10" width="8" height="8" />
                    <rect x="54" y="10" width="8" height="8" />
                    <rect x="62" y="10" width="8" height="8" />
                    <rect x="70" y="10" width="8" height="8" />
                    
                    {/* Top right */}
                    <rect x="78" y="18" width="8" height="8" />
                    <rect x="78" y="26" width="8" height="8" />
                    
                    {/* Left side */}
                    <rect x="22" y="18" width="8" height="8" />
                    <rect x="22" y="26" width="8" height="8" />
                    <rect x="22" y="34" width="8" height="8" />
                    <rect x="22" y="42" width="8" height="8" />
                    <rect x="22" y="50" width="8" height="8" />
                    <rect x="22" y="58" width="8" height="8" />
                    <rect x="22" y="66" width="8" height="8" />
                    <rect x="22" y="74" width="8" height="8" />
                    
                    {/* Bottom right */}
                    <rect x="78" y="66" width="8" height="8" />
                    <rect x="78" y="74" width="8" height="8" />
                    
                    {/* Bottom curve */}
                    <rect x="30" y="82" width="8" height="8" />
                    <rect x="38" y="82" width="8" height="8" />
                    <rect x="46" y="82" width="8" height="8" />
                    <rect x="54" y="82" width="8" height="8" />
                    <rect x="62" y="82" width="8" height="8" />
                    <rect x="70" y="82" width="8" height="8" />
                  </g>
                  
                  {/* X marks for cross-stitch effect */}
                  <g stroke="#78716c" strokeWidth="0.5" opacity="0.3">
                    {Array.from({ length: 10 }).map((_, row) =>
                      Array.from({ length: 10 }).map((_, col) => (
                        <g key={`${row}-${col}`}>
                          <line
                            x1={10 + col * 8}
                            y1={10 + row * 8}
                            x2={18 + col * 8}
                            y2={18 + row * 8}
                          />
                          <line
                            x1={18 + col * 8}
                            y1={10 + row * 8}
                            x2={10 + col * 8}
                            y2={18 + row * 8}
                          />
                        </g>
                      ))
                    )}
                  </g>
                </svg>
              </div>

              {/* Title */}
              <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-center w-full px-8">
                <h1 className="font-handwriting text-5xl text-black mb-2 drop-shadow-sm">
                  Travel Journal
                </h1>
                <p className="font-body text-xl text-stone-700">
                  Adventures & Memories
                </p>
              </div>

              {/* Sparkle decoration */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-stone-500 group-hover:text-stone-700 transition-colors">
                <Sparkles className="w-5 h-5" />
                <span className="font-body text-base">Click to open</span>
                <Sparkles className="w-5 h-5" />
              </div>

              {/* Spine shadow effect */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/20 to-transparent rounded-l-lg" />
            </button>

            {/* Floating animation for the book icon */}
            <motion.div
              className="absolute -top-8 -right-8 text-stone-400"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0, -5, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Book className="w-16 h-16" />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-black text-center"
          >
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <Book className="w-16 h-16 mx-auto mb-4" />
            </motion.div>
            <p className="font-handwriting text-3xl">Opening journal...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}