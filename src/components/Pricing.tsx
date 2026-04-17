"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Sparkles, Zap } from 'lucide-react';

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleCalendlyClick = () => {
    const calendlyUrl = 'https://calendly.com/nexharcompany/new-meeting';
    const isInIframe = window.self !== window.top;
    
    if (isInIframe) {
      window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: calendlyUrl } }, "*");
    } else {
      window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const plans = [
    {
      name: 'Starter',
      subtitle: 'For Creators',
      price: '49',
      description: 'Perfect for individual creators and influencers starting their journey',
      features: [
        '10 social media accounts',
        '30 AI-generated posts/month',
        'Basic analytics dashboard',
        'Content calendar',
        'Email support',
        'Single user access'
      ],
      cta: 'Get Started',
      popular: false,
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    },
    {
      name: 'Growth',
      subtitle: 'For Brands',
      price: '149',
      description: 'Ideal for growing brands and businesses scaling their presence',
      features: [
        'Unlimited social accounts',
        '120 AI-generated posts/month',
        'Advanced analytics & insights',
        'Content calendar & scheduling',
        'Priority support',
        'Up to 5 team members',
        'Custom brand voice training',
        'Multi-platform optimization'
      ],
      cta: 'Get Started',
      popular: true,
      darkGradient: 'from-gray-200 to-gray-400',
      lightGradient: 'from-gray-800 to-gray-600'
    },
    {
      name: 'Enterprise',
      subtitle: 'For Companies',
      price: 'Custom',
      description: 'Complete solution for enterprises and agencies at scale',
      features: [
        'Unlimited everything',
        'Custom post volume',
        'Dedicated account manager',
        'White-label solution',
        'API access',
        'Unlimited team members',
        'Custom integrations',
        'SLA guarantee',
        'Training & onboarding'
      ],
      cta: 'Contact Sales',
      popular: false,
      darkGradient: 'from-white to-gray-300',
      lightGradient: 'from-gray-900 to-gray-700'
    }
  ];

  return (
    <section id="pricing" ref={ref} className="py-24 relative overflow-hidden">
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
            <span className="text-sm font-semibold gradient-text">Pricing Plans</span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Simple, <span className="gradient-text">Scalable Pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your brand. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto perspective-container">
          {plans.map((plan, index) => (
            <PricingCard key={plan.name} plan={plan} index={index} isInView={isInView} onCalendlyClick={handleCalendlyClick} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-foreground" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-foreground" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-foreground" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingCard({ plan, index, isInView, onCalendlyClick }: { plan: any; index: number; isInView: boolean; onCalendlyClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative ${plan.popular ? 'lg:scale-105 z-10' : ''}`}
    >
      {plan.popular && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: index * 0.12 + 0.2 }}
          className="absolute -top-5 left-0 right-0 flex justify-center z-20"
        >
          <div className={`flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r ${plan.lightGradient} dark:bg-gradient-to-r dark:${plan.darkGradient} neon-glow-strong`}>
            <Sparkles className="w-4 h-4 text-white dark:text-black" />
            <span className="text-sm font-bold text-white dark:text-black">Most Popular</span>
          </div>
        </motion.div>
      )}
      
      <motion.div
        animate={{
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.3 }}
        className={`h-full p-8 rounded-3xl overflow-hidden relative ${
          plan.popular 
            ? 'glassmorphism glow-border' 
            : 'glassmorphism border border-border'
        }`}
        style={{ willChange: isHovered ? 'transform' : 'auto' }}
      >
        {/* Background gradient */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.1 : plan.popular ? 0.05 : 0,
          }}
          className={`absolute inset-0 bg-gradient-to-br ${plan.lightGradient} dark:bg-gradient-to-br dark:${plan.darkGradient}`}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.lightGradient} dark:bg-gradient-to-br dark:${plan.darkGradient} flex items-center justify-center`}>
                <Zap className="w-5 h-5 text-white dark:text-black" />
              </div>
              <h3 className="text-3xl font-bold">{plan.name}</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-6">{plan.subtitle}</p>
            <div className="flex items-baseline gap-2 mb-4">
              {plan.price === 'Custom' ? (
                <span className="text-5xl font-bold gradient-text">Custom</span>
              ) : (
                <>
                  <span className="text-5xl font-bold gradient-text">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </>
              )}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{plan.description}</p>
          </div>

          {/* Features */}
          <ul className="space-y-4 mb-8">
            {plan.features.map((feature: string, featureIndex: number) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: index * 0.12 + featureIndex * 0.04 }}
                className="flex items-start gap-3"
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r ${plan.lightGradient} dark:bg-gradient-to-r dark:${plan.darkGradient} flex items-center justify-center mt-0.5`}>
                  <Check className="w-3 h-3 text-white dark:text-black" />
                </div>
                <span className="text-foreground/90">{feature}</span>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              onClick={onCalendlyClick}
              className="w-full relative overflow-hidden bg-transparent border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
              size="lg"
            >
              {plan.cta}
            </Button>
          </motion.div>
        </div>

        {/* Corner glow */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.2 : 0,
            scale: isHovered ? 1.5 : 1,
          }}
          className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${plan.lightGradient} dark:bg-gradient-to-br dark:${plan.darkGradient} rounded-full blur-3xl`}
        />
      </motion.div>
    </motion.div>
  );
}