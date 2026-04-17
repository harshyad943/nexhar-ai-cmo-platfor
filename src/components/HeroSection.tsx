"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import AICMOOnboardingModal from '@/components/AICMOOnboardingModal';

export default function HeroSection() {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  const handleCalendlyClick = () => {
    const calendlyUrl = 'https://calendly.com/nexharcompany/new-meeting';
    const isInIframe = window.self !== window.top;
    
    if (isInIframe) {
      window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: calendlyUrl } }, "*");
    } else {
      window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Dynamic gradient orbs - GPU optimized with transform and opacity only */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/20 dark:bg-white/20 light:bg-black/10 rounded-full blur-[120px]"
          style={{ willChange: 'transform, opacity' }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.25, 0.15, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/15 dark:bg-white/15 light:bg-black/8 rounded-full blur-[120px]"
          style={{ willChange: 'transform, opacity' }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 dark:bg-white/10 light:bg-black/5 rounded-full blur-[150px]"
          style={{ willChange: 'transform, opacity' }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Animated Premium Wordmark Logo - Optimized with Enhanced Colors */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="relative inline-block overflow-hidden">
                {/* White glow - only in dark mode, GPU optimized */}
                <motion.div
                  className="absolute inset-0 rounded-2xl blur-3xl -z-10 dark:block hidden"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.25), transparent)',
                    willChange: 'opacity, transform'
                  }}
                  animate={{
                    opacity: [0.25, 0.4, 0.25],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                {/* Logo with enhanced color transition */}
                <h1
                  className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-[0.1em] mb-4 transition-colors duration-300"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    color: 'var(--logo-color)',
                  }}
                >
                  NEXHAR
                </h1>
                
                {/* Animated underline - GPU optimized with color transition */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
                  className="h-1 rounded-full mx-auto origin-left transition-colors duration-300"
                  style={{
                    background: 'var(--logo-color)',
                    boxShadow: '0 0 20px rgba(217, 217, 217, 0.5)',
                    willChange: 'transform'
                  }}
                >
                  <motion.div
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 dark:via-white/50 light:via-black/50 to-transparent"
                    style={{ willChange: 'transform' }}
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glassmorphism glow-border mb-8 group hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 dark:text-white light:text-black animate-pulse" />
              <span className="text-sm font-bold dark:text-white light:text-black">
                Your Personal <span className="font-extrabold">AI CMO</span>
              </span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-2 h-2 rounded-full dark:bg-white light:bg-black"
                style={{ willChange: 'transform' }}
              />
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
              >
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="block"
                >
                  Automate Your Marketing.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="block gradient-text"
                >
                  Grow Your Influence.
                </motion.span>
              </motion.h2>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Nexhar is your <span className="dark:text-white light:text-black font-bold">AI CMO</span> — creating content, managing presence and scaling your growth across every social platform.
            </motion.p>

            {/* CTA Buttons - optimized hover effects */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  onClick={() => setIsOnboardingOpen(true)}
                  className="relative overflow-hidden dark:bg-transparent dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black light:bg-black light:border-black light:text-white light:hover:bg-white light:hover:text-black border-2 text-lg px-10 py-7 h-auto group transition-all duration-300"
                >
                  <Sparkles className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Meet Your AI CMO
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  onClick={handleCalendlyClick}
                  className="relative overflow-hidden dark:bg-transparent dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black light:bg-black light:border-black light:text-white light:hover:bg-white light:hover:text-black border-2 text-lg px-10 py-7 h-auto group transition-all duration-300"
                >
                  Try Nexhar
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  onClick={handleCalendlyClick}
                  className="relative overflow-hidden dark:bg-transparent dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black light:bg-black light:border-black light:text-white light:hover:bg-white light:hover:text-black border-2 text-lg px-10 py-7 h-auto group transition-all duration-300"
                >
                  <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Book Demo
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Badges - Enhanced Premium Glass Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex flex-wrap items-center justify-center gap-8 text-sm"
            >
              {[
                { stat: '10,000+', label: 'brands' },
                { stat: '5M+', label: 'content pieces' },
                { stat: '99%', label: 'satisfaction' }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-2xl hover:scale-105"
                  style={{
                    background: 'var(--badge-bg)',
                    border: '1px solid var(--badge-border)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-2 h-2 rounded-full transition-colors duration-300"
                    style={{ 
                      willChange: 'transform, opacity',
                      background: 'var(--badge-text-primary)'
                    }}
                  />
                  <span className="font-semibold transition-colors duration-300" style={{ color: 'var(--badge-text-primary)' }}>
                    {item.stat}
                  </span>
                  <span className="transition-colors duration-300" style={{ color: 'var(--badge-text-secondary)' }}>
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Floating AI Elements - GPU optimized */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotateZ: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-32 left-[10%] w-20 h-20 rounded-2xl glassmorphism glow-border p-4 hidden lg:block"
          style={{ willChange: 'transform' }}
        >
          <div className="w-full h-full bg-gradient-to-br from-white to-gray-300 dark:from-white dark:to-gray-300 light:from-black light:to-[#1A1A1A] rounded-xl opacity-30 blur-sm" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotateZ: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-48 right-[15%] w-16 h-16 rounded-2xl glassmorphism glow-border p-3 hidden lg:block"
          style={{ willChange: 'transform' }}
        >
          <Sparkles className="w-full h-full text-white dark:text-white light:text-black" />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 dark:border-white/30 light:border-black/30 rounded-full flex items-start justify-center p-2 glassmorphism">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-white dark:bg-white light:bg-black rounded-full"
              style={{ willChange: 'transform' }}
            />
          </div>
        </motion.div>
      </section>

      {/* AI CMO Onboarding Modal */}
      <AICMOOnboardingModal 
        isOpen={isOnboardingOpen} 
        onClose={() => setIsOnboardingOpen(false)} 
      />
      
      <style jsx global>{`
        :root {
          --logo-color: #000000;
          --badge-bg: rgba(0, 0, 0, 0.05);
          --badge-border: rgba(0, 0, 0, 0.1);
          --badge-text-primary: #000000;
          --badge-text-secondary: rgba(0, 0, 0, 0.6);
        }
        
        .dark {
          --logo-color: #D9D9D9;
          --badge-bg: rgba(255, 255, 255, 0.1);
          --badge-border: rgba(255, 255, 255, 0.3);
          --badge-text-primary: #FFFFFF;
          --badge-text-secondary: rgba(255, 255, 255, 0.7);
        }
      `}</style>
    </>
  );
}