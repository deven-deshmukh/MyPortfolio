const hackathons = [
  {
    name: "Adobe Hackathon",
    result: "Runner-up 🥈",
    description:
      "Competed in Adobe's design and engineering hackathon, building a creative tool solution under tight constraints and presenting to Adobe evaluators.",
    tags: ["Creative Tech", "Design Engineering", "Rapid Prototyping"],
    year: "2026",
  },
  {
    name: "Odoo Hackathon 2026",
    result: "Runner-up 🥈",
    description:
      "Competed against teams building real-world business solutions on the Odoo platform. Delivered a fully functional module under tight time constraints.",
    tags: ["Python", "Odoo", "Business Logic", "Rapid Prototyping"],
    year: "2026",
  },
  {
    name: "TechExpo 2025",
    result: "Runner-up 🥈",
    description:
      "Built and presented a tech project in front of an industry jury. Recognized for innovation, implementation quality, and live demo execution.",
    tags: ["Innovation", "Full-Stack", "Presentation", "Live Demo"],
    year: "2025",
  },
  {
    name: "Kanan 2025",
    result: "Runner-up 🥈",
    description:
      "Participated in a multi-disciplinary hackathon focused on real-world problem solving. Designed and shipped a working prototype in under 24 hours.",
    tags: ["Problem Solving", "Prototyping", "Teamwork", "24-hour sprint"],
    year: "2025",
  },
];

export default function Hackathons() {
  return (
    <section id="hackathons" className="scroll-mt-24">
      <h2
        className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2"
        data-testid="heading-hackathons"
      >
        Hackathons
      </h2>
      <p className="text-foreground/70 font-light text-base mb-8 leading-relaxed">
        I genuinely love the energy of hackathons — the tight deadlines, the
        problem-first mindset, and building something real from scratch with a
        team. I've competed in 4 hackathons so far, placing runner-up in all
        four.
      </p>

      <div className="space-y-4">
        {hackathons.map((h) => (
          <div
            key={h.name}
            className="p-6 rounded-lg border border-border/60 bg-secondary/20 hover:bg-secondary/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
              <div>
                <h3 className="font-semibold text-foreground text-base">
                  {h.name}
                </h3>
                <span className="text-sm text-muted-foreground">{h.year}</span>
              </div>
              <span className="text-sm font-medium text-foreground bg-secondary px-3 py-1 rounded-full border border-border/50 whitespace-nowrap">
                {h.result}
              </span>
            </div>
            <p className="text-foreground/75 font-light text-sm leading-relaxed mb-4">
              {h.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {h.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-muted-foreground border border-border/50 rounded px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground font-light italic">
        Always looking for the next one — if you're building a team, let's talk.
      </p>
    </section>
  );
}
