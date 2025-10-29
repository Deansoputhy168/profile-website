import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>𝐃𝐞𝐚𝐧 𝐒𝐨𝐩𝐮𝐭𝐡𝐲 | White Hat Hacker & Security Researcher</title>
        <meta name="description" content="Dean Soputhy - White Hat Hacker & Security Researcher. Passionate about cybersecurity, ethical hacking, and developing innovative security solutions." />
        <meta name="keywords" content="white hat hacker, security researcher, ethical hacking, cybersecurity, penetration testing, malware analysis" />
        <link rel="icon" href="/anonymous-logo.png" type="image/png" />
      </Helmet>
      
      <MatrixRain />
      <div className="min-h-screen flex flex-col relative z-10">
        <Header />
        <main className="flex-1">
          <Hero />
          <Skills />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
