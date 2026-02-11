export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-3">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
            About
          </h2>
        </div>
        
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <p className="text-lg leading-relaxed">
            I'm a designer who codes and a developer who cares deeply about user experience. My work bridges the gap 
            between design and engineering, creating interfaces that are intuitive, performant, and built with modern 
            web technologies.
          </p>
          
          <p className="text-lg leading-relaxed text-muted-foreground">
            With hands-on experience in Python, JavaScript, React, and database design, I understand the full product 
            lifecycle—from wireframes to deployment. I think in components, design with constraints, write clean code, 
            and believe that the best products come from understanding both sides of the stack.
          </p>
          
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm drawn to projects that require systematic thinking, whether that's building design systems, architecting 
            data models, or creating tools that scale. I believe in open collaboration, writing documentation that others 
            can actually use, and building products that solve real problems.
          </p>
          
          <div className="pt-6 border-t border-border">
            <p className="text-lg">
              Open to opportunities in{" "}
              <span className="text-accent" style={{ fontWeight: 600 }}>product design, frontend development,</span>{" "}
              and roles that value the intersection of design and engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}