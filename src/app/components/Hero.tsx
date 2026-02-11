import { ArrowRight, Github } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center border-b border-border relative overflow-hidden pt-16">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(247, 147, 26, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(247, 147, 26, 0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />
      
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-12 gap-6 relative z-10">
        <div className="col-span-12 lg:col-span-10 xl:col-span-8">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight" style={{ fontWeight: 600 }}>
                Om Ambole
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground" style={{ fontWeight: 500 }}>
                Designer & Developer
              </h2>
            </div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              I build and design products with a focus on clean code, thoughtful UX, and scalable systems — 
              from web applications to mobile experiences.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#work" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white hover:bg-accent/90 transition-all border border-accent shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30"
              >
                View Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="https://github.com/OmAmbole009" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-accent hover:bg-accent/5 transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}