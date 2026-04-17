"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Wand2, Target, TrendingUp } from 'lucide-react';

export default function PlatformFeatures() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Wand2,
      title: 'AI Content Generation',
      description: 'Automatically creates premium content for LinkedIn, Instagram, X, YouTube, and more.',
      items: [
        'Brand-aligned copy & captions',
        'Visual content suggestions',
        'Multi-platform optimization',
        'Automated scheduling'
      ],
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: Target,
      title: 'Personal Branding Engine',
      description: 'Builds your online presence based on your goals, niche, and target audience.',
      items: [
        'Custom brand strategy',
        'Voice & tone analysis',
        'Audience targeting',
        'Competitive insights'
      ],
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      icon: TrendingUp,
      title: 'Automation & Growth',
      description: 'Posts content, tracks performance, and scales your reach automatically.',
      items: [
        'Smart scheduling & posting',
        'Performance analytics',
        'Growth optimization',
        'Real-time insights'
      ],
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section id="features" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 dark:via-white/5 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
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
            <span className="text-sm font-semibold gradient-text">Platform Features</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Three Powerful <span className="gradient-text">Pillars</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete automation for your entire marketing workflow
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto perspective-container">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index, isInView }: { feature: any; index: number; isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group h-full"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="h-full p-8 rounded-3xl glassmorphism glow-border overflow-hidden relative"
        style={{ willChange: isHovered ? 'transform' : 'auto' }}
      >
        {/* Animated gradient overlay */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} opacity-0`}
        />

        {/* Icon - GPU optimized */}
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.3 }}
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} flex items-center justify-center mb-6 neon-glow relative`}
          style={{ willChange: isHovered ? 'transform' : 'auto' }}
        >
          <feature.icon className="w-8 h-8 text-white" />
          
          {/* Glow effect */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute inset-0 bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} rounded-2xl blur-xl opacity-50`}
            style={{ willChange: 'transform, opacity' }}
          />
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>

          {/* Features List */}
          <ul className="space-y-3">
            {feature.items.map((item: string, itemIndex: number) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.15 + itemIndex * 0.05 }}
                className="flex items-center gap-3 text-foreground/90"
              >
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.lightGradient} dark:bg-gradient-to-r dark:${feature.darkGradient}`} />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Corner glow */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.2 : 0,
          }}
          className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${feature.lightGradient} dark:bg-gradient-to-br dark:${feature.darkGradient} rounded-full blur-3xl`}
        />
      </motion.div>
    </motion.div>
  );
}