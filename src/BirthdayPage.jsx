import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import birthdayImage from './assets/birthday.jpg';

const BirthdayPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize(); // Set initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleButtonClick = () => {
    setShowConfetti(true);
    setShowModal(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  // Floating particles (hearts and stars)
  const FloatingParticle = ({ emoji, delay, duration, x, size = 'text-2xl' }) => (
    <motion.div
      className={`absolute ${size} pointer-events-none`}
      initial={{ y: '100vh', x: `${x}%`, opacity: 0, rotate: 0 }}
      animate={{
        y: '-100vh',
        opacity: [0, 1, 1, 0],
        rotate: 360,
        scale: [0.5, 1, 1, 0.5],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        left: `${x}%`,
      }}
    >
      {emoji}
    </motion.div>
  );

  return (
    <div className="min-h-screen w-full overflow-hidden relative flex flex-col items-center justify-center bg-gradient-to-br from-[#f7f0ff] via-[#ffeef5] to-[#fff0f8] font-['Cairo',_'Tajawal',_'IBM_Plex_Arabic',_sans-serif]">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(135deg, #f7f0ff 0%, #ffeef5 50%, #fff0f8 100%)',
            'linear-gradient(135deg, #ffeef5 0%, #fff0f8 50%, #fef3ff 100%)',
            'linear-gradient(135deg, #fff0f8 0%, #fef3ff 50%, #f7f0ff 100%)',
            'linear-gradient(135deg, #fef3ff 0%, #f7f0ff 50%, #ffeef5 100%)',
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ zIndex: 0 }}
      />

      {/* Floating Particles - Hearts */}
      {[...Array(12)].map((_, i) => (
        <FloatingParticle
          key={`heart-${i}`}
          emoji="💖"
          delay={i * 0.8}
          duration={8 + Math.random() * 4}
          x={Math.random() * 100}
          size="text-2xl"
        />
      ))}

      {/* Floating Particles - Stars */}
      {[...Array(10)].map((_, i) => (
        <FloatingParticle
          key={`star-${i}`}
          emoji="✨"
          delay={i * 1.2}
          duration={10 + Math.random() * 5}
          x={Math.random() * 100}
          size="text-xl"
        />
      ))}

      {/* Floating Particles - Sparkles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-2 h-2 bg-pink-300 rounded-full opacity-60"
          initial={{
            y: Math.random() * windowSize.height,
            x: Math.random() * windowSize.width,
            opacity: 0,
          }}
          animate={{
            y: Math.random() * windowSize.height,
            x: Math.random() * windowSize.width,
            opacity: [0, 0.8, 0.8, 0],
            scale: [0, 1.5, 1.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Confetti Effect */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
          colors={['#ff69b4', '#ff1493', '#ffc0cb', '#dda0dd', '#ee82ee', '#da70d6']}
        />
      )}

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center py-8">
        
        {/* Circular Photo Section with Beautiful Animation */}
        <motion.div
          className="mb-8 sm:mb-12"
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            delay: 0.3,
          }}
        >
          <motion.div
            className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 mx-auto"
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, -5, 0] }}
            transition={{ duration: 0.5 }}
          >
            {/* Glowing rings around image */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  '0 0 0 0px rgba(236, 72, 153, 0.4), 0 0 0 0px rgba(168, 85, 247, 0.3)',
                  '0 0 0 20px rgba(236, 72, 153, 0.2), 0 0 0 40px rgba(168, 85, 247, 0.1)',
                  '0 0 0 40px rgba(236, 72, 153, 0.1), 0 0 0 60px rgba(168, 85, 247, 0.05)',
                  '0 0 0 0px rgba(236, 72, 153, 0.4), 0 0 0 0px rgba(168, 85, 247, 0.3)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ borderRadius: '50%' }}
            />

            <motion.img
              src={birthdayImage}
              alt="Birthday"
              className="w-full h-full object-cover rounded-full border-4 border-white/70 relative z-10"
              style={{
                boxShadow: '0 20px 60px rgba(236, 72, 153, 0.4), 0 0 0 8px rgba(255, 255, 255, 0.6), inset 0 0 20px rgba(255, 192, 203, 0.3)',
              }}
              whileHover={{
                boxShadow: '0 30px 80px rgba(236, 72, 153, 0.6), 0 0 0 12px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 192, 203, 0.5)',
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        </motion.div>

        {/* Main Message Section - Arabic RTL */}
        <motion.div
          className="text-center mb-8 sm:mb-12 space-y-4 sm:space-y-6"
          dir="rtl"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
        >
          {/* Heading with Animated Gradient */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight flex items-center justify-center gap-3 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
          >
            <motion.span 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl inline-block"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ 
                filter: 'none',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
                WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.8)',
                WebkitFontSmoothing: 'antialiased',
                display: 'inline-block',
                lineHeight: '1',
              }}
            >
              🎉
            </motion.span>
            
            <motion.span 
              className="inline-block relative"
              style={{ 
                background: 'linear-gradient(135deg, #be185d 0%, #7e22ce 50%, #be185d 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200% 200%',
                color: '#be185d',
                fontWeight: 900,
                letterSpacing: '0.02em',
                textShadow: '2px 2px 8px rgba(236, 72, 153, 0.6), 0 0 15px rgba(168, 85, 247, 0.5)',
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              عيد ميلاد سعيد!
            </motion.span>
            
            <motion.span 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl inline-block"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, -10, 10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5
              }}
              style={{ 
                filter: 'none',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
                WebkitTextStroke: '0.5px rgba(255, 255, 255, 0.8)',
                WebkitFontSmoothing: 'antialiased',
                display: 'inline-block',
                lineHeight: '1',
              }}
            >
              🎂
            </motion.span>
          </motion.h1>

          {/* Subheading with Stagger Animation */}
          <motion.h2
            className="text-xl sm:text-2xl md:text-3xl font-semibold leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            style={{ 
              color: '#6b21a8',
              textShadow: '0 2px 8px rgba(236, 72, 153, 0.2)',
            }}
          >
            أتمنى لكِ سنة مليانة راحة، نجاح، ضحك، وحاجات حلوة تشبه قلبك.
          </motion.h2>

          {/* Supportive Paragraph */}
          <motion.p
            className="text-base sm:text-lg md:text-xl font-medium leading-relaxed px-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
            style={{ 
              color: '#7c3aed',
              textShadow: '0 1px 4px rgba(236, 72, 153, 0.15)',
            }}
          >
            انتي بتعاملينا كل يوم بروح حلوة، ووجودك بيفرق كل يوم.
            <br />
            ربنا يسعدك ويحقق لك كل اللي بتتمنّيه.
          </motion.p>
        </motion.div>

        {/* Glowing Button with Amazing Animation */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
        >
          <motion.button
            onClick={handleButtonClick}
            className="group relative px-8 py-4 sm:px-10 sm:py-5 text-lg sm:text-xl font-semibold text-white rounded-full overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
              boxShadow: '0 10px 30px rgba(236, 72, 153, 0.4), 0 0 20px rgba(168, 85, 247, 0.3)',
            }}
            whileHover={{
              scale: 1.1,
              boxShadow: '0 15px 40px rgba(236, 72, 153, 0.6), 0 0 30px rgba(168, 85, 247, 0.5)',
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 10px 30px rgba(236, 72, 153, 0.4), 0 0 20px rgba(168, 85, 247, 0.3)',
                '0 15px 40px rgba(236, 72, 153, 0.6), 0 0 30px rgba(168, 85, 247, 0.5)',
                '0 10px 30px rgba(236, 72, 153, 0.4), 0 0 20px rgba(168, 85, 247, 0.3)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
            }}
            dir="rtl"
          >
            <motion.span
              className="relative z-10 flex items-center gap-2"
              animate={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              اضغطي هنا للمفاجأة 🎁
            </motion.span>

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.button>
        </motion.div>

        {/* Footer with Fade In */}
        <motion.footer
          className="mt-auto pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <p className="text-sm sm:text-base text-gray-400 text-center">
            Made with ♥ as a small birthday surprise
          </p>
        </motion.footer>
      </div>

      {/* Beautiful Modal Component */}
      <AnimatePresence>
        {showModal && (
          <Modal onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

// Enhanced Modal Component with Beautiful Animations
const Modal = ({ onClose }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal Content */}
      <motion.div
        className="relative bg-gradient-to-br from-white via-pink-50/50 to-purple-50/50 rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 overflow-hidden"
        initial={{ scale: 0.5, opacity: 0, y: 50, rotateX: 45 }}
        animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: 50 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Decorative background elements */}
        <motion.div
          className="absolute top-0 right-0 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        />

        {/* Close Button */}
        <motion.button
          onClick={onClose}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 text-gray-400 hover:text-gray-600 text-3xl font-light transition-colors z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100"
          whileHover={{ scale: 1.2, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Close"
        >
          ×
        </motion.button>

        {/* Modal Content */}
        <motion.div
          className="text-center space-y-4 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="text-6xl sm:text-7xl mb-4"
            animate={{
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            🎁
          </motion.div>
          <motion.p
            className="text-xl sm:text-2xl text-gray-800 font-medium leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            كل سنة وإنتِ مبسوطة، ومليانة نور زي ما بتعملي حوالين كل الناس ♥
          </motion.p>

          {/* Floating hearts inside modal */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`modal-heart-${i}`}
              className="absolute text-2xl"
              initial={{
                y: '100%',
                x: `${20 + i * 15}%`,
                opacity: 0,
              }}
              animate={{
                y: '-100%',
                opacity: [0, 1, 1, 0],
                rotate: 360,
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                left: `${20 + i * 15}%`,
              }}
            >
              💖
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default BirthdayPage;
