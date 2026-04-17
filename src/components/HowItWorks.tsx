"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { UserCircle, CheckCircle, Rocket } from 'lucide-react';

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      icon: UserCircle,
      title: 'Tell Nexhar Who You Are',
      description: 'Share your brand, goals, niche, and target audience. Our AI learns your unique voice and vision.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      number: '02',
      icon: CheckCircle,
      title: 'Approve Content Strategy',
      description: 'Review and approve your personalized content calendar and marketing strategy crafted by your AI CMO.',
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      number: '03',
      icon: Rocket,
      title: 'Let Your AI CMO Run Your Growth',
      description: 'Sit back and watch as Nexhar creates content, manages posting, and grows your brand on autopilot.',
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-24 relative overflow-hidden">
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
            <span className="text-sm font-semibold gradient-text">How It Works</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Get Started in <span className="gradient-text">3 Simple Steps</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Launch your AI-powered marketing in minutes
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.number} className="relative mb-16 last:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                  {/* Step Number Badge */}
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="flex-shrink-0 relative"
                  >
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.lightGradient} dark:bg-gradient-to-br dark:${step.darkGradient} flex items-center justify-center neon-glow-strong relative overflow-hidden group`}>
                      <span className="text-4xl font-bold text-white dark:text-black relative z-10">{step.number}</span>
                      
                      {/* Animated shine effect */}
                      <motion.div
                        animate={{
                          x: ['-100%', '200%'],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        style={{ willChange: 'transform' }}
                      />
                    </div>
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex-1 w-full"
                  >
                    <div className="p-8 rounded-3xl glassmorphism glow-border hover-lift">
                      <div className="flex items-start gap-6">
                        {/* Icon */}
                        <motion.div
                          animate={{
                            y: [0, -8, 0],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3,
                          }}
                          className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${step.lightGradient} dark:bg-gradient-to-br dark:${step.darkGradient} flex items-center justify-center opacity-90`}
                          style={{ willChange: 'transform' }}
                        >
                          <step.icon className="w-7 h-7 text-white" />
                        </motion.div>
                        
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed text-lg">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Animated Connecting Line */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={isInView ? { height: '64px', opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
                  className="hidden md:block absolute left-12 top-24 w-0.5 h-16 overflow-hidden"
                >
                  <motion.div
                    animate={{
                      y: ['0%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`w-full h-8 bg-gradient-to-b ${step.lightGradient} dark:bg-gradient-to-b dark:${step.darkGradient} blur-sm`}
                    style={{ willChange: 'transform' }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${step.lightGradient} dark:bg-gradient-to-b dark:${step.darkGradient} opacity-30`} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}