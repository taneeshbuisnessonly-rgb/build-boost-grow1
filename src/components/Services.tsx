import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Globe,
  Cog,
  Video,
  Gamepad,
  Terminal,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: "Website & Application Development",
    description:
      "Business websites, SaaS platforms, admin dashboards, custom backend systems, and API-driven applications.",
    features: [
      "Business websites",
      "SaaS platforms",
      "Admin dashboards",
      "Custom backends",
    ],
  },
  {
    icon: Cog,
    title: "Business Automation",
    description:
      "Lead capture and CRM automation, AI-powered customer interaction, internal workflow automation, and custom solutions.",
    features: [
      "Lead automation",
      "AI chatbots",
      "Workflow automation",
      "Custom integrations",
    ],
  },
  {
    icon: Video,
    title: "Video Editing & Visual Assets",
    description:
      "Short-form videos, YouTube editing, thumbnail design optimized for CTR, and AI-enhanced editing pipelines.",
    features: [
      "Reels & Shorts",
      "YouTube videos",
      "Thumbnails",
      "AI-enhanced editing",
    ],
  },
  {
    icon: Gamepad,
    title: "Gaming Infrastructure",
    description:
      "Minecraft server setup, custom plugins and mods, website integration, and user management systems.",
    features: [
      "Server setup",
      "Custom plugins",
      "Web integration",
      "Monetization",
    ],
  },
  {
    icon: Terminal,
    title: "Custom Programming",
    description:
      "Script development, debugging, feature implementation, optimization, and custom software solutions.",
    features: [
      "Script development",
      "Debugging",
      "Feature implementation",
      "Optimization",
    ],
  },
];

const Services = () => {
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
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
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
    <section id="services" ref={sectionRef} className="section-padding">
      <div className="container-narrow">
        <div ref={titleRef} className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Services
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Solutions I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive services tailored to your business needs, from development to automation.
          </p>
        </div>

        <div ref={cardsRef} className="space-y-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-glow bg-card p-8 rounded-2xl border border-border group hover:border-primary/50 transition-all duration-300 flex flex-col md:flex-row md:items-center gap-6"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {service.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="inline-flex items-center text-xs text-muted-foreground"
                    >
                      <ArrowRight className="w-3 h-3 text-primary mr-1.5" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
