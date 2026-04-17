"use client";

import { motion } from 'framer-motion';

export default function OrbitSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center justify-center min-h-[500px] sm:min-h-[600px]">
          {/* Center Logo with Premium Golden Glow */}
          <div className="relative z-10">
            {/* Outer golden glow ring - largest */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(207,162,106,0.3) 0%, rgba(207,162,106,0.15) 40%, transparent 70%)',
                filter: 'blur(40px)',
                transform: 'scale(2.5)',
              }}
              animate={{
                opacity: [0.4, 0.7, 0.4],
                scale: [2.3, 2.7, 2.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Middle golden glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(207,162,106,0.4) 0%, rgba(207,162,106,0.2) 50%, transparent 70%)',
                filter: 'blur(30px)',
                transform: 'scale(1.8)',
              }}
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1.6, 2.0, 1.6],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />

            {/* Inner golden glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(207,162,106,0.5) 0%, rgba(207,162,106,0.25) 60%, transparent 80%)',
                filter: 'blur(20px)',
              }}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 0.9, 0.6],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            />

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 rounded-full overflow-hidden"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, rgba(207,162,106,0.6) 10%, transparent 20%, transparent 100%)',
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            {/* Logo container with golden border glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 flex items-center justify-center rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.95) 100%)',
                border: '2px solid rgba(207,162,106,0.4)',
                boxShadow: `
                  0 0 20px rgba(207,162,106,0.4),
                  0 0 40px rgba(207,162,106,0.3),
                  0 0 60px rgba(207,162,106,0.2),
                  inset 0 0 20px rgba(207,162,106,0.1)
                `,
              }}
            >
              {/* Inner golden ring */}
              <div 
                className="absolute inset-2 rounded-full"
                style={{
                  border: '1px solid rgba(207,162,106,0.2)',
                }}
              />

              {/* Nexhar Logo Text */}
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.h2 
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.15em] text-center"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: 'linear-gradient(135deg, #FFFFFF 0%, #CFA26A 40%, #D9D9D9 60%, #CFA26A 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 15px rgba(207,162,106,0.5))',
                  }}
                  animate={{
                    filter: [
                      'drop-shadow(0 0 15px rgba(207,162,106,0.5))',
                      'drop-shadow(0 0 25px rgba(207,162,106,0.7))',
                      'drop-shadow(0 0 15px rgba(207,162,106,0.5))',
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  NEXHAR
                </motion.h2>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}