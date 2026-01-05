import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Bot,
  Film,
  Gamepad2,
  Server,
  Workflow,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const expertiseAreas = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "End-to-end website and application development with frontend + backend architecture, API integrations, and performance optimization.",
    skills: ["React", "Node.js", "TypeScript", "REST APIs", "Databases"],
  },
  {
    icon: Bot,
    title: "AI & Automation",
    description:
      "Business process automation, AI chatbots, workflow automation, and custom solutions to reduce costs and accelerate growth.",
    skills: ["GPT Integration", "Zapier", "Make", "Custom Scripts", "CRM"],
  },
  {
    icon: Film,
    title: "Creative & Media",
    description:
      "Professional video editing, thumbnail design, and AI-assisted content workflows optimized for engagement.",
    skills: ["Video Editing", "Thumbnails", "YouTube", "Short-form", "AI Tools"],
  },
  {
    icon: Gamepad2,
    title: "Gaming Infrastructure",
    description:
      "Minecraft server setup, custom plugins and mods, website integration, and community management systems.",
    skills: ["Minecraft", "Plugin Dev", "Server Hosting", "Community", "Mods"],
  },
  {
    icon: Server,
    title: "Backend Systems",
    description:
      "Authentication, dashboards, admin panels, databases, and scalable cloud infrastructure.",
    skills: ["Cloud", "Security", "Scaling", "Admin Panels", "Hosting"],
  },
  {
    icon: Workflow,
    title: "Startup Support",
    description:
      "MVP development, technical guidance, architecture decisions, and support throughout the product lifecycle.",
    skills: ["MVP", "Strategy", "Scaling", "Consulting", "Growth"],
  },
];

const Expertise = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
        cardsRef.current?.children || [],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="section-padding bg-card/30"
    >
      <div className="container-narrow">
        <div ref={titleRef} className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            What I <span className="text-gradient">Specialize</span> In
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive skill set spanning development, automation, and creative solutions.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="card-glow bg-card p-8 rounded-2xl border border-border group hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <area.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {area.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {area.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {area.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-secondary text-xs font-medium rounded-full text-secondary-foreground"
                  >
                    {skill}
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

export default Expertise;
