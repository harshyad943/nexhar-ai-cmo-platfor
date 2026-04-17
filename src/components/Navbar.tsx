"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon, LogOut, User, Sparkles, Home } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { authClient, useSession } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Link from 'next/link';
import AICMOOnboardingModal from '@/components/AICMOOnboardingModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();
  const { data: session, isPending, refetch } = useSession();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error?.code) {
      toast.error(error.code);
    } else {
      localStorage.removeItem("bearer_token");
      refetch();
      toast.success("Signed out successfully");
      router.push("/");
    }
  };

  const handleCalendlyClick = () => {
    const calendlyUrl = 'https://calendly.com/nexharcompany/new-meeting';
    const isInIframe = window.self !== window.top;
    
    if (isInIframe) {
      window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: calendlyUrl } }, "*");
    } else {
      window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Use Cases', href: '#use-cases' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glassmorphism shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Premium Logo with Enhanced Dark/Light Mode Colors */}
            <motion.a
              href="#hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                {/* White glow behind logo (25% opacity) - dark mode only */}
                <motion.div
                  className="absolute inset-0 rounded-lg blur-xl -z-10 dark:block hidden"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.25), transparent)',
                  }}
                  animate={{
                    opacity: [0.25, 0.35, 0.25],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                <h1 
                  className="text-2xl sm:text-3xl font-bold tracking-[0.1em] transition-colors duration-300"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    color: 'var(--logo-color)',
                  }}
                >
                  <span 
                    className="inline-block transition-all duration-300 group-hover:scale-105"
                    style={{
                      color: 'inherit',
                    }}
                  >
                    NEXHAR
                  </span>
                </h1>
                
                {/* Shine sweep effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent dark:block hidden"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '200%' }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  style={{ mixBlendMode: 'overlay' }}
                />
                
                {/* Subtle underline animation */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px] transition-colors duration-300"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{
                    background: 'var(--logo-color)',
                    boxShadow: '0 0 10px rgba(217, 217, 217, 0.5)',
                  }}
                />
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-foreground/80 hover:text-foreground font-medium transition-all duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-300 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons & Theme Toggle - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              {mounted && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="rounded-xl hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-300 hover:scale-110"
                >
                  <AnimatePresence mode="wait">
                    {theme === 'dark' ? (
                      <motion.div
                        key="sun"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Sun className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="moon"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Moon className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              )}
              
              {!isPending && session?.user ? (
                // Authenticated User UI
                <>
                  <div className="flex items-center gap-3 px-4 py-2 glassmorphism rounded-xl border border-white/10 dark:border-white/10 transition-colors duration-300">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-black to-gray-600 dark:from-white dark:to-gray-300 flex items-center justify-center transition-colors duration-300">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium transition-colors duration-300">{session.user.name}</p>
                      <p className="text-xs text-muted-foreground transition-colors duration-300">{session.user.email}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    onClick={handleSignOut}
                    className="text-foreground hover:bg-red-600/10 hover:text-red-500 transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                // Unauthenticated User UI
                <>
                  <Link href="/login">
                    <Button variant="ghost" className="text-foreground hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-300">
                      Sign In
                    </Button>
                  </Link>
                  <Button 
                    onClick={() => setIsOnboardingOpen(true)}
                    className="relative overflow-hidden bg-transparent border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-500"
                    style={{
                      boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.4), 0 0 60px rgba(255, 255, 255, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.2)';
                    }}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    <span>Meet Your <span className="font-bold">AI CMO</span></span>
                  </Button>
                  <Button 
                    onClick={handleCalendlyClick}
                    className="relative overflow-hidden bg-transparent border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-500"
                    style={{
                      boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.4), 0 0 60px rgba(255, 255, 255, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.2)';
                    }}
                  >
                    Try Nexhar
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              {mounted && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="rounded-xl transition-colors duration-300"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </Button>
              )}
              <button
                className="text-foreground p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded-xl transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="py-4 border-t border-border/50 backdrop-blur-xl">
                  <div className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="text-foreground/80 hover:text-foreground font-medium transition-all duration-300 py-2 px-4 hover:bg-black/10 dark:hover:bg-white/10 rounded-xl"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </a>
                    ))}
                    
                    {!isPending && session?.user ? (
                      // Authenticated Mobile UI
                      <div className="flex flex-col gap-2 pt-4 border-t border-border/50">
                        <div className="flex items-center gap-3 px-4 py-3 glassmorphism rounded-xl border border-white/10 dark:border-white/10 transition-colors duration-300">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-black to-gray-600 dark:from-white dark:to-gray-300 flex items-center justify-center transition-colors duration-300">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div className="text-sm">
                            <p className="font-medium transition-colors duration-300">{session.user.name}</p>
                            <p className="text-xs text-muted-foreground transition-colors duration-300">{session.user.email}</p>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          onClick={handleSignOut}
                          className="w-full hover:bg-red-600/10 hover:text-red-500 transition-all duration-300"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Sign Out
                        </Button>
                      </div>
                    ) : (
                      // Unauthenticated Mobile UI
                      <div className="flex flex-col gap-2 pt-4">
                        <Link href="/login">
                          <Button variant="ghost" className="w-full hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-300">
                            Sign In
                          </Button>
                        </Link>
                        <Button 
                          onClick={() => {
                            setIsOnboardingOpen(true);
                            setIsMobileMenuOpen(false);
                          }}
                          className="w-full relative overflow-hidden bg-transparent border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-500"
                          style={{
                            boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)',
                          }}
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Meet Your AI CMO
                        </Button>
                        <Button 
                          onClick={() => {
                            handleCalendlyClick();
                            setIsMobileMenuOpen(false);
                          }}
                          className="w-full relative overflow-hidden bg-transparent border-2 border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-500"
                          style={{
                            boxShadow: '0 0 20px rgba(255, 255, 255, 0.2)',
                          }}
                        >
                          Try Nexhar
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* AI CMO Onboarding Modal */}
      <AICMOOnboardingModal 
        isOpen={isOnboardingOpen} 
        onClose={() => setIsOnboardingOpen(false)} 
      />
      
      <style jsx global>{`
        :root {
          --logo-color: #000000;
        }
        
        .dark {
          --logo-color: #D9D9D9;
        }
      `}</style>
    </>
  );
}