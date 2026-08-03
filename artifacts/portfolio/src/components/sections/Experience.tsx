export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8" data-testid="heading-experience">Experience &amp; Education</h2>
      <div className="space-y-12 border-l border-border/80 ml-2 pl-6 relative">

        {/* Experience */}
        <div className="relative" data-testid="exp-sumago">
          <div className="absolute w-2.5 h-2.5 bg-foreground rounded-full -left-[29px] top-1.5"></div>
          <div className="text-sm font-medium text-muted-foreground mb-1">June 2024 &ndash; July 2025</div>
          <h3 className="text-lg font-semibold text-foreground">Android Application Developer Intern</h3>
          <div className="text-foreground/80 font-medium mb-3">Sumago Infotech Pvt. Ltd. &middot; Nashik, MH</div>
          <ul className="space-y-1.5 text-base text-foreground/75 font-light leading-relaxed list-none">
            <li>Built 5 Android UI screens (Java, Android Studio) for an app with 10K+ users.</li>
            <li>Shipped 3+ features and fixed 100+ bugs with a 5-person team, cutting crashes by 35%.</li>
            <li>Managed Git version control across 200+ commits and 100+ feature branches in Agile sprints.</li>
          </ul>
        </div>

        {/* Education 1 */}
        <div className="relative" data-testid="edu-parul">
          <div className="absolute w-2.5 h-2.5 bg-muted-foreground rounded-full -left-[29px] top-1.5"></div>
          <div className="text-sm font-medium text-muted-foreground mb-1">Aug 2025 &ndash; Present</div>
          <h3 className="text-lg font-semibold text-foreground">B.Tech CSE (AIML)</h3>
          <div className="text-foreground/80 font-medium mb-1">Parul University &middot; Vadodara, GJ</div>
          <div className="text-sm text-muted-foreground">CGPA: 6.78</div>
        </div>

        {/* Education 2 */}
        <div className="relative" data-testid="edu-kbh">
          <div className="absolute w-2.5 h-2.5 bg-muted-foreground rounded-full -left-[29px] top-1.5"></div>
          <div className="text-sm font-medium text-muted-foreground mb-1">Aug 2021 &ndash; May 2024</div>
          <h3 className="text-lg font-semibold text-foreground">Diploma in Computer Technology</h3>
          <div className="text-foreground/80 font-medium mb-1">KBH Polytechnic &middot; Malegaon, MH</div>
          <div className="text-sm text-muted-foreground">Aggregate: 78.23%</div>
        </div>

      </div>
    </section>
  );
}
