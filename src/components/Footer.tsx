import { Github, Twitter, Linkedin, MessageCircle, Send, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/Deansoputhy168", label: "GitHub Profile" },
    { icon: Twitter, href: "https://x.com/Deansoputhy168", label: "Twitter Profile" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/dean-soputhy-061471385/", label: "LinkedIn Profile" },
    { icon: MessageCircle, href: "https://discord.com/users/gojo041537", label: "Discord Profile" },
    { icon: Send, href: "https://t.me/Deansoputhy168", label: "Telegram Profile" },
  ];

  return (
    <footer id="contact" className="py-12 text-center bg-background border-t border-border">
      <div className="container mx-auto px-5">
        <h2 className="text-5xl md:text-6xl font-black mb-12 text-gradient relative inline-block">
          Get In Touch
          <span className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] rounded-full shadow-[0_2px_10px_hsl(var(--shadow-light)/0.15)]" />
        </h2>

        <div className="flex justify-center gap-6 mb-8 mt-16">
          {socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-14 h-14 flex items-center justify-center rounded-full bg-secondary border-2 border-accent text-foreground transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:translate-y-[-5px] hover:scale-110 shadow-[0_0_15px_hsl(var(--shadow-light)/0.15)] hover:shadow-[0_0_25px_hsl(var(--accent)/0.5)]"
              >
                <Icon className="w-6 h-6" />
              </a>
            );
          })}
        </div>

        <p className="text-muted-foreground text-base">
          © {currentYear} 𝐃𝐞𝐚𝐧 𝐒𝐨𝐩𝐮𝐭𝐡𝐲. All rights reserved. Crafted with{" "}
          <Heart className="inline w-4 h-4 text-accent" /> by a White Hat Hacker.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
