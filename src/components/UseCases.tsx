"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Lightbulb, Building2, Video, User, Briefcase } from 'lucide-react';

export default function UseCases() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cases = [
    {
      icon: Lightbulb,
      title: 'Founders',
      description: 'Build your personal brand while focusing on building your company. Let AI handle thought leadership content.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: Building2,
      title: 'Companies',
      description: 'Scale your corporate brand presence across all platforms with consistent, professional content.',
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      icon: Video,
      title: 'Creators',
      description: 'Amplify your content reach and grow your audience without spending hours on social media management.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: User,
      title: 'Personal Brands',
      description: 'Establish yourself as an industry expert with AI-generated content that reflects your unique voice.',
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      icon: Briefcase,
      title: 'Agencies',
      description: 'Manage multiple client brands efficiently with automated content creation and scheduling at scale.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section id="use-cases" ref={ref} className="py-24 relative overflow-hidden">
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
            <span className="text-sm font-semibold gradient-text">Use Cases</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Built For <span className="gradient-text">Everyone</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you're a founder, creator, or enterprise — Nexhar adapts to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cases.map((useCase, index) => (
            <UseCaseCard key={useCase.title} useCase={useCase} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCaseCard({ useCase, index, isInView }: { useCase: any; index: number; isInView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="h-full p-8 rounded-3xl glassmorphism glow-border overflow-hidden relative"
      >
        {/* Gradient overlay on hover */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 bg-gradient-to-br ${useCase.lightGradient} dark:bg-gradient-to-br dark:${useCase.darkGradient}`}
        />
        
        <div className="relative z-10">
          <motion.div
            animate={{
              scale: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.3 }}
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.lightGradient} dark:bg-gradient-to-br dark:${useCase.darkGradient} flex items-center justify-center mb-6 neon-glow`}
            style={{ willChange: isHovered ? 'transform' : 'auto' }}
          >
            <useCase.icon className="w-8 h-8 text-white" />
          </motion.div>
          <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{useCase.description}</p>
        </div>

        {/* Corner accent */}
        <motion.div
          animate={{
            scale: isHovered ? 1.5 : 1,
            opacity: isHovered ? 0.2 : 0,
          }}
          className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${useCase.lightGradient} dark:bg-gradient-to-br dark:${useCase.darkGradient} rounded-full blur-3xl`}
        />
      </motion.div>
    </motion.div>
  );
}