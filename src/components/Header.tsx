import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const header = document.querySelector("header");
      const headerOffset = header ? header.offsetHeight : 0;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - (headerOffset + 10);
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b-2 ${
      isScrolled ? "bg-background/98 backdrop-blur-lg shadow-lg" : "bg-background/98 backdrop-blur-lg"
    } border-accent`}>
      <div className="container mx-auto px-5">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={() => scrollToSection("home")}
            className="text-3xl font-black tracking-wider text-gradient hover:scale-105 transition-transform duration-300 relative group"
          >
            𝐃𝐞𝐚𝐧 𝐒𝐨𝐩𝐮𝐭𝐡𝐲
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] group-hover:w-full transition-all duration-400" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex gap-9">
              {["home", "skills", "contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-foreground font-semibold text-lg capitalize hover:text-accent transition-all duration-300 relative group hover:-translate-y-0.5"
                  >
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center relative z-50"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-accent" />
            ) : (
              <>
                <span className="w-6 h-0.5 bg-foreground transition-all duration-300" />
                <span className="w-6 h-0.5 bg-foreground transition-all duration-300" />
                <span className="w-6 h-0.5 bg-foreground transition-all duration-300" />
              </>
            )}
          </button>

          {/* Mobile Navigation */}
          <nav
            className={`fixed top-0 right-0 h-full w-[70%] max-w-[300px] bg-background shadow-2xl transform transition-transform duration-400 ease-in-out md:hidden ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            } pt-24`}
          >
            <ul className="flex flex-col items-center gap-6 text-center">
              {["home", "skills", "contact"].map((item) => (
                <li key={item} className="w-full">
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-foreground font-semibold text-xl capitalize hover:text-accent transition-colors duration-300 py-2 w-full"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Overlay */}
          {isMenuOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
