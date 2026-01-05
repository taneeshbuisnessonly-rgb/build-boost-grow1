import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Rocket, Target, Users, TrendingUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Rocket, value: "4+", label: "Startups Scaled" },
  { icon: Users, value: "5+", label: "Years Experience" },
  { icon: Target, value: "100%", label: "Outcome Focused" },
  { icon: TrendingUp, value: "24/7", label: "Availability" },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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
        contentRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding"
    >
      <div className="container-narrow">
        <div ref={titleRef} className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">
            Building Products That <span className="text-gradient">Scale</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={contentRef} className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a Full-Stack Developer and Automation Specialist with 5+ years of 
              hands-on experience working with startups, founders, and digital 
              businesses across multiple industries.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I have contributed to the development, scaling, and optimization of 
              over 4 successful startup projects, supporting teams from early-stage 
              ideation through production deployment and growth phases.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My work focuses on building scalable systems, automating business 
              operations, and delivering measurable outcomes. I specialize in 
              combining modern programming, AI-powered tools, and automation 
              frameworks to reduce operational costs and accelerate development.
            </p>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="card-glow bg-card p-6 rounded-2xl border border-border text-center group hover:border-primary/50 transition-colors duration-300"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
