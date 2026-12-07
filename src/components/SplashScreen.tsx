import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const SPLASH_LOGO_URL =
  'https://i.postimg.cc/50LnT6K0/Whats-App-Image-2026-12-06-at-6-56-41-PM.jpg';
const SPLASH_DURATION_MS = 2500;

export const SplashScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, SPLASH_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center px-6 select-none"
          aria-label="Pantalla de bienvenida Cafetería UTP Veraguas"
        >
          <div className="flex flex-col items-center justify-center text-center max-w-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <img
                src={SPLASH_LOGO_URL}
                alt="Logo Cafetería UTP Veraguas"
                referrerPolicy="no-referrer"
                className="w-52 h-52 sm:w-64 sm:h-64 object-contain"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-purple-700 text-center"
            >
              menos espera mas sabor
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
