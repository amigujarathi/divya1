"use client";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react"; 
import Globe from "@/components/ui/globe";
import { cn } from "@/lib/utils";

export interface ScrollGlobeProps {
  sections: {
    id: string;
    badge?: string;
    title: string;
    subtitle?: string;
    description: string;
    align?: 'left' | 'center' | 'right';
    features?: { title: string; description: string }[];
    actions?: { label: string; variant: 'primary' | 'secondary'; onClick?: () => void }[];
  }[];
  globeConfig?: {
    positions: { top: string; left: string; scale: number }[];
  };
  className?: string;
}

const defaultGlobeConfig = {
  positions: [
    { top: "50%", left: "75%", scale: 1.4 },
    { top: "25%", left: "50%", scale: 0.9 },
    { top: "15%", left: "90%", scale: 2 },
    { top: "50%", left: "50%", scale: 1.8 },
  ]
};

const parsePercent = (str: string): number => parseFloat(str.replace('%', ''));

export function ScrollGlobe({ sections, globeConfig = defaultGlobeConfig, className }: ScrollGlobeProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [globeTransform, setGlobeTransform] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const animationFrameId = useRef<number>(0);
  const navLabelTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  
  const calculatedPositions = useMemo(() => {
    return globeConfig.positions.map(pos => ({
      top: parsePercent(pos.top),
      left: parsePercent(pos.left),
      scale: pos.scale
    }));
  }, [globeConfig.positions]);

  const updateScrollPosition = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);
    setScrollProgress(progress);

    const viewportCenter = window.innerHeight / 2;
    let newActiveSection = 0;
    let minDistance = Infinity;

    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const rect = ref.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          newActiveSection = index;
        }
      }
    });

    const currentPos = calculatedPositions[newActiveSection] || calculatedPositions[0];
    setGlobeTransform(
      `translate3d(${currentPos.left}vw, ${currentPos.top}vh, 0) translate3d(-50%, -50%, 0) scale3d(${currentPos.scale}, ${currentPos.scale}, 1)`
    );
    setActiveSection(newActiveSection);
  }, [calculatedPositions]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        animationFrameId.current = requestAnimationFrame(() => {
          updateScrollPosition();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollPosition();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      if (navLabelTimeoutRef.current) clearTimeout(navLabelTimeoutRef.current);
    };
  }, [updateScrollPosition]);

  useEffect(() => {
    const initialPos = calculatedPositions[0];
    setGlobeTransform(
      `translate3d(${initialPos.left}vw, ${initialPos.top}vh, 0) translate3d(-50%, -50%, 0) scale3d(${initialPos.scale}, ${initialPos.scale}, 1)`
    );
  }, [calculatedPositions]);

  return (
    <div 
      ref={containerRef}
      className={cn("relative w-full overflow-x-hidden text-foreground", className)}
    >
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-white/5 z-50">
        <div 
          className="h-full bg-gradient-to-r from-teal-500 to-blue-500"
          style={{ 
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: 'left center',
            transition: 'transform 0.15s ease-out',
          }}
        />
      </div>

      {/* Side nav dots */}
      <div className="hidden sm:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-4">
        {sections.map((section, index) => (
          <button
            key={index}
            onClick={() => sectionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className={cn(
              "w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 hover:scale-125",
              activeSection === index
                ? "bg-teal-400 border-teal-400 shadow-lg shadow-teal-400/30"
                : "bg-transparent border-white/30 hover:border-teal-400/60"
            )}
            aria-label={`Go to ${section.badge || `section ${index + 1}`}`}
          />
        ))}
      </div>

      {/* Floating globe */}
      <div
        className="fixed z-10 pointer-events-none will-change-transform transition-all duration-[1400ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{ transform: globeTransform, opacity: activeSection === 3 ? 0.4 : 0.85 }}
      >
        <div className="scale-75 sm:scale-90 lg:scale-100">
          <Globe />
        </div>
      </div>

      {/* Sections */}
      {sections.map((section, index) => (
        <section
          key={section.id}
          ref={(el) => { sectionRefs.current[index] = el; }}
          className={cn(
            "relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 z-20 py-20",
            section.align === 'center' && "items-center text-center",
            section.align === 'right' && "items-end text-right",
            (!section.align || section.align === 'left') && "items-start text-left"
          )}
        >
          <div className="w-full max-w-2xl">
            {section.badge && (
              <span className="inline-block mb-4 px-4 py-1 rounded-full border border-teal-500/30 text-teal-400 text-sm font-medium tracking-widest uppercase bg-teal-500/10">
                {section.badge}
              </span>
            )}
            <h2 className={cn(
              "font-bold mb-6 leading-tight text-white",
              index === 0 ? "text-4xl md:text-6xl lg:text-7xl" : "text-3xl md:text-5xl lg:text-6xl"
            )}>
              {section.subtitle ? (
                <>
                  <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">{section.title}</span>
                  <span className="block text-teal-400 text-[0.65em] font-medium tracking-wide mt-1">{section.subtitle}</span>
                </>
              ) : (
                <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">{section.title}</span>
              )}
            </h2>

            <p className="text-neutral-400 text-lg leading-relaxed mb-8">{section.description}</p>

            {section.features && (
              <div className="space-y-4 mb-8">
                {section.features.map((feature) => (
                  <div key={feature.title} className="p-5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-teal-500/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-teal-400 mt-2 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                        <p className="text-neutral-400 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.actions && (
              <div className={cn("flex flex-col sm:flex-row gap-4", section.align === 'center' && "justify-center")}>
                {section.actions.map((action) => (
                  <button
                    key={action.label}
                    onClick={action.onClick}
                    className={cn(
                      "px-8 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02]",
                      action.variant === 'primary'
                        ? "bg-teal-500 text-black hover:bg-teal-400 shadow-lg shadow-teal-500/20"
                        : "border border-white/20 text-white hover:border-teal-500/50 hover:bg-white/5 backdrop-blur-sm"
                    )}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

// Default export with Revaan-specific content
const reavaan_sections = [
  {
    id: "hero",
    badge: "Welcome",
    title: "Revaan Interiors",
    subtitle: "Pune's Premier Design Studio",
    description: "We create interiors that blend elegance, functionality, and your unique personality — crafting homes and offices that truly feel yours.",
    align: "left" as const,
    actions: [
      { label: "Book Free Consultation", variant: "primary" as const },
      { label: "View Our Work", variant: "secondary" as const },
    ]
  },
  {
    id: "philosophy",
    badge: "Philosophy",
    title: "Design With Purpose",
    description: "Every space tells a story. We listen to yours — your lifestyle, aspirations, and aesthetic — and translate them into thoughtfully crafted interiors that stand the test of time.",
    align: "center" as const,
  },
  {
    id: "services",
    badge: "Services",
    title: "Full-Service",
    subtitle: "Interior Excellence",
    description: "From concept to completion, we manage every detail so you don't have to.",
    align: "left" as const,
    features: [
      { title: "Residential & Commercial Design", description: "Apartments, villas, offices, and retail spaces." },
      { title: "Modular Kitchens & Wardrobes", description: "Precision-engineered for maximum utility and beauty." },
      { title: "Turnkey Project Execution", description: "End-to-end delivery with professional site management." }
    ]
  },
  {
    id: "contact",
    badge: "Contact",
    title: "Let's Build",
    subtitle: "Your Dream Space",
    description: "Call us at +91-9175711826 or email revaaninteriors@gmail.com. Studio located at Wakad, Pune – 411033.",
    align: "center" as const,
    actions: [
      { label: "Get in Touch", variant: "primary" as const },
    ]
  }
];

export default function GlobeScrollDemo() {
  return <ScrollGlobe sections={reavaan_sections} className="bg-black" />;
}
