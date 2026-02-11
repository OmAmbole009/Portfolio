import { Github, Mail, Twitter } from "lucide-react";

export function Contact() {
  const links = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/OmAmbole009",
      username: "@OmAmbole009"
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:omambole2007@gmail.com",
      username: "omambole2007@gmail.com"
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://twitter.com/omambole",
      username: "@omambole"
    }
  ];

  return (
    <section id="contact" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              Contact
            </h2>
          </div>
          
          <div className="col-span-12 lg:col-span-8">
            <h3 className="text-3xl mb-4" style={{ fontWeight: 600 }}>
              Let's build something together
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Interested in collaborating on Bitcoin projects, open-source tools, or discussing product design? 
              I'm always open to connecting with fellow builders.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <div key={index} className="col-span-12 md:col-span-6 lg:col-span-4">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-border p-8 hover:border-accent transition-all group hover:bg-accent/5 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  <div className="flex items-start gap-4 relative">
                    <div className="w-12 h-12 border border-border group-hover:border-accent transition-colors flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm text-muted-foreground">
                        {link.label}
                      </div>
                      <div className="text-base truncate" style={{ fontWeight: 500 }}>
                        {link.username}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}