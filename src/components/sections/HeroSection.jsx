import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';

const Hero3D = lazy(() => import('../3d/Hero3D'));

const stats = [
  { value: '43 Years', label: 'Roastery Legacy' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '100%', label: 'Natural Beans' },
  { value: '210°C', label: 'Precision Roasting' },
];

export default function HeroSection({ isPaused = false }) {
  const stageRef = useRef(null);
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow3D(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden pt-32 pb-16 bg-[#F5EFE6] text-espresso-950 paper-grain"
    >
      {/* Warm Parchment & Roasted Studio Vignette for High Outdoor Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FBF9F5] via-[#F4ECE0] to-[#EDE2D3] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[620px] h-[620px] bg-gold-brass/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-caramel/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Main Hero Spread */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Editorial Hierarchy (7 cols) */}
          <div className="lg:col-span-7">
            {/* Small Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-[#8A6220]" />
              <span className="text-[11px] uppercase tracking-editorial font-body font-semibold text-[#7C5618]">
                Since 1984 &nbsp;·&nbsp; 43 Years of Craft &nbsp;·&nbsp; Bengaluru
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight leading-[0.96] text-espresso-950 mb-6">
              THE ART OF <br />
              <span className="font-bold italic text-serif-foil-dark">SOUTH INDIAN</span> <br />
              ROASTING.
            </h1>

            {/* Tagline */}
            <p className="font-display italic text-xl sm:text-2xl text-espresso-700 mb-5 font-light">
              "Coffee with Difference....."
            </p>

            {/* Description */}
            <p className="text-espresso-700 text-base sm:text-lg max-w-lg mb-10 leading-relaxed font-light">
              43 years of artisanal roasting excellence. Hand-selected Arabica and Robusta beans from the shade-grown estates of Coorg and Chikmagalur — roasted to order in Bengaluru for the timeless filter decoction.
            </p>

            {/* Differentiated CTAs */}
            <div className="flex flex-wrap items-center gap-6">
              <a href="#products" className="btn-dark group">
                <span>Explore the Collection</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#heritage"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-espresso-700 hover:text-espresso-950 transition-colors py-2 border-b border-espresso-950/25 hover:border-espresso-950"
              >
                <span>Discover Our Story</span>
              </a>
            </div>
          </div>

          {/* Right: Uncaged 3D Coffee Bean with High-Contrast Studio Pedestal (5 cols) */}
          <div
            ref={stageRef}
            className="lg:col-span-5 relative h-[440px] sm:h-[520px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Bright Cream Studio Halo so the dark roasted bean pops in bright light */}
            <div
              className="absolute inset-4 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,253,249,0.92) 0%, rgba(232,198,157,0.22) 48%, transparent 74%)',
              }}
            />

            {show3D ? (
              <Suspense fallback={null}>
                <Hero3D isPaused={isPaused} />
              </Suspense>
            ) : null}
          </div>
        </div>
      </div>

      {/* Refined Editorial Stats Row (No cards, subtle hairline dividers) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mt-16 pt-8 hairline-light-t">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((item, idx) => (
            <div
              key={item.label}
              className={`text-left ${idx !== 0 ? 'md:pl-8 md:border-l md:border-espresso-950/10' : ''}`}
            >
              <span className="block font-display text-3xl sm:text-4xl font-normal text-espresso-950 tracking-tight">
                {item.value}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-body uppercase tracking-widest text-espresso-600 mt-1 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Scroll Hint */}
      <div className="relative z-10 text-center pt-8">
        <a
          href="#statement"
          className="inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-editorial text-espresso-500 hover:text-espresso-950 transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#8A6220] animate-bounce" />
        </a>
      </div>
    </section>
  );
}
