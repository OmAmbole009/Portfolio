import { ExternalLink } from "lucide-react";

interface ProjectProps {
  number: string;
  title: string;
  description: string;
  details: string[];
}

function Project({ number, title, description, details }: ProjectProps) {
  return (
    <div className="col-span-12 border border-border p-8 hover:border-accent transition-all group hover:bg-accent/5 relative overflow-hidden">
      {/* Accent line on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
      
      <div className="grid grid-cols-12 gap-6 relative">
        <div className="col-span-12 md:col-span-3">
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              {number}
            </div>
            <h3 className="text-xl" style={{ fontWeight: 600 }}>
              {title}
            </h3>
          </div>
        </div>
        
        <div className="col-span-12 md:col-span-9 space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
          
          <div className="space-y-3">
            {details.map((detail, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-1 bg-border group-hover:bg-accent transition-colors flex-shrink-0 mt-1" />
                <p className="text-base leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const projects: ProjectProps[] = [
    {
      number: "01",
      title: "Running Tracker App",
      description: "A competitive territory-capture game that gamifies running. Like paper.io, players claim geographic areas by running through them, turning exercise into an engaging multiplayer experience.",
      details: [
        "Problem: Traditional running apps lack competitive, game-like elements that drive consistent engagement and make exercise inherently fun.",
        "Game Mechanics: Designed a territory capture system where runners claim real-world areas by GPS tracking, creating visual feedback as they expand their controlled zones.",
        "Competitive Elements: Built leaderboards, territory battles, and defensive mechanics where other players can contest your claimed areas, driving daily engagement.",
        "Dashboard & Visualization: Created an intuitive map-based dashboard showing captured territories, contested zones, and performance metrics (distance, pace, elevation).",
        "UX Flows: Designed seamless recording flows that work during runs, minimizing friction while maintaining game state and territory calculations in real-time.",
        "Collaboration: Worked closely with developers on real-time GPS tracking, territory collision detection algorithms, and scalable data storage architecture."
      ]
    },
    {
      number: "02",
      title: "Healthcare Appointment & Prescription Platform",
      description: "An end-to-end healthcare platform enabling patients to book appointments, doctors to manage schedules, and secure prescription management.",
      details: [
        "Booking Flow: Designed a multi-step booking process considering doctor availability, specialization filtering, and appointment confirmation.",
        "Doctor Scheduling Logic: Created an interface for doctors to set availability, block slots, and manage recurring schedules with minimal effort.",
        "Information Architecture: Structured patient data, medical history, and prescription information with privacy and security as primary constraints.",
        "Prescription UX: Designed clear prescription displays with dosage information, refill tracking, and medication interaction warnings.",
        "Systems Thinking: Considered the entire ecosystem including patients, doctors, pharmacies, and insurance providers when designing each touchpoint."
      ]
    },
    {
      number: "03",
      title: "Enterprise Website Inspired by Cisco",
      description: "A corporate website project focusing on organizing complex information hierarchies, multiple user segments, and scalable design systems.",
      details: [
        "Information Architecture: Structured content for multiple audiences (customers, partners, investors, job seekers) with clear navigation pathways.",
        "Careers Page: Designed a comprehensive careers section with job listings, team culture showcases, and application workflows.",
        "Corporate UX: Created a professional, trustworthy interface balancing information density with readability and visual hierarchy.",
        "Design System: Built a modular component library ensuring consistency across hundreds of potential pages and use cases.",
        "Scalability: Ensured the design system could accommodate future product launches, acquisitions, and organizational changes."
      ]
    }
  ];

  return (
    <section id="work" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-sm uppercase tracking-wider text-muted-foreground" style={{ fontFamily: 'var(--font-mono)' }}>
              Selected Work
            </h2>
          </div>
          
          <div className="col-span-12 lg:col-span-8">
            <p className="text-xl text-muted-foreground">
              Projects demonstrating systems thinking, user research, and collaborative product development.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-6">
          {projects.map((project, index) => (
            <Project key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}