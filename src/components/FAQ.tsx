"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import OnboardingModal from '@/components/OnboardingModal';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  const faqs: FAQItem[] = [
    {
      question: "What is Nexhar?",
      answer: "Nexhar is an AI-powered marketing and personal branding platform that works as your personal AI CMO — creating content, managing workflows, and growing your influence across platforms like LinkedIn, Instagram, YouTube, and X."
    },
    {
      question: "Who founded Nexhar?",
      answer: "Nexhar was founded by Harsh Yadav — Founder & CEO, focused on revolutionizing marketing automation and AI-driven personal branding."
    },
    {
      question: "When was Nexhar founded?",
      answer: "Nexhar was founded in 2025 with a mission to democratize brand growth for creators, entrepreneurs, and companies worldwide."
    },
    {
      question: "Who is Nexhar for?",
      answer: "Nexhar supports individual creators, startups, entrepreneurs, and marketing agencies looking to scale content and digital presence with automation."
    },
    {
      question: "What makes Nexhar different?",
      answer: "Nexhar doesn't just generate posts — it builds your entire marketing strategy, schedules your growth, and adapts to your brand voice like a real CMO."
    },
    {
      question: "What platforms does Nexhar support?",
      answer: "We currently support LinkedIn, Instagram, YouTube, and X — with more platforms launching soon."
    },
    {
      question: "How can I get started?",
      answer: "Click \"Try Nexhar\" to sign up and book your personalized growth session with the Nexhar AI CMO."
    },
    {
      question: "How does Nexhar help new founders or creators build a brand from scratch?",
      answer: "Nexhar's AI studies your niche, tone, and audience to design your personal or company narrative — from your first post to your full digital identity. It doesn't just grow your followers — it builds your brand DNA from day one, shaping how your story is seen, remembered, and trusted."
    },
    {
      question: "How does Nexhar's Automation Intelligence help businesses grow faster?",
      answer: "Nexhar doesn't automate tasks blindly — it learns how to automate better. Our Automation Intelligence layer observes how your brand interacts, performs, and evolves, then builds personalized automation models for each business. The result: smarter execution, reduced manual input, and campaigns that continuously self-optimize based on real engagement and audience signals."
    },
    {
      question: "How do Agentic Workflows make Nexhar different from traditional AI tools?",
      answer: "Traditional AI tools create — Nexhar acts. Through Agentic Workflows, our platform connects multiple intelligent agents that plan, create, test, and refine campaigns autonomously. This means your content pipeline runs like a living system — learning, optimizing, and scaling with each iteration, freeing teams from repetitive creative or analytical tasks."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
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

  return (
    <>
      <section ref={ref} className="py-24 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 dark:via-white/5 to-black/5 dark:to-white/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-black/5 dark:bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-black/5 dark:bg-white/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Header */}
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
              <span className="text-sm font-semibold gradient-text">FAQ</span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to know about Nexhar and how it can transform your marketing
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                className="group relative"
              >
                <div className="glassmorphism rounded-2xl overflow-hidden border border-border hover:border-foreground/30 transition-all duration-300">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-4 text-left hover:bg-foreground/5 transition-colors duration-200"
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-lg sm:text-xl font-bold text-foreground group-hover:text-foreground transition-colors">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-6 h-6 text-foreground" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ 
                          height: "auto", 
                          opacity: 1,
                          transition: {
                            height: { duration: 0.4, ease: "easeOut" },
                            opacity: { duration: 0.3, delay: 0.1 }
                          }
                        }}
                        exit={{ 
                          height: 0, 
                          opacity: 0,
                          transition: {
                            height: { duration: 0.3, ease: "easeIn" },
                            opacity: { duration: 0.2 }
                          }
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-6 pt-2">
                          <div className="h-px bg-gradient-to-r from-transparent via-foreground/30 to-transparent mb-4" />
                          <motion.p
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                          >
                            {faq.answer}
                          </motion.p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-foreground/0 to-foreground/0 group-hover:from-foreground/5 group-hover:to-foreground/5 transition-all duration-300 pointer-events-none -z-10" />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <motion.button
              onClick={handleCalendlyClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 sm:px-12 py-4 sm:py-5 bg-transparent border-2 border-foreground rounded-2xl font-bold text-lg sm:text-xl text-foreground overflow-hidden transition-all duration-500 hover:bg-foreground hover:text-background"
              style={{
                boxShadow: '0 0 30px rgba(0, 0, 0, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 0, 0, 0.3), 0 0 80px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 0, 0, 0.2)';
              }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
              
              <span className="relative z-10 flex items-center gap-2">
                Book a Strategy Call
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-4 text-muted-foreground text-sm"
            >
              Start your personalized growth session with Nexhar <span className="dark:text-white light:text-black font-bold transition-colors duration-300">AI CMO</span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      <OnboardingModal isOpen={isOnboardingOpen} onClose={() => setIsOnboardingOpen(false)} />
    </>
  );
}