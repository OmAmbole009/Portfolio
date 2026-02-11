export function Skills() {
  const skillCategories = [
    {
      title: "Development",
      skills: [
        "Python programming",
        "JavaScript (ES6+)",
        "React & modern frameworks",
        "HTML5 & CSS3",
        "SQL & database design",
        "REST APIs & JSON",
        "Git & version control",
        "Responsive web design",
        "Browser DevTools",
        "Performance optimization",
        "TypeScript (learning)"
      ]
    },
    {
      title: "Design",
      skills: [
        "User Research & Testing",
        "Information Architecture",
        "Interaction Design",
        "Design Systems",
        "Prototyping (Figma, Framer)",
        "Visual Design",
        "UX Writing",
        "Accessibility (WCAG)",
        "Wireframing & Mockups"
      ]
    },
    {
      title: "Systems & Tools",
      skills: [
        "Component architecture",
        "State management",
        "Database modeling (DBMS)",
        "Authentication flows",
        "Error handling patterns",
        "API design",
        "Documentation",
        "Agile workflows",
        "Product strategy"
      ]
    }
  ];

  return (
    <section id="skills" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              Skills
            </h2>
          </div>
          
          <div className="col-span-12 lg:col-span-8">
            <p className="text-xl text-muted-foreground">
              A hybrid skillset spanning design, technical literacy, and systems thinking.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="col-span-12 md:col-span-6 lg:col-span-4 border border-border p-8 hover:border-accent transition-all group hover:bg-accent/5 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
              <h3 className="text-lg mb-6 relative" style={{ fontWeight: 600 }}>
                {category.title}
              </h3>
              <ul className="space-y-3 relative">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-12 gap-6 mt-12">
          <div className="col-span-12 lg:col-span-10 lg:col-start-4 bg-secondary/50 border border-border p-8">
            <p className="text-base text-muted-foreground leading-relaxed">
              <span style={{ fontWeight: 600 }} className="text-foreground">Currently expanding:</span> Advanced TypeScript patterns, 
              Node.js backend development, GraphQL APIs, advanced animation techniques, and exploring full-stack architectures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}