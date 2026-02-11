import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Work } from "./components/Work";
import { CodeMindset } from "./components/CodeMindset";
import { BitcoinSection } from "./components/BitcoinSection";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <Navigation />
      <Hero />
      <About />
      <Work />
      <CodeMindset />
      <BitcoinSection />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}