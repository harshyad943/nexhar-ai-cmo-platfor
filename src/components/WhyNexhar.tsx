"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Calendar, Users, DollarSign, BarChart3 } from 'lucide-react';

export default function WhyNexhar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: Zap,
      title: 'Faster Growth',
      description: 'Accelerate your brand growth 10x faster than traditional methods',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: Calendar,
      title: 'Consistent Presence',
      description: 'Never miss a post with 24/7 automated content creation and scheduling',
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      icon: Users,
      title: 'No Large Teams',
      description: 'Replace entire marketing teams with one AI-powered platform',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      icon: DollarSign,
      title: 'Affordable for Everyone',
      description: 'Enterprise-level marketing at a fraction of the cost',
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      icon: BarChart3,
      title: 'Smart Analytics',
      description: 'Data-driven insights and continuous optimization for better results',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background gradient */}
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
            <span className="text-sm font-semibold gradient-text">Why Choose Us</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Why <span className="gradient-text">Nexhar</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The smartest way to build and scale your brand presence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="p-6 rounded-2xl glassmorphism glow-border group relative overflow-hidden"
            >
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.lightGradient} dark:bg-gradient-to-br dark:${benefit.darkGradient} flex items-center justify-center mb-4`}
                style={{ willChange: 'transform' }}
              >
                <benefit.icon className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              
              {/* Hover gradient */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.05 }}
                className={`absolute inset-0 bg-gradient-to-br ${benefit.lightGradient} dark:bg-gradient-to-br dark:${benefit.darkGradient}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}