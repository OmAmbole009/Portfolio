import { Component, Database, GitBranch, FileText } from "lucide-react";

export function CodeMindset() {
  const principles = [
    {
      icon: Component,
      title: "Component-Based Thinking",
      description: "I design in reusable, composable systems. Every interface element is considered as a component with variants, states, and props—thinking like React before the code is written."
    },
    {
      icon: Database,
      title: "API & Data Awareness",
      description: "Understanding JSON structures, REST APIs, and data relationships informs my design decisions. I structure interfaces around actual data models, not idealized mockups."
    },
    {
      icon: GitBranch,
      title: "Git & Version Control",
      description: "Familiar with Git workflows, branching strategies, and collaborative development. I document design decisions using markdown and maintain design systems in version-controlled repositories."
    },
    {
      icon: FileText,
      title: "Developer Collaboration",
      description: "I write clear specifications, annotate designs with implementation notes, and understand CSS, HTML, and JavaScript constraints. This reduces back-and-forth and speeds up shipping."
    }
  ];

  return (
    <section className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              Design + Code
            </h2>
          </div>
          
          <div className="col-span-12 lg:col-span-8">
            <h3 className="text-3xl mb-4" style={{ fontWeight: 600 }}>
              Designing With Code in Mind
            </h3>
            <p className="text-xl text-muted-foreground">
              Bridging design and engineering through technical literacy and systems thinking.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div key={index} className="col-span-12 md:col-span-6 border border-border p-8 hover:border-accent transition-colors group">
                <div className="space-y-4">
                  <div className="w-12 h-12 border border-border group-hover:border-accent transition-colors flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg" style={{ fontWeight: 600 }}>
                    {principle.title}
                  </h4>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-12 gap-6 mt-12">
          <div className="col-span-12 lg:col-span-10 lg:col-start-4 border-t border-border pt-8">
            <div className="bg-secondary p-6 border border-border">
              <div className="space-y-3">
                <code className="block text-sm" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="text-muted-foreground">// Design with implementation in mind</span>
                </code>
                <code className="block text-sm" style={{ fontFamily: 'var(--font-mono)' }}>
                  <span className="text-accent">const</span> design = {'{'}<br />
                  &nbsp;&nbsp;thinking: <span className="text-green-600">'component-based'</span>,<br />
                  &nbsp;&nbsp;constraints: <span className="text-green-600">'technical'</span>,<br />
                  &nbsp;&nbsp;collaboration: <span className="text-green-600">'async'</span><br />
                  {'}'};
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
