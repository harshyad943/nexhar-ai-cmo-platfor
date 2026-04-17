'use client';

import { useEffect, useRef, useState } from 'react';

export default function OurPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      {/* Content container */}
      <div className="relative z-10 max-w-[850px] mx-auto px-6 md:px-8">
        <div
          className={`transition-all duration-[800ms] ease-in-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Headline with animated gradient line */}
          <div className="mb-10 md:mb-12">
            <h2 className="font-display font-bold uppercase text-3xl md:text-4xl lg:text-5xl text-center mb-4 text-foreground tracking-tight">
              Our Philosophy
            </h2>
            
            {/* Animated gradient line under headline */}
            <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-foreground/60 to-transparent rounded-full overflow-hidden">
              <div
                className="h-full w-full bg-gradient-to-r from-foreground/0 via-foreground to-foreground/0 rounded-full animate-[shimmer_3s_ease-in-out_infinite]"
              />
            </div>
          </div>

          {/* Body Text */}
          <div className="space-y-6 text-center">
            <p className="text-base md:text-lg leading-[1.8] text-foreground/95 font-normal">
              We live in a world where creativity moves faster than ever — where brands are built overnight and stories spread in seconds. Yet, amidst the noise, authenticity is what stands out.
            </p>
            
            <p className="text-base md:text-lg leading-[1.8] text-foreground/95 font-normal">
              <span className="font-semibold text-foreground">Nexhar was founded on a simple belief:</span> Artificial Intelligence should be the most human thing we build.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-foreground/80 font-normal">
              We don't see AI as a replacement for creators, entrepreneurs, or marketers — but as a creative partner that understands your intent, your audience, and your tone. Nexhar's mission is to bridge the gap between raw ideas and powerful communication by giving individuals and companies an intelligent ally that speaks their language.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-foreground/80 font-normal">
              In every campaign, every strategy, and every piece of content — our systems think, learn, and evolve to express <span className="italic">you</span> better.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-foreground/95 font-normal">
              We believe marketing is not about algorithms chasing metrics; it's about emotions that connect people. Nexhar's AI merges data with empathy, performance with creativity, and automation with meaning.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-foreground font-medium">
              Behind every innovation, there's purpose. Behind every Nexhar tool, there's vision.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-foreground/95 font-normal pt-4">
              Our vision is to create a future where marketing feels effortless, authentic, and alive — powered by intelligence, guided by imagination.
            </p>

            <p className="text-sm md:text-base leading-[1.8] text-muted-foreground font-normal pt-6 italic">
              Founded in 2025 by Harsh Yadav, Nexhar represents the new age of marketing — one where intelligence amplifies expression and every creator has a digital ally capable of turning ambition into impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}