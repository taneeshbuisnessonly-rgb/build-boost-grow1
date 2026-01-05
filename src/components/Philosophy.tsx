import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    title: "Outcome-Focused Development",
    description: "Prioritizing measurable results over unnecessary complexity.",
  },
  {
    title: "Clear Communication",
    description: "Regular progress updates and transparent collaboration.",
  },
  {
    title: "Fast Execution",
    description: "Quick delivery without compromising system stability.",
  },
  {
    title: "Long-term Maintainability",
    description: "Building systems designed for scalable growth.",
  },
];

const Philosophy = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="section-padding">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={titleRef}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
              Work Philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Every Project Is a{" "}
              <span className="text-gradient">Business Asset</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I treat every project not just as a technical task, but as a valuable 
              business asset. This mindset ensures that every line of code contributes 
              to your business goals and long-term success.
            </p>
          </div>

          <div ref={contentRef} className="space-y-4">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-semibold mb-1">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
