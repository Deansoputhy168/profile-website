import { useEffect, useState } from "react";
import { ArrowRight, Cake, School } from "lucide-react";
import anonymousLogo from "@/assets/anonymous-logo.png";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = "White Hat Hacker & Security Researcher";

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const typeWriter = () => {
      if (!isDeleting && displayText.length < fullText.length) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        timeout = setTimeout(typeWriter, 100);
      } else if (!isDeleting && displayText.length === fullText.length) {
        timeout = setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        timeout = setTimeout(typeWriter, 60);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        timeout = setTimeout(typeWriter, 500);
      }
    };

    timeout = setTimeout(typeWriter, 100);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  const scrollToSkills = () => {
    const element = document.getElementById("skills");
    if (element) {
      const header = document.querySelector("header");
      const headerOffset = header ? header.offsetHeight : 0;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - (headerOffset + 10);
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 relative overflow-hidden bg-black"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-black" />
      
      <div className="container mx-auto px-5 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 justify-between animate-fade-in-up">
          <div className="flex-1 md:pr-5 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-5 leading-tight text-gradient">
              𝐃𝐞𝐚𝐧 𝐒𝐨𝐩𝐮𝐭𝐡𝐲
            </h1>
            
            <p className="text-2xl md:text-3xl lg:text-4xl mb-8 text-muted-foreground font-mono min-h-[3rem] relative">
              <span>{displayText}</span>
              <span className="inline-block w-0.5 h-8 ml-1 bg-accent animate-pulse align-middle">|</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-8 justify-center md:justify-start">
              <div className="flex items-center gap-3 bg-card px-6 py-4 rounded-lg shadow-lg border border-border hover:translate-y-[-3px] transition-transform duration-300">
                <Cake className="text-accent w-6 h-6" style={{ filter: "drop-shadow(0 0 8px hsl(var(--accent)))" }} />
                <span className="font-semibold">16 Years Old</span>
              </div>
              <div className="flex items-center gap-3 bg-card px-6 py-4 rounded-lg shadow-lg border border-border hover:translate-y-[-3px] transition-transform duration-300">
                <School className="text-accent w-6 h-6" style={{ filter: "drop-shadow(0 0 8px hsl(var(--accent)))" }} />
                <span className="font-semibold">Odormeanchey High School</span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl mb-8 mx-auto md:mx-0">
              Passionate about cybersecurity, ethical hacking, and developing innovative security solutions. Committed to making the digital world safer through ethical practices. With a focus on learning and collaboration, I strive to stay ahead in the evolving threat landscape.
            </p>

            <button
              onClick={scrollToSkills}
              className="inline-flex items-center gap-3 px-9 py-4 bg-transparent text-foreground border-2 border-accent rounded-full font-bold text-lg transition-all duration-400 hover:bg-accent hover:text-accent-foreground hover:translate-y-[-5px] hover:scale-105 shadow-[0_0_15px_hsl(var(--shadow-light)/0.15)] hover:shadow-[0_15px_30px_hsl(var(--shadow-bold)/0.4)] relative overflow-hidden group"
            >
              <span className="relative z-10">Explore My Skills</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-accent/20 to-transparent group-hover:left-[100%] transition-all duration-600" />
            </button>
          </div>

          <div className="flex-shrink-0 w-full max-w-[350px] md:w-[350px] flex justify-center items-center animate-float md:pl-5">
            <img
              src={anonymousLogo}
              alt="Dean Soputhy Profile, a stylized hacker portrait"
              className="w-full h-auto rounded-full border-4 border-white object-cover aspect-square shadow-[0_0_40px_rgba(255,255,255,0.3),0_0_80px_rgba(255,255,255,0.15)]"

              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
