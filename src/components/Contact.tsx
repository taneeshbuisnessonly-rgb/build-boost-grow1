import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, MessageSquare, Clock, Globe, Copy, Check, Send } from "lucide-react";
import { Instagram } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { icon: Clock, label: "Availability", value: "Short-term & Long-term" },
  { icon: Globe, label: "Time Zones", value: "Flexible, worldwide" },
  { icon: MessageSquare, label: "Engagement", value: "Fixed or Milestone-based" },
  { icon: Mail, label: "Response", value: "Within 24 hours" },
];

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [telegramCopied, setTelegramCopied] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'telegram') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } else {
      setTelegramCopied(true);
      setTimeout(() => setTelegramCopied(false), 2000);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: contentRef.current,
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
      id="contact"
      ref={sectionRef}
      className="section-padding bg-card/30"
    >
      <div className="container-narrow">
        <div
          ref={contentRef}
          className="relative overflow-hidden rounded-3xl border border-border p-8 md:p-16 text-center"
          style={{
            background:
              "radial-gradient(ellipse at center, hsl(185 100% 50% / 0.05) 0%, transparent 70%)",
          }}
        >
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block relative z-10">
            Let's Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 relative z-10">
            Ready to Build{" "}
            <span className="text-gradient">Something Great?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed relative z-10">
            If you are a startup founder, business owner, or creator looking for a 
            reliable technical partner who can build, automate, and scale, I am open 
            to discussing your requirements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 relative z-10">
            <button
              onClick={() => copyToClipboard('taneeshbuisnessonly@gmail.com', 'email')}
              className="btn-primary group"
            >
              {emailCopied ? <Check className="w-5 h-5 mr-2" /> : <Mail className="w-5 h-5 mr-2" />}
              {emailCopied ? 'Copied!' : 'taneeshbuisnessonly@gmail.com'}
              {!emailCopied && <Copy className="w-4 h-4 ml-2 opacity-60 group-hover:opacity-100" />}
            </button>
            <a
              href="https://www.instagram.com/__taneesh__07/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Instagram
            </a>
            <button
              onClick={() => copyToClipboard('Taneesh_Fx', 'telegram')}
              className="btn-secondary group"
            >
              {telegramCopied ? <Check className="w-5 h-5 mr-2" /> : <Send className="w-5 h-5 mr-2" />}
              {telegramCopied ? 'Copied!' : '@Taneesh_Fx'}
              {!telegramCopied && <Copy className="w-4 h-4 ml-2 opacity-60 group-hover:opacity-100" />}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center">
                <info.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground mb-1">
                  {info.label}
                </div>
                <div className="text-sm font-medium">{info.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
