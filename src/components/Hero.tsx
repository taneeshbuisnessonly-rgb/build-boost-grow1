import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, Code2, Sparkles, Zap } from "lucide-react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.4"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          floatingRef.current?.children || [],
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, stagger: 0.2, duration: 0.5 },
          "-=0.4"
        );

      // Floating animation for icons
      gsap.to(floatingRef.current?.children || [], {
        y: -15,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container-narrow relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div ref={badgeRef} className="mb-8 opacity-0">
            <span className="badge-glow">
              <Sparkles className="w-4 h-4 mr-2" />
              Available for new projects
            </span>
          </div>

          <h1
            ref={titleRef}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-6 opacity-0"
          >
            Full-Stack Developer &{" "}
            <span className="text-gradient">Automation Specialist</span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed opacity-0"
          >
            5+ years building scalable systems, automating operations, and
            delivering measurable outcomes for startups and digital businesses.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center opacity-0">
            <button
              onClick={() => scrollToSection("contact")}
              className="btn-primary"
            >
              Let's Work Together
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="btn-secondary"
            >
              View Services
            </button>
          </div>
        </div>

        {/* Floating icons */}
        <div
          ref={floatingRef}
          className="absolute inset-0 pointer-events-none hidden lg:block"
        >
          <div className="absolute top-20 left-10 p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
            <Code2 className="w-8 h-8 text-primary" />
          </div>
          <div className="absolute top-40 right-16 p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <div className="absolute bottom-32 left-20 p-4 bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;
