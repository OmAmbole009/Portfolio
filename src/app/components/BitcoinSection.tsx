import { Code2, Layers, Users, Zap } from "lucide-react";

export function BitcoinSection() {
  const values = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable, readable code that scales. Focus on modularity, reusable components, and patterns that make collaboration easier."
    },
    {
      icon: Layers,
      title: "Systems Thinking",
      description: "Designing with the full stack in mind. Understanding how data flows, state management works, and how frontend connects to backend."
    },
    {
      icon: Users,
      title: "User-Centered",
      description: "Building interfaces that work for real people. Accessibility, performance, and intuitive interactions aren't optional—they're essential."
    },
    {
      icon: Zap,
      title: "Ship & Iterate",
      description: "Moving fast while maintaining quality. Prototyping quickly, testing assumptions, gathering feedback, and improving continuously."
    }
  ];

  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              Philosophy
            </h2>
          </div>
          
          <div className="col-span-12 lg:col-span-8">
            <h3 className="text-3xl mb-4" style={{ fontWeight: 600 }}>
              Design & Development Principles
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I believe the best products come from understanding both design and code. It's not enough to make 
              something look good—it needs to be built well, perform efficiently, and solve real problems.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6 mb-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="col-span-12 md:col-span-6 lg:col-span-3">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-accent/10 border border-accent/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="text-base" style={{ fontWeight: 600 }}>
                    {value.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-10 lg:col-start-4 border-l-2 border-accent pl-6">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">
                <span style={{ fontWeight: 600 }}>I work across the full spectrum</span>—from sketching user flows to 
                writing production code. Whether it's building a React component library, designing a database schema, 
                or prototyping an interaction, I bring both the designer's eye and the developer's pragmatism.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to create products that are thoughtfully designed and well-engineered. Products that users 
                love because they're intuitive, and developers appreciate because they're maintainable. That intersection 
                is where I do my best work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}