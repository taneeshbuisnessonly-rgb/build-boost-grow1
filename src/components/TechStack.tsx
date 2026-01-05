import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const technologies = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS"],
  Backend: ["Node.js", "Python", "REST APIs", "Databases", "PostgreSQL", "MongoDB"],
  Automation: ["Zapier", "Make", "Custom Scripts", "AI Integrations", "Workflows"],
  "AI & Tools": ["GPT Systems", "AI Pipelines", "Prompt Engineering", "LLMs"],
  Infrastructure: ["Cloud Deployment", "Docker", "Server Management", "CI/CD"],
};

const TechStack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
        gridRef.current?.children || [],
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: gridRef.current,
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
      id="tech"
      ref={sectionRef}
      className="section-padding bg-card/30"
    >
      <div className="container-narrow">
        <div ref={titleRef} className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Tools & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A modern tech stack designed for scalability, performance, and developer experience.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(technologies).map(([category, techs], index) => (
            <div
              key={index}
              className="card-glow bg-card p-6 rounded-2xl border border-border group hover:border-primary/50 transition-all duration-300"
            >
              <h3 className="text-lg font-heading font-bold mb-4 text-primary">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {techs.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-2 bg-secondary text-sm font-medium rounded-lg text-secondary-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
