import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import Lenis from "@studio-freight/lenis";
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Volume2,
  VolumeX,
} from "lucide-react";
import gsap from "gsap";

// --- Data: Simon Templar Villas ---

const villas = [
  {
    id: "the-alibi",
    name: "The Alibi",
    tagline: "The one closest to the sea",
    description:
      "You hear the waves before you see them. Raw concrete frames an infinity edge that dissolves into the Indian Ocean. Ironwood louvers filter the light into patterns that shift with the hour. Two bedrooms. Both face the water. Neither has curtains — there's nothing to hide from here.",
    templarNote:
      "Templar's favorite, they say. Though no one can confirm he ever slept here.",
    specs: { bedrooms: 2, pool: "Infinity edge", sea: "30 meters" },
    image: "/images/villa-alibi.jpg",
    gallery: ["/images/villa-1.jpg", "/images/villa-5.jpg", "/images/villa-8.jpg"],
  },
  {
    id: "the-halo",
    name: "The Halo",
    tagline: "The one that catches the first light",
    description:
      "Set slightly higher than the others, The Halo catches the first light. A circular opening in the roof casts a perfect ring of sun across the living floor each morning — an accident of architecture, or something more deliberate. Three bedrooms. A courtyard garden you'll never want to leave. The ironwood staircase was carved from a single tree.",
    templarNote:
      "The locals call it 'the one with the eye.' They mean the roof. Probably.",
    specs: { bedrooms: 3, pool: "Private plunge", sea: "50 meters" },
    image: "/images/villa-halo.jpg",
    gallery: ["/images/villa-2.jpg", "/images/villa-3.jpg", "/images/villa-6.jpg"],
  },
  {
    id: "the-calling-card",
    name: "The Calling Card",
    tagline: "The most private of the three",
    description:
      "Walled on all sides, entered through a corridor of frangipani that narrows before it opens. Inside: double-height ceilings, polished concrete, a plunge pool surrounded by volcanic stone. Two bedrooms upstairs, a studio below that could be anything you need it to be.",
    templarNote:
      "A stick figure with a halo was found scratched into the concrete during construction. The workers didn't do it. The architect swears she didn't either.",
    specs: { bedrooms: 2, pool: "Volcanic stone plunge", sea: "40 meters" },
    image: "/images/villa-calling-card.jpg",
    gallery: ["/images/villa-7.jpg", "/images/villa-4.jpg", "/images/villa-5.jpg"],
  },
];

// --- Animation Utilities ---

const slowTransition = {
  duration: 1.5,
  ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
};

interface RevealHeadingProps {
  children?: React.ReactNode;
  className?: string;
}

const RevealHeading = ({ children, className = "" }: RevealHeadingProps) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={slowTransition}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface FadeInProps {
  children?: React.ReactNode;
  delay?: number;
  className?: string;
}

const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  className = "",
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

// --- Interactive Components ---

const ParticleCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<
    {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
      color: string;
    }[]
  >([]);
  const mouse = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      for (let i = 0; i < 2; i++) {
        particles.current.push({
          x: mouse.current.x,
          y: mouse.current.y,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          life: 1,
          size: Math.random() * 3 + 1,
          color: `rgba(201, 168, 76, ${Math.random() * 0.5 + 0.2})`,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.current.length; i++) {
        const p = particles.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.015;
        p.size *= 0.95;

        if (p.life > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else {
          particles.current.splice(i, 1);
          i--;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[60] mix-blend-screen"
    />
  );
};

const AudioController = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/ambient.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.2;

    setTimeout(() => {
      if (audioRef.current) audioRef.current.play().catch(() => setIsPlaying(false));
    }, 2000);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((e) => console.log("Audio play failed:", e));
    }
  };

  return (
    <button
      onClick={toggleAudio}
      className="fixed bottom-8 right-8 z-[70] p-4 rounded-full border border-white/10 bg-[#0A0F0A]/50 backdrop-blur-md text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0F0A] transition-all duration-300 group"
    >
      {isPlaying ? (
        <div className="flex items-center gap-2">
          <Volume2 size={20} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-500 text-xs font-bold uppercase tracking-widest whitespace-nowrap">
            Ambience
          </span>
        </div>
      ) : (
        <VolumeX size={20} />
      )}
    </button>
  );
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setMobileOpen(false);
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "The Story", id: "the-story" },
    { label: "The Villas", id: "the-villas" },
    { label: "Location", id: "location" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[60] transition-all duration-700 ${
          isScrolled
            ? "bg-[#0A0F0A]/90 backdrop-blur-md py-5"
            : "py-8"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center text-[#E8E4DC]">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 z-50 hover:text-[#C9A84C] transition-colors"
          >
            <STMonogram size={30} opacity={1} strokeWidth={2.5} glow />
            <span className="text-xl md:text-2xl font-display font-semibold tracking-widest">
              SIMON TEMPLAR
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 text-base font-semibold uppercase tracking-[0.2em]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("inquire")}
              className="nav-link border border-[#C9A84C]/40 px-8 py-3 hover:bg-[#C9A84C] hover:text-[#0A0F0A] transition-all duration-500"
            >
              Inquire
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden z-50"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0A0F0A] z-50 flex flex-col items-center justify-center gap-10"
          >
            {[...navItems, { label: "Inquire", id: "inquire" }].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-3xl font-display uppercase tracking-widest text-[#E8E4DC] hover:text-[#C9A84C] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const villasRef = useRef<HTMLSpanElement>(null);
  const locationRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Set initial states - text invisible to prevent flash
      gsap.set(
        [taglineRef.current, villasRef.current, locationRef.current, scrollIndicatorRef.current],
        { opacity: 0, y: 40, visibility: "visible" }
      );
      gsap.set(titleRef.current, {
        y: "110%",
        opacity: 1,
        visibility: "visible",
      });
      gsap.set(bgRef.current, { opacity: 0, scale: 0.95 });

      const tl = gsap.timeline({ delay: 0.5 });

      // Phase 1: Background reveals
      tl.to(bgRef.current, {
        opacity: 1,
        scale: 1.05,
        duration: 4,
        ease: "power1.out",
      })

        // Phase 2: Text reveals in sequence
        // Tagline first
        .to(
          taglineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "sine.out",
          },
          "-=2"
        )

        // Title slides up from overflow-hidden
        .to(
          titleRef.current,
          {
            y: "0%",
            duration: 1.2,
            ease: "power3.out",
          },
          "-=1.2"
        )

        // VILLAS fades in
        .to(
          villasRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "sine.out",
          },
          "-=0.6"
        )

        // Location
        .to(
          locationRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "sine.out",
          },
          "-=0.4"
        )

        // Scroll indicator last
        .to(
          scrollIndicatorRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "sine.out",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Background with parallax */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {/* Hero background image */}
        <img
          ref={bgRef}
          src="/images/hero.jpg"
          alt="Simon Templar Villas entrance"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          style={{ opacity: 0 }}
        />

        {/* Cinematic vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, transparent 30%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.7) 100%)",
          }}
        />

        {/* Bottom gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-serif italic text-white text-lg md:text-2xl mb-10 max-w-lg invisible drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          A familiar name etched into the entrance stone — no explanation.
        </p>

        {/* Main title */}
        <div className="overflow-hidden">
          <h1
            ref={titleRef}
            className="text-[14vw] md:text-[10rem] leading-[0.85] font-display text-white font-bold invisible drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            SIMON TEMPLAR
          </h1>
        </div>

        {/* VILLAS subtitle */}
        <span
          ref={villasRef}
          className="block text-3xl md:text-5xl font-display font-semibold tracking-[0.5em] text-[#C9A84C] mt-2 invisible drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
        >
          VILLAS
        </span>

        {/* Location */}
        <p
          ref={locationRef}
          className="text-sm md:text-base tracking-[0.3em] uppercase text-white/70 font-semibold mt-8 invisible drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Pantai Lima, Bali
        </p>

        {/* Scroll indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-12 flex flex-col items-center gap-3 cursor-pointer invisible"
          onClick={() =>
            document
              .getElementById("the-story")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <div className="h-12 w-[1px] bg-white/30" />
          <span className="text-[10px] uppercase tracking-widest text-white/50 hover:text-[#C9A84C] transition-colors">
            Discover
          </span>
        </div>
      </div>
    </section>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#C9A84C] origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

const Preloader = ({ onEnter }: { onEnter: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ovalRef = useRef<SVGEllipseElement>(null);
  const sPathRef = useRef<SVGPathElement>(null);
  const tVertRef = useRef<SVGLineElement>(null);
  const tHorzRef = useRef<SVGLineElement>(null);
  const glowRef = useRef<SVGEllipseElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const [animDone, setAnimDone] = useState(false);

  const a = 24, b = 30;
  const ovalCircumference = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
  const sPathLength = 120;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(ovalRef.current, { strokeDasharray: ovalCircumference, strokeDashoffset: ovalCircumference });
      gsap.set(sPathRef.current, { strokeDasharray: sPathLength, strokeDashoffset: sPathLength, opacity: 1 });
      gsap.set(tVertRef.current, { scaleY: 0, transformOrigin: "50% 0%", opacity: 1 });
      gsap.set(tHorzRef.current, { scaleX: 0, transformOrigin: "50% 50%", opacity: 1 });
      gsap.set(glowRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => setAnimDone(true),
      });

      tl
        .to(ovalRef.current, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power3.inOut",
          delay: 0.6,
        })
        .to(tVertRef.current, { scaleY: 1, duration: 0.6, ease: "power2.out" }, "-=0.8")
        .to(tHorzRef.current, { scaleX: 1, duration: 0.4, ease: "power2.out" }, "-=0.3")
        .to(sPathRef.current, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, "-=0.5")
        .to(glowRef.current, { opacity: 0.4, duration: 0.6, ease: "sine.out" }, "-=0.2")
        .to(glowRef.current, { opacity: 0, duration: 1.0, ease: "sine.in" });
    }, containerRef);

    return () => { ctx.revert(); };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#050605] flex items-center justify-center cursor-pointer"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="flex flex-col items-center">
        <svg width="120" height="144" viewBox="0 0 60 72" fill="none" style={{ filter: "drop-shadow(0 0 20px rgba(212,175,55,0.15))" }}>
          <ellipse
            ref={glowRef}
            cx="30" cy="36" rx="26" ry="32"
            fill="none" stroke="#D4AF37" strokeWidth="3"
            opacity="0"
            style={{ filter: "blur(6px)" }}
          />
          <ellipse
            ref={ovalRef}
            cx="30" cy="36" rx="24" ry="30"
            stroke="#D4AF37" strokeWidth="1.2"
          />
          <line ref={tVertRef} x1="30" y1="22" x2="30" y2="54" stroke="#D4AF37" strokeWidth="1.2" />
          <line ref={tHorzRef} x1="19" y1="22" x2="41" y2="22" stroke="#D4AF37" strokeWidth="1.2" />
          <path ref={sPathRef} d="M38 28 C38 24, 30 22, 26 25 C22 28, 24 32, 30 34 C36 36, 38 40, 38 43 C38 48, 30 50, 26 47 C22 44, 22 42, 22 42" stroke="#D4AF37" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>

        {/* Enter button */}
        <motion.button
          ref={enterRef}
          onClick={onEnter}
          initial={{ opacity: 0, y: 10 }}
          animate={animDone ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-12 group flex flex-col items-center gap-4 text-[#D4AF37] hover:text-[#D4AF37] transition-colors"
        >
          <span className="text-sm tracking-[0.4em] uppercase font-display font-semibold">Enter</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight size={20} strokeWidth={2.5} className="rotate-90" />
          </motion.div>
        </motion.button>
      </div>
    </motion.div>
  );
};

// --- Story Section ---

// ST Monogram SVG — oval with interlocking S and T
const STMonogram = ({ size = 60, opacity = 0.3, strokeWidth = 0.8, glow = false }: { size?: number; opacity?: number; strokeWidth?: number; glow?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 60 72" fill="none" opacity={opacity} style={glow ? { filter: "drop-shadow(0 0 4px rgba(212,175,55,0.6))" } : undefined}>
    {/* Outer oval */}
    <ellipse cx="30" cy="36" rx="24" ry="30" stroke="#D4AF37" strokeWidth={strokeWidth} />
    {/* T vertical */}
    <line x1="30" y1="22" x2="30" y2="54" stroke="#D4AF37" strokeWidth={strokeWidth} />
    {/* T horizontal bar */}
    <line x1="19" y1="22" x2="41" y2="22" stroke="#D4AF37" strokeWidth={strokeWidth} />
    {/* S curve — top half curves left, bottom half curves right */}
    <path d="M38 28 C38 24, 30 22, 26 25 C22 28, 24 32, 30 34 C36 36, 38 40, 38 43 C38 48, 30 50, 26 47 C22 44, 22 42, 22 42" stroke="#D4AF37" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />
  </svg>
);

const HaloDivider = () => (
  <div className="flex justify-center py-16">
    <STMonogram size={60} opacity={0.7} strokeWidth={1.2} />
  </div>
);

const StoryImage = ({ src, alt = "" }: { src: string; alt?: string }) => (
  <div className="aspect-[3/4] bg-gradient-to-br from-[#1a1a1a] to-[#0A0F0A] border border-white/5 overflow-hidden">
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover opacity-0"
      onLoad={(e) => ((e.target as HTMLImageElement).style.opacity = "1")}
      style={{ transition: "opacity 1s" }}
    />
  </div>
);

const Story = () => {
  return (
    <section id="the-story" className="bg-[#0A0F0A] py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">

        {/* 1. Opening monogram */}
        <div className="max-w-3xl mx-auto text-center pt-8 pb-12">
          <HaloDivider />
        </div>

        {/* 2. "Simon says..." + opening paragraph */}
        <div className="max-w-3xl mx-auto pb-10 md:pb-14">
          <FadeIn>
            <p className="text-lg tracking-[0.3em] uppercase text-[#C9A84C] font-display mb-6">
              Simon says…
            </p>
          </FadeIn>
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              The name was there before the concrete dried. Before the ironwood was cut, before the first architect set foot on the land. Someone — no one remembers who — scratched two letters into the wet foundation with a stick. <span className="text-white">S</span> and <span className="text-white">T</span>. And then walked away.
            </p>
          </FadeIn>
        </div>

        {/* 4. SIMON TEMPLAR — big reveal */}
        <div className="max-w-3xl mx-auto text-center py-10 md:py-14">
          <RevealHeading className="text-4xl md:text-6xl font-display text-white font-bold">
            SIMON TEMPLAR
          </RevealHeading>
        </div>

        {/* 5. "Two words..." paragraph */}
        <div className="max-w-3xl mx-auto py-8 md:py-12">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Two words. No title, no explanation, no business card. Just a name that kept surfacing — in conversations at the warung down the road, in the margin of a contractor&apos;s notebook, in a text message with no sender. The kind of name that doesn&apos;t introduce itself but somehow everyone already knows.
            </p>
          </FadeIn>
        </div>

        {/* 6+7. Pererenan & Pantai Lima — two columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-8 md:py-12">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Pererenan doesn&apos;t announce itself. It sits on the western coast of Bali like someone who arrived at the party early and chose the quietest corner. The surfers know it. The long-stay expats know it. The weekend crowd from Seminyak does not. There are no velvet ropes here. No signs. Just rice paddies giving way to black-sand coastline, and the sound of the Indian Ocean doing what it has always done.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Pantai Lima is quieter still. A lane, really. A few hundred metres from the shoreline. The kind of place where the roosters are louder than the traffic, because there is no traffic. Frangipani petals on the path. A temple bell in the distance. The air smells like salt, incense, and wet earth after rain.
            </p>
          </FadeIn>
        </div>

        {/* 8. Dramatic line */}
        <div className="max-w-3xl mx-auto text-center py-12 md:py-16">
          <RevealHeading className="text-3xl md:text-5xl font-display text-white">
            This is where the villas appeared.
          </RevealHeading>
        </div>

        {/* 9. "Not built — appeared..." paragraph */}
        <div className="max-w-3xl mx-auto py-8 md:py-12">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Not built — appeared. That&apos;s what the neighbours say, though they smile when they say it. One season there was nothing. The next, there were walls. Raw concrete, still breathing. Ironwood frames that looked like they&apos;d been growing there for decades. Pools that reflected the sky so perfectly you couldn&apos;t tell where the water ended and the air began.
            </p>
          </FadeIn>
        </div>

        {/* 10. Short lines + architect quote — two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto py-8 md:py-12 items-center">
          <div className="space-y-3 text-center md:text-left">
            <FadeIn>
              <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
                Brutalist, but gentle.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
                Urban, but wild.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
                Designed down to the millimetre — then left to weather.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <blockquote className="border-l-2 border-[#C9A84C]/60 pl-6 md:pl-8">
              <p className="text-lg md:text-xl font-serif text-[#C9A84C]/80 italic leading-relaxed">
                &ldquo;He sent me three things,&rdquo; the architect says. &ldquo;A Tadao Ando sketch, a Balinese offering tray, and a still from a Jean-Pierre Melville film. No brief. Just those three images and a note that said: <span className="text-[#C9A84C]">you&apos;ll understand</span>.&rdquo;
              </p>
            </blockquote>
          </FadeIn>
        </div>

        {/* 12. "She laughs..." */}
        <div className="max-w-3xl mx-auto py-8 md:py-12">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              She laughs when she says it. But she doesn&apos;t look at you. She looks at the walls. As if they might say something back.
            </p>
          </FadeIn>
        </div>

        {/* Gold italic line */}
        <div className="max-w-3xl mx-auto text-center py-10 md:py-14">
          <FadeIn>
            <p className="text-lg tracking-[0.3em] uppercase text-[#C9A84C] font-display">
              Details that weren&apos;t planned, but feel inevitable.
            </p>
          </FadeIn>
        </div>

        {/* 18. Journal entry */}
        <div className="max-w-3xl mx-auto py-8 md:py-12">
          <FadeIn>
            <blockquote className="border-l-2 border-[#C9A84C]/60 pl-6 md:pl-8">
              <p className="text-lg md:text-xl font-serif text-[#C9A84C]/80 italic leading-relaxed">
                A scent of salt and timber. A curve in a wall that wasn&apos;t on the drawing. A door handle that fits your hand like it was cast from your grip. The shape of the shadow at 4pm — as if someone calculated exactly where the sun would fall on exactly this date, in exactly this life.
              </p>
            </blockquote>
          </FadeIn>
        </div>

        {/* 19. Taksu paragraph */}
        <div className="max-w-3xl mx-auto py-8 md:py-12">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              The Balinese have a word for it: <span className="text-white font-display not-italic">taksu</span>. The spirit that enters a place when every element is in balance. You can&apos;t design it. You can&apos;t buy it. But sometimes — rarely — it shows up uninvited and decides to stay. The locals say these villas have it. They say it with a kind of respect that has nothing to do with architecture.
            </p>
          </FadeIn>
        </div>

        {/* 20. Closing three lines */}
        <div className="max-w-3xl mx-auto text-center py-10 md:py-14 space-y-4">
          <FadeIn>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Some say he still lives around here.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-xl md:text-2xl font-serif text-gray-300/80 italic leading-relaxed">
              Others say he never existed at all.
            </p>
          </FadeIn>
        </div>

        {/* 21. Closing monogram */}
        <div className="max-w-3xl mx-auto text-center pt-8 pb-4">
          <HaloDivider />
        </div>

      </div>
    </section>
  );
};

// --- Villas Section ---

const VillaItem = ({ villa, index }: { villa: typeof villas[0]; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="min-h-screen flex items-center py-24 relative overflow-hidden">
      {/* Alternating background */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          isEven ? "from-[#0A0F0A] to-[#0F1310]" : "from-[#0F1310] to-[#0A0F0A]"
        }`}
      />

      <div
        className={`container mx-auto px-6 md:px-12 flex flex-col ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        } items-start gap-8 md:gap-24 relative z-10`}
      >
        {/* Mobile: Title above image */}
        <div className="w-full md:hidden">
          <FadeIn>
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase">
              {villa.name}
            </span>
          </FadeIn>
          <RevealHeading className="mb-4">
            <h2 className="text-4xl font-display text-white leading-none">
              {villa.name}
            </h2>
          </RevealHeading>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 relative">
          <div className="group overflow-hidden relative aspect-[3/4] md:aspect-[4/5] shadow-2xl shadow-black/50">
            <img
              src={villa.image}
              alt={villa.name}
              className="w-full h-full object-cover saturate-[0.7] group-hover:saturate-100 transition-all duration-[2s] scale-105 group-hover:scale-100"
            />
            <div
              className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
              style={{
                boxShadow:
                  "inset 0 0 0 1px rgba(201,168,76,0.3), inset 0 0 30px 0 rgba(201,168,76,0.1)",
              }}
            />
          </div>
          {/* Gallery thumbnails */}
          {villa.gallery && (
            <FadeIn delay={0.3}>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {villa.gallery.map((src, i) => (
                  <div key={i} className="group overflow-hidden aspect-square">
                    <img
                      src={src}
                      alt={`${villa.name} ${i + 1}`}
                      className="w-full h-full object-cover saturate-[0.6] group-hover:saturate-100 transition-all duration-1000 scale-105 group-hover:scale-100"
                    />
                  </div>
                ))}
              </div>
            </FadeIn>
          )}
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2">
          {/* Desktop: Title here */}
          <div className="hidden md:block">
            <RevealHeading className="mb-4">
              <h2 className="text-5xl md:text-6xl font-display text-white leading-none">
                {villa.name}
              </h2>
            </RevealHeading>
          </div>

          <FadeIn delay={0.2}>
            <p className="text-xl md:text-2xl text-white/70 font-serif italic mb-8 leading-relaxed">
              "{villa.tagline}"
            </p>

            <p className="text-base md:text-lg text-gray-300 font-serif leading-relaxed mb-6">
              {villa.description}
            </p>

            <p className="text-base md:text-lg text-gray-500 font-serif italic leading-relaxed mb-8">
              {villa.templarNote}
            </p>

            {/* Specs row */}
            <div className="flex items-center gap-6 text-sm uppercase tracking-[0.2em] text-gray-400 mt-8">
              <span>{villa.specs.bedrooms} Bedrooms</span>
              <span className="text-[#C9A84C]/30">|</span>
              <span>{villa.specs.pool}</span>
              <span className="text-[#C9A84C]/30">|</span>
              <span>{villa.specs.sea} to sea</span>
            </div>

            {/* CTA button */}
            <a
              href="#inquire"
              className="group flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-white hover:text-[#C9A84C] transition-colors mt-10"
            >
              <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
              </div>
              Inquire About This Villa
            </a>
          </FadeIn>
        </div>
      </div>

    </div>
  );
};

const Villas = () => (
  <section id="the-villas" className="bg-[#0A0F0A] relative">
    {/* Section header */}
    <div className="py-16 text-center">
      <RevealHeading>
        <span className="text-4xl md:text-6xl font-display text-white">THE VILLAS</span>
      </RevealHeading>
      <FadeIn delay={0.2}>
        <p className="mt-3 text-gray-400 font-serif text-xl md:text-2xl italic max-w-xl mx-auto px-6">
          Three spaces, one invisible thread. Each with its own character — and its own secrets.
        </p>
      </FadeIn>
    </div>

    {villas.map((villa, index) => (
      <VillaItem key={villa.id} villa={villa} index={index} />
    ))}
  </section>
);

// --- Location Section ---

const LocationMap = () => (
  <svg viewBox="100 300 1800 1120" width="100%" xmlns="http://www.w3.org/2000/svg" overflow="visible">
    <defs>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&display=swap');
        .place-label { font-family: 'Cinzel', serif; fill: #C9A84C; font-size: 28px; letter-spacing: 5px; text-transform: uppercase; }
        .place-label-small { font-family: 'Cormorant Garamond', serif; fill: #C9A84C; font-size: 22px; letter-spacing: 2px; }
        .ocean-text { font-family: 'Cormorant Garamond', serif; fill: #C9A84C; font-size: 38px; letter-spacing: 22px; opacity: 0.25; font-style: italic; }
      `}</style>
      <pattern id="waves" x="0" y="0" width="120" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(2)">
        <path d="M0 10 Q30 2 60 10 Q90 18 120 10" stroke="#C9A84C" strokeWidth="0.4" fill="none" opacity="0.05"/>
      </pattern>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.25"/>
        <stop offset="100%" stopColor="#C9A84C" stopOpacity="0"/>
      </radialGradient>
    </defs>

    {/* Background + waves */}
    <rect x="100" y="300" width="1800" height="1120" fill="#0A0F0A"/>
    <rect x="100" y="300" width="1800" height="1120" fill="url(#waves)"/>

    {/* Bali coastline */}
    <g transform="translate(0,672.63782)" fill="none" stroke="#C9A84C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Main island */}
      <path opacity="0.55" d="m 224.73688,-244.48019 8.50203,-4.81781 7.36842,0.2834 2.83401,-1.417 4.81781,1.417 33.1579,3.40081 5.10122,-4.81781 5.66802,1.1336 5.38461,5.10121 0,3.68422 3.40081,0 29.47369,40.52632 -0.8502,4.53441 -7.93522,7.36842 3.40081,0.85021 -2.26721,5.38461 3.68421,3.96762 4.25101,0.8502 4.81782,-0.8502 14.45344,-12.75304 0.5668,-3.40081 6.23482,-1.70041 5.95142,-7.08502 6.80162,-2.26721 3.68421,2.26721 0,7.08502 4.81782,4.53442 7.65182,-4.81782 -1.7004,-2.26721 -7.65183,0 -0.2834,-5.95141 4.81782,-3.11741 4.53441,-1.70041 4.25101,-1.1336 1.41701,-5.10122 14.45344,-4.25101 6.51822,1.1336 4.81782,4.25102 -1.98381,6.80162 -0.8502,8.21862 2.2672,3.40081 5.66802,-3.96761 1.70041,2.83401 3.96761,0.2834 1.417,-4.53442 8.50203,-2.834 -0.2834,-6.51822 2.83401,0 3.96761,-6.51822 2.26721,5.95141 12.75303,2.26721 4.81782,3.68421 1.7004,4.81782 5.10122,3.40081 4.25101,-3.11741 -0.2834,-4.81782 1.98381,-1.9838 4.53441,7.08502 4.53442,4.25101 3.68421,5.66802 5.10121,0.2834 3.11741,-1.98381 1.70041,2.26721 12.18623,3.68421 7.08503,-3.40081 13.60324,-1.1336 5.95141,2.26721 6.23482,5.66801 3.96762,1.13361 5.66801,5.38461 4.53442,-0.8502 0.5668,-4.25101 3.11741,-1.98381 0.5668,1.1336 -1.70041,3.40081 1.41701,3.11741 6.80162,2.26721 3.11741,-0.5668 13.88664,4.53441 17.28745,10.76924 6.80162,-1.70041 15.02025,5.38462 4.25101,0 38.54252,11.05263 4.25101,3.68421 7.93523,0.5668 1.7004,-0.8502 1.70041,0.2834 1.1336,4.25101 6.23482,4.25102 4.25101,-1.13361 4.53442,-5.66801 2.2672,0.8502 -1.417,3.40081 2.26721,2.83401 6.23481,0.8502 1.98381,-3.68421 1.70041,0 7.93522,4.81781 13.31984,2.55061 17.57085,-1.1336 20.40487,-8.50203 8.21862,-0.2834 7.65182,-3.11741 0,-1.9838 2.83401,-1.70041 3.96761,1.70041 22.38867,-4.25102 8.50203,3.40081 14.45344,-1.7004 28.34009,-0.5668 16.43725,-1.41701 7.93522,-4.81781 9.63563,-0.2834 4.81782,-3.11741 5.10121,-10.76923 11.90284,0 6.23482,-2.83401 3.68421,-7.65183 6.80162,-3.96761 8.78543,-7.36842 8.21862,-2.26721 4.25101,-3.96761 0,-4.25101 9.35223,-6.23482 2.83401,-6.80162 11.33604,-12.75304 5.38461,-2.26721 1.98381,-3.40081 11.05268,-9.06883 5.668,-1.7004 30.3239,-23.80567 2.2672,-3.68421 3.1174,0.8502 5.668,-0.2834 8.2186,-3.11741 31.7409,-17.28746 33.1579,-3.1174 24.0891,15.02024 4.5344,0.2834 30.3239,10.48583 13.8866,0.85021 18.7045,3.68421 11.336,5.66801 8.7855,8.21863 6.8016,1.417 12.753,7.08503 15.8705,1.1336 8.2186,4.25101 4.5344,0 6.2348,3.96761 17.0041,-1.7004 4.5344,1.1336 4.5344,8.21863 5.1012,2.83401 8.2186,8.21862 12.4697,1.1336 10.7692,3.40081 5.3846,3.96762 9.0689,0.2834 15.0202,6.51822 14.17,7.93522 1.7004,3.96761 4.5345,1.70041 16.1538,2.26721 28.3401,10.48583 5.3846,7.93522 4.5344,3.96761 10.2025,8.21863 16.1538,2.55061 7.9352,10.76923 8.5021,1.7004 3.1174,1.98381 8.2186,14.17004 34.0081,17.004063 26.0729,14.45344 6.5182,5.95142 1.7004,5.38461 20.4049,19.27126 9.0688,12.75304 5.3846,13.60324 4.8178,2.55061 8.502,8.21863 2.5507,5.38461 13.8866,11.61944 1.1336,7.93522 10.7692,18.70446 8.7855,4.25101 7.3684,8.78543 18.1376,1.1336 3.1174,4.25101 4.8179,-1.7004 7.6518,7.93522 7.085,1.41701 6.5182,3.68421 9.6357,9.63563 11.336,3.68421 1.9838,10.20243 11.336,11.05263 -1.1336,7.36843 2.2672,13.31984 -3.1174,2.2672 0.2834,3.11741 1.417,3.40081 -6.8016,12.18624 -5.9514,2.83401 0,6.80162 -4.251,1.7004 -1.1336,6.23482 -7.085,4.53442 -2.2673,5.66801 -5.3846,3.11741 -15.0202,11.61944 -11.9029,3.68421 -8.502,6.51822 -22.3886,8.50203 -0.8503,8.21862 -4.251,6.23482 -15.8704,12.75304 -7.9352,22.67207 1.9838,4.25101 -2.5506,0.5668 -4.5345,-3.11741 -30.0404,15.02025 -1.7004,-2.83401 -32.3077,-11.61944 -9.0689,1.41701 -9.3522,-5.66802 -6.8016,-0.2834 -21.2551,7.93522 -6.2348,6.51822 -1.1336,7.65183 4.251,2.5506 3.1174,9.63563 0.2834,5.66802 -1.1336,0.5668 -1.9838,-3.96761 -4.251,1.70041 2.5506,3.96761 -1.1336,7.08502 -33.7247,11.61943 -10.7692,0 -11.0527,3.96762 -18.1376,19.83806 -22.3887,5.95142 -33.4413,1.7004 -8.2186,-2.26721 -24.3725,-0.8502 -9.919,2.55061 -11.9029,5.95142 -5.1012,4.81781 -4.5344,10.20243 -9.919,4.53442 -3.6842,2.834 -11.6195,6.23482 -6.2348,10.20243 -21.8219,12.75304 -1.1336,3.68421 -19.2712,18.42106 -21.8219,15.58705 -7.9352,11.33603 -0.2834,4.53442 4.5344,10.48583 -1.1336,6.51822 3.6842,11.61943 -2.834,15.02025 -4.251,5.10121 -10.2024,4.81782 -3.4008,0 -0.2834,-1.98381 -5.6681,-0.2834 -4.8178,5.38462 -9.919,5.10121 -7.085,0.2834 -3.4008,4.25102 3.9676,3.11741 -1.417,1.9838 -3.9676,-2.5506 -4.2511,1.7004 -5.3846,0 -2.5506,9.63563 -4.5344,1.7004 5.3846,1.70041 0,2.83401 -2.5506,7.93522 -5.9514,-0.2834 1.1336,-9.35223 -2.2672,-1.1336 -1.1336,-0.2834 -5.0674,1.81109 -3.4008,3.98646 -1.3088,3.40133 -0.4592,9.10207 1.7342,10.88934 4.251,8.50202 7.6518,7.65183 5.9514,5.66801 2.2672,5.66802 -0.2834,2.26721 6.5182,1.417 -3.1174,-3.40081 -3.4008,-11.05263 4.8178,-3.40081 -3.1174,-7.36842 0.5668,-7.08503 1.1336,-2.834 -0.8502,-3.68422 2.2672,-2.834 4.8178,0.2834 2.2673,9.63563 0.2834,14.45344 3.9676,16.43725 3.4008,1.70041 4.8178,12.18623 3.4008,-0.2834 0.5668,2.26721 -1.1336,1.7004 4.5344,1.41701 0,3.11741 -4.8178,-0.85021 -4.8178,3.96762 -1.1336,6.23482 -6.5182,6.23481 -3.4008,5.95142 -5.9515,12.18624 -15.8704,6.23482 -7.9352,5.38461 -9.9191,1.98381 -13.6032,4.81782 -15.8705,1.7004 -19.5546,-1.1336 -26.9231,-0.85021 -18.4211,-2.2672 -28.9068,-9.91903 -1.1336,-5.95142 -2.5507,-4.25101 0.8503,-9.35223 5.3846,-9.06883 9.0688,-0.2834 4.8178,-4.25101 4.251,0.8502 6.5182,-4.25101 7.6519,-4.81782 1.9838,-10.20243 2.2672,-2.26721 1.417,0.56681 4.5344,-3.68422 8.7854,-0.8502 1.7004,-3.96761 4.5344,-0.8502 6.2349,-7.36843 9.0688,0 8.2186,1.41701 5.668,1.1336 4.8178,-4.81781 3.6843,-10.76923 0.2834,-11.61944 -3.9677,-5.10122 -7.6518,-5.95141 -7.6518,0 -1.1336,-3.96762 8.502,-0.5668 2.834,-10.48583 2.834,-9.35223 6.5183,-9.35223 -3.1175,-14.17004 -6.5182,-16.15385 -8.7854,-11.90283 -9.3522,-14.17005 -9.6357,-11.61943 -16.7206,-13.88664 -11.0526,-9.06883 -17.0041,-7.65183 -4.5344,-10.20243 -5.3846,-4.53441 -10.2025,-17.00405 -0.5668,-8.21863 -3.68417,-2.5506 -1.9838,0.2834 -9.91903,-13.60325 -23.23887,-20.68826 -25.78948,-21.82186 -15.87045,-10.20244 -12.75304,-11.33603 -7.93522,-3.11741 -2.26721,-0.5668 -0.2834,-4.25101 -1.70041,0 -0.5668,-4.81782 -17.85425,-17.57085 -6.23482,-3.11741 -4.53441,-7.08502 -9.35223,-5.95142 -6.23482,0 -0.8502,-3.40081 -5.38462,-2.55061 -11.61944,-12.18624 1.70041,-1.7004 -11.05263,-9.06883 -15.30365,-10.20243 -9.63563,-2.55061 -12.75304,-9.63563 -23.80567,-12.18623 -7.08502,-0.2834 -39.10932,-14.45345 -15.02025,-3.40081 -11.33603,-0.5668 -6.51822,-4.81782 -2.26721,-0.2834 -1.7004,-6.51822 -5.38462,-1.417 -6.80162,-3.68421 -2.26721,-7.08502 -5.38461,-3.68421 -12.46964,-3.40081 -26.07288,-5.66802 -18.98786,-5.66802 -18.13765,-3.40081 -10.20243,-0.2834 -35.70851,0.8502 -26.35628,1.98381 -27.20649,6.51822 -19.83806,3.96761 -20.12146,-0.8502 -18.13765,-3.96761 -3.96761,-0.56681 -5.95142,0.2834 -10.48583,-2.2672 -7.08503,-4.53442 -1.417,-3.11741 -7.93522,-7.08502 1.1336,-2.83401 -0.5668,-0.8502 1.417,-3.11741 -14.17004,-15.02024 -8.78543,-5.10122 0,-2.55061 -12.18623,-12.75304 -1.70041,-8.21862 -6.51822,-5.95142 -14.73684,-5.38461 -10.76924,-9.06883 -0.2834,-6.23482 0,-6.80162 3.68421,-5.95142 -1.9838,-8.78543 -11.90284,-9.06882 -17.57085,-18.70446 -7.08502,-4.81782 -0.2834,-2.5506 -7.93523,-5.38462 -2.26721,-6.51822 -1.7004,-3.11741 0,-5.10121 -8.21863,-12.46964 -4.53441,-9.06883 -7.36842,-4.81781 -3.96761,-8.50203 -8.21863,-7.93522 -6.80162,-14.73685 -7.65182,-30.32389 -1.98381,-3.40081 0.5668,-3.40081 -5.66801,-4.25101 -0.85021,-4.25102 -1.9838,-3.68421 0.5668,-5.95142 1.9838,-3.68421 3.96762,-6.80162 1.9838,0.2834 0,3.68421 3.68421,2.55061 4.25102,6.23482 -0.2834,6.51822 -3.68421,1.98381 -0.28341,2.5506 1.98381,0.85021 3.11741,-1.70041 6.23482,-1.1336 9.06883,-13.88664 1.9838,0.8502 -0.5668,4.81781 4.81782,-2.2672 5.38461,-4.53442 -7.08502,-4.25101 -2.83401,0.5668 -1.1336,-3.40081 -7.36842,1.1336 -9.06883,-4.53441 -1.13361,-10.48583 1.98381,-3.68421 -0.2834,-5.10122 -2.55061,-10.76923 -5.95142,-6.80162 -7.65182,-8.50203 0.8502,-3.11741 0.5668,-7.65182 1.41701,-6.23482 -0.5668,-3.68421 z"/>

      {/* Nusa Penida */}
      <path opacity="0.3" d="m 1490.5956,449.18699 -4.2299,13.11251 -4.2298,0 -5.4988,3.38387 -12.6895,15.65041 0.8459,2.96088 -2.5379,0 -3.8068,4.65283 0.423,1.69193 -2.5379,0 -6.3448,7.19073 2.5379,4.22984 -10.1516,5.07581 -3.3839,3.38387 -0.423,4.22984 5.0758,3.38387 -6.3447,4.65283 2.1149,1.69193 6.3448,-0.84597 -0.846,2.11492 3.8068,0.84597 -5.4987,10.15162 0.8459,5.0758 17.7653,-2.11491 5.4988,4.22983 1.269,5.07581 5.0758,-2.11492 7.1907,8.45968 4.2299,1.26895 -1.269,8.45968 10.1516,4.65283 4.2299,-2.11492 6.3447,7.61371 10.1516,0 11.8436,8.0367 5.0758,6.34476 -1.2689,4.65282 4.6528,0.84597 0.423,9.30564 8.8826,-3.38387 5.4988,1.69194 8.0367,1.26895 6.3448,4.65282 7.6137,0 3.8068,4.22984 5.0758,0.42299 5.0759,7.19073 7.1907,-1.69194 4.6528,1.69194 4.6528,5.49879 7.6137,0.84597 2.115,-2.11492 -1.269,-1.69194 2.1149,0.42298 2.5379,-1.26895 -0.423,-3.80685 4.2299,-0.84597 2.9609,-4.22984 7.6137,-1.26895 -0.846,-3.38388 1.269,-1.26895 -1.692,-6.76774 2.115,-4.65283 -0.423,-4.65282 3.3838,-0.84597 1.269,-6.34476 4.6528,0 2.5379,-3.38387 0,-2.5379 4.6528,-5.49879 5.9218,2.96088 4.2299,1.26896 1.6919,2.96088 2.1149,-3.80685 -5.9218,-6.34476 2.115,-5.07581 -5.9218,-8.88266 1.6919,-3.38388 -2.1149,-3.80685 0,-2.53791 -8.4597,-11.84355 -4.2298,-1.26895 -1.269,-5.49879 -13.1125,-11.42057 -5.0758,-2.5379 -2.1149,-3.38387 -0.423,-8.0367 -5.4988,-2.5379 -0.8459,-3.38388 -3.8069,-4.65282 -2.1149,-0.84597 -2.1149,-15.22742 -6.7678,-11.42057 -5.4988,-8.45968 -10.1516,-6.34476 -16.0734,-0.42298 -9.7286,4.22984 -10.9976,1.69193 -14.3815,0.42299 -14.8044,-3.38387 -11.8435,-3.80686 z"/>

      {/* Small islands */}
      <path opacity="0.2" d="m 1443.6443,436.92046 21.1492,4.22984 4.2299,3.80685 0.8459,4.22984 -3.8068,8.45968 -11.8436,7.61371 -5.9217,1.69194 -6.3448,8.45968 -10.5746,0 -6.3448,0 -3.3838,-2.96089 -2.9609,0.84597 -2.9609,-5.07581 0.846,-2.5379 -2.9609,-3.80686 5.0758,-1.69193 2.9609,1.26895 2.9609,-4.22984 3.3838,2.96089 4.6529,-2.96089 3.3838,0 2.5379,-2.11492 0.846,-12.68952 z"/>
      <path opacity="0.2" d="m 1459.7177,467.3753 -6.3447,2.11492 -1.269,2.11492 -9.7286,5.4988 -2.1149,3.80685 -9.3057,2.11492 -4.2298,8.45968 2.1149,3.80686 7.1907,2.11492 0.423,-3.38388 3.3839,-0.84596 1.2689,-3.38387 2.9609,-0.42299 11.8436,-10.5746 z"/>
    </g>

    {/* Villa marker - Pantai Lima */}
    <circle cx="1051" cy="1105" r="60" fill="url(#glow)"/>
    <circle cx="1051" cy="1105" r="8" fill="#C9A84C" opacity="0.6">
      <animate attributeName="r" values="8;30" dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.6;0" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1051" cy="1105" r="7" fill="#C9A84C"/>

    {/* Leader line */}
    <line x1="1044" y1="1095" x2="920" y2="1010" stroke="#C9A84C" strokeWidth="0.8" opacity="0.35"/>
    <text x="920" y="1000" className="place-label" fontSize="30" letterSpacing="6" opacity="0.9" textAnchor="end">Simon Templar</text>
    <text x="920" y="1028" className="place-label-small" opacity="0.4" textAnchor="end">Pantai Lima, Pererenan</text>

    {/* Denpasar */}
    <circle cx="1159" cy="1127" r="5" fill="#C9A84C" opacity="0.25"/>
    <text x="1181" y="1133" className="place-label" fontSize="22" opacity="0.3">Denpasar</text>

    {/* Ubud */}
    <circle cx="1218" cy="926" r="5" fill="#C9A84C" opacity="0.25"/>
    <text x="1240" y="932" className="place-label" fontSize="22" opacity="0.3">Ubud</text>

    {/* Seminyak */}
    <circle cx="1106" cy="1153" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="1123" y="1173" className="place-label-small" opacity="0.22">Seminyak</text>

    {/* Canggu */}
    <circle cx="1069" cy="1100" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="1069" y="1085" className="place-label-small" opacity="0.22" textAnchor="middle">Canggu</text>

    {/* Kuta */}
    <circle cx="1106" cy="1192" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="1123" y="1209" className="place-label-small" opacity="0.2">Kuta</text>

    {/* Uluwatu */}
    <circle cx="1005" cy="1322" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="1022" y="1336" className="place-label-small" opacity="0.2">Uluwatu</text>

    {/* Sanur */}
    <circle cx="1219" cy="1148" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="1237" y="1154" className="place-label-small" opacity="0.2">Sanur</text>

    {/* Lovina */}
    <circle cx="933" cy="490" r="4" fill="#C9A84C" opacity="0.2"/>
    <text x="933" y="476" className="place-label-small" opacity="0.2" textAnchor="middle">Lovina</text>

    {/* Candidasa */}
    <circle cx="1586" cy="931" r="3" fill="#C9A84C" opacity="0.15"/>
    <text x="1606" y="937" className="place-label-small" opacity="0.15">Candidasa</text>

    {/* Amed */}
    <circle cx="1687" cy="733" r="3" fill="#C9A84C" opacity="0.15"/>
    <text x="1660" y="721" className="place-label-small" opacity="0.15">Amed</text>

    {/* Nusa Penida label */}
    <text x="1530" y="1150" className="place-label-small" opacity="0.15" textAnchor="middle">Nusa Penida</text>

    {/* Ocean labels */}
    <text x="300" y="1350" className="ocean-text">Indian Ocean</text>
    <text x="600" y="390" className="ocean-text" fontSize="32" letterSpacing="16">Bali Sea</text>

    {/* BALI watermark */}
    <text x="1000" y="950" fontFamily="'Cinzel', serif" fill="#C9A84C" fontSize="90" letterSpacing="35" opacity="0.035" textAnchor="middle">BALI</text>

    {/* Coordinates */}
    <text x="1850" y="1400" fontFamily="'Cormorant Garamond', serif" fill="#C9A84C" fontSize="18" letterSpacing="3" opacity="0.15" textAnchor="end">8.6525°S  115.1228°E</text>
  </svg>
);

const Location = () => (
  <section id="location" className="bg-[#0A0F0A] py-24 md:py-32">
    <div className="container mx-auto px-6 md:px-12">
      <HaloDivider />

      {/* Text content — above the image */}
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <FadeIn>
          <p className="text-xl md:text-2xl font-serif text-gray-300 italic leading-relaxed">
            Pantai Lima is not where the tourists go. It&apos;s where the surfers disappear to, where the rice fields still reach the coast, where Pererenan keeps its last secrets. Five minutes to the black sand. Ten minutes to the best warungs in Bali. Zero minutes to silence.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-lg md:text-xl font-serif text-[#C9A84C]/70 italic mt-4">
            The villas sit between the sacred and the sea — exactly where Templar would have wanted them.
          </p>
        </FadeIn>

        {/* Distance indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10 pt-6 border-t border-white/5">
          {[
            { label: "Pantai Lima Beach", value: "2 min walk" },
            { label: "Pererenan center", value: "5 min" },
            { label: "Canggu", value: "15 min" },
            { label: "Ngurah Rai Airport", value: "45 min" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-white font-display text-sm uppercase tracking-wider">{item.value}</p>
              <p className="text-gray-500 text-xs mt-1 tracking-wide">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive map */}
      <FadeIn>
        <div className="border border-white/10">
          <LocationMap />
        </div>
      </FadeIn>
    </div>
  </section>
);

// --- Footer Section ---

const Footer = () => (
  <section id="inquire" className="bg-[#050605] min-h-[80vh] flex flex-col items-center justify-center px-6 md:px-12 py-24 md:py-32">
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      {/* Closing narrative */}
      <FadeIn className="flex flex-col items-center text-center">
        <STMonogram size={40} opacity={0.8} strokeWidth={1.2} />
        <p className="text-2xl md:text-3xl font-serif text-white/70 italic max-w-2xl text-center leading-relaxed mt-8">
          Some say Simon Templar still lives around here. Or maybe he never existed at all. But if you&apos;re reading this… you&apos;ve already found what he left behind.
        </p>
      </FadeIn>

      {/* Inquiry form */}
      <FadeIn delay={0.3} className="mt-16 w-full flex justify-center">
        <form className="space-y-6 w-full max-w-lg">
          <div>
            <input type="text" placeholder="Your name"
              className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-gray-600 font-serif focus:border-[#C9A84C] focus:outline-none transition-colors" />
          </div>
          <div>
            <input type="email" placeholder="Email"
              className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-gray-600 font-serif focus:border-[#C9A84C] focus:outline-none transition-colors" />
          </div>
          <div>
            <select className="w-full bg-transparent border-b border-white/10 py-3 text-gray-600 font-serif focus:border-[#C9A84C] focus:outline-none transition-colors appearance-none">
              <option value="">Which villa interests you?</option>
              <option value="the-alibi">The Alibi</option>
              <option value="the-halo">The Halo</option>
              <option value="the-calling-card">The Calling Card</option>
              <option value="not-sure">Not sure yet</option>
            </select>
          </div>
          <div>
            <input type="text" placeholder="Preferred dates"
              className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-gray-600 font-serif focus:border-[#C9A84C] focus:outline-none transition-colors" />
          </div>
          <div>
            <textarea placeholder="Your message" rows={3}
              className="w-full bg-transparent border-b border-white/10 py-3 text-white placeholder-gray-600 font-serif focus:border-[#C9A84C] focus:outline-none transition-colors resize-none" />
          </div>
          <button type="submit"
            className="w-full border border-[#C9A84C] text-[#C9A84C] px-8 py-4 tracking-[0.2em] uppercase text-xs hover:bg-[#C9A84C] hover:text-black transition-all duration-500 mt-4">
            Send Inquiry
          </button>
        </form>
      </FadeIn>

      {/* Bottom bar */}
      <div className="mt-32 w-full border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.3em] text-gray-700 uppercase">
        <p>&copy; 2026 Simon Templar Villas</p>
        <div className="flex gap-12 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
        </div>
      </div>
    </div>
  </section>
);

// --- App ---

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    window.scrollTo(0, 0);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0F0A]">
      <AnimatePresence mode="wait">
        {loading && <Preloader key="loader" onEnter={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <ParticleCursor />
          <AudioController />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <ScrollProgress />
            <Navbar />
            <Hero />
            <Story />
            <Villas />
            <Location />
            <div className="bg-[#0A0F0A]"><HaloDivider /></div>
            <Footer />
          </motion.main>
        </>
      )}
    </div>
  );
};

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
