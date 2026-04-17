"use client";

import { Sparkles, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'How It Works', href: '#how-it-works' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Use Cases', href: '#use-cases' }
    ],
    company: [
      { name: 'About Nexhar', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Contact', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' }
    ],
    social: [
      { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/nexhar.ai?igsh=aDc1b2Y0c2JmdnM=' },
      { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/nexhar/' },
      { name: 'YouTube', icon: Youtube, href: 'http://www.youtube.com/@NEXHARAI' },
      { name: 'Email', icon: Mail, href: 'mailto:nexharcompany@gmail.com' }
    ]
  };

  return (
    <footer className="relative bg-background overflow-hidden">
      {/* Thin divider line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/30 dark:via-white/30 light:via-black/30 to-transparent transition-colors duration-300" />
      
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/5 dark:from-white/5 light:from-black/5 via-transparent to-transparent transition-colors duration-300" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a 
              href="#hero" 
              className="flex items-center gap-3 mb-6 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                {/* White glow behind icon (25% opacity) - only in dark mode */}
                <motion.div
                  className="absolute inset-0 rounded-xl blur-xl -z-10 dark:block hidden"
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
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br dark:from-white dark:via-[#D9D9D9] dark:to-white light:from-black light:via-[#1a1a1a] light:to-black flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                  style={{
                    boxShadow: '0 0 30px rgba(255, 255, 255, 0.25), 0 0 15px rgba(255, 255, 255, 0.15)',
                  }}
                >
                  <Sparkles className="w-6 h-6 dark:text-black light:text-white animate-pulse transition-colors duration-300" />
                </div>
              </div>
              <div className="relative">
                {/* White glow behind text (25% opacity) - only in dark mode */}
                <motion.div
                  className="absolute inset-0 rounded-lg blur-xl -z-10 dark:block hidden"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.25), transparent)',
                  }}
                  animate={{
                    opacity: [0.25, 0.35, 0.25],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <span 
                  className="text-3xl font-bold font-sans tracking-[0.1em] dark:bg-gradient-to-r dark:from-[#FFFFFF] dark:via-[#D9D9D9] dark:to-[#FFFFFF] dark:bg-clip-text dark:text-transparent light:text-black transition-colors duration-300"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  NEXHAR
                </span>
              </div>
            </motion.a>
            <p className="text-muted-foreground mb-8 max-w-sm leading-relaxed font-sans transition-colors duration-300">
              Your Personal <span className="dark:text-white light:text-black font-bold transition-colors duration-300">AI CMO</span>. Automate your marketing, grow your influence, and scale your brand with artificial intelligence.
            </p>
            
            {/* Premium Social Icons - Light mode optimized */}
            <div className="flex items-center gap-4">
              {footerLinks.social.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ 
                    scale: 1.15,
                    y: -4
                  }}
                  className="group relative w-12 h-12 rounded-full glassmorphism flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] dark:hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] light:hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:border-white/50 dark:hover:border-white/50 light:hover:border-black/50 border border-white/10 dark:border-white/10 light:border-black/10"
                  aria-label={social.name}
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-full bg-white/10 dark:bg-white/10 light:bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
                  
                  <social.icon className="w-5 h-5 text-foreground transition-colors duration-300 relative z-10" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 gradient-text font-sans transition-colors duration-300">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1 inline-block font-sans"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 gradient-text font-sans transition-colors duration-300">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1 inline-block font-sans"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 gradient-text font-sans transition-colors duration-300">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-all duration-300 hover:translate-x-1 inline-block font-sans"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30 transition-colors duration-300">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm font-sans transition-colors duration-300">
              © 2025 <span 
                className="dark:bg-gradient-to-r dark:from-[#FFFFFF] dark:via-[#D9D9D9] dark:to-[#FFFFFF] dark:bg-clip-text dark:text-transparent light:text-black font-semibold tracking-[0.05em] transition-colors duration-300"
              >
                NEXHAR
              </span>. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground text-sm font-sans transition-colors duration-300">Built with</span>
              <motion.span
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-red-500"
              >
                ♥
              </motion.span>
              <span className="text-muted-foreground text-sm font-sans transition-colors duration-300">and AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-t from-white/10 dark:from-white/10 light:from-black/10 to-transparent blur-3xl pointer-events-none transition-colors duration-300" />
    </footer>
  );
}