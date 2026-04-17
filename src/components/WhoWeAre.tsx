"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Rocket, Shield } from 'lucide-react';

export default function WhoWeAre() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Innovation',
      description: 'Cutting-edge artificial intelligence that understands your brand voice and creates authentic content.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: Shield,
      title: 'Trust & Reliability',
      description: 'Enterprise-grade security and consistent performance you can depend on for your brand.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: Rocket,
      title: 'Growth Automation',
      description: 'Set it and forget it. Our AI works 24/7 to grow your presence and engage your audience.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full glassmorphism glow-border mb-6"
          >
            <span className="text-sm font-semibold gradient-text">About Us</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Who We <span className="gradient-text">Are</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nexhar is an AI-powered marketing and personal branding platform that acts as your Chief Marketing Officer. 
            We help founders, startups, brands, and creators automate their entire marketing workflow and scale their online presence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative p-8 rounded-3xl glassmorphism glow-border group"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5,
                }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} flex items-center justify-center mb-6 neon-glow`}
                style={{ willChange: 'transform' }}
              >
                <feature.icon className="w-8 h-8 text-white dark:text-black" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.05 }}
                className={`absolute inset-0 bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} rounded-3xl`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}