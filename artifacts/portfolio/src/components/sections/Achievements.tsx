export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6" data-testid="heading-achievements">
        Achievements &amp; Certifications
      </h2>
      <ul className="space-y-4 text-foreground/90 font-light text-base md:text-lg leading-relaxed">
        <li className="flex items-start gap-3" data-testid="achievement-1">
          <span className="text-muted-foreground mt-1">&mdash;</span>
          <div>
            <strong className="font-medium text-foreground">Hackathon Runner-up &times;4:</strong>{" "}
            TechExpo 2025, Kanan 2025, Odoo Hackathon 2026, Adobe Hackathon
          </div>
        </li>
        <li className="flex items-start gap-3" data-testid="achievement-2">
          <span className="text-muted-foreground mt-1">&mdash;</span>
          <div>
            <strong className="font-medium text-foreground">Competitive Programming:</strong>{" "}
            200+ LeetCode &middot; 100+ Codeforces &middot; 100+ HackerRank
          </div>
        </li>
        <li className="flex items-start gap-3" data-testid="achievement-3">
          <span className="text-muted-foreground mt-1">&mdash;</span>
          <div>
            <strong className="font-medium text-foreground">Certified:</strong>{" "}
            AI &amp; Data Science (Intellipaat &times; IIT Indore) &middot; C, C++, Java, Python (offline)
          </div>
        </li>
      </ul>
    </section>
  );
}
