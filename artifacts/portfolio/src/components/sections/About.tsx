export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6" data-testid="heading-about">About</h2>
      <div className="text-foreground/90 font-light text-base md:text-lg leading-relaxed space-y-6">
        <p data-testid="text-about-1">
          I am a Computer Science student specializing in Artificial Intelligence and Machine Learning at Parul University. I am passionate about building software that is reliable, user-friendly, and solves real-world problems.
        </p>
        <p data-testid="text-about-2">
          During my time as an Android Developer Intern at Sumago Infotech, I worked on improving app stability and enhancing the user experience, learning the importance of scalable architecture and clean code.
        </p>
        <p data-testid="text-about-3">
          Outside of work, hackathons are where I feel most alive as an engineer. The pressure of a countdown, an unsolved problem, and a team to rely on — I've placed runner-up in every hackathon I've entered, and I'm always hungry for the next one.
        </p>
      </div>
      
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-secondary/30 rounded-lg border border-border/50">
          <div className="text-2xl font-semibold mb-1 text-foreground" data-testid="stat-leetcode">200+</div>
          <div className="text-sm text-muted-foreground font-medium">LeetCode problems solved</div>
        </div>
        <div className="p-6 bg-secondary/30 rounded-lg border border-border/50">
          <div className="text-2xl font-semibold mb-1 text-foreground" data-testid="stat-hackathon">3&times;</div>
          <div className="text-sm text-muted-foreground font-medium">Hackathon runner-up</div>
        </div>
        <div className="p-6 bg-secondary/30 rounded-lg border border-border/50">
          <div className="text-2xl font-semibold mb-1 text-foreground" data-testid="stat-crash">35%</div>
          <div className="text-sm text-muted-foreground font-medium">Crash reduction at Sumago</div>
        </div>
      </div>
    </section>
  );
}
