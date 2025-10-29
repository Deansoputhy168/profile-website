import { useEffect, useRef } from "react";
import {
  Shield,
  Code,
  Wrench,
  GitBranch,
  Bug,
  MessageCircle,
  Network,
  Search,
} from "lucide-react";

const skills = [
  {
    icon: Shield,
    name: "DDoS",
    description: "Expertise in Distributed Denial of Service attack techniques and mitigation strategies.",
  },
  {
    icon: Code,
    name: "Python Dev",
    description: "Creating security tools, automation scripts, and ethical hacking utilities with Python.",
  },
  {
    icon: Wrench,
    name: "Ethical Hacking Tools",
    description: "Designing and building tools for ethical penetration testing, vulnerability scanning, and automated assessments.",
  },
  {
    icon: GitBranch,
    name: "Reverse Engineering",
    description: "Analyzing software, malware, and compiled applications to understand their functionality and vulnerabilities.",
  },
  {
    icon: Bug,
    name: "Malware Analyst",
    description: "Deconstructing malware across desktop and mobile platforms (Windows, macOS, Linux, Android, iOS) to identify infection methods, data exfiltration, and remediation steps.",
  },
  {
    icon: MessageCircle,
    name: "Telegram Bot Dev",
    description: "Developing intelligent Telegram bots for automated tasks, security alerts, and interactive services.",
  },
  {
    icon: Network,
    name: "Botnet Architectures",
    description: "Ethical research into botnet structures, communication protocols, and defense mechanisms against them.",
  },
  {
    icon: Search,
    name: "Security Research",
    description: "Continuous learning, analysis, and discovery of new cyber threats, vulnerabilities, and security trends.",
  },
];

const Skills = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.2,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-8");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    cardsRef.current.forEach((card) => {
      if (card) {
        card.classList.add("opacity-0", "translate-y-8");
        observer.observe(card);
      }
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section id="skills" className="py-24 bg-secondary border-t border-b border-border/50">
      <div className="container mx-auto px-5">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-16 text-gradient relative inline-block w-full">
          My Expertise
          <span className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] rounded-full shadow-[0_2px_10px_hsl(var(--shadow-light)/0.15)]" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-9 mt-16">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="bg-background p-8 rounded-xl text-center transition-all duration-400 border-2 border-border/20 shadow-[0_5px_20px_hsl(var(--shadow-medium)/0.5)] relative overflow-hidden group hover:translate-y-[-12px] hover:scale-105 hover:shadow-[0_15px_40px_hsl(var(--shadow-medium)/0.5),0_0_25px_hsl(var(--accent))] hover:border-accent flex flex-col items-center justify-center"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />
                
                <div className="relative z-10">
                  <Icon
                    className="w-16 h-16 mx-auto mb-5 text-accent group-hover:scale-110 transition-transform duration-300"
                    style={{ filter: "drop-shadow(0 0 15px hsl(var(--accent) / 0.6))" }}
                  />
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{skill.name}</h3>
                  <p className="text-base text-muted-foreground">{skill.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
