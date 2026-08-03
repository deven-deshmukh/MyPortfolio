export default function Hero() {
  return (
    <section id="hero" className="pt-8 md:pt-16 pb-4 animate-in fade-in duration-1000">
      <div className="flex flex-col sm:flex-row sm:items-center gap-8">
        <img
          src={`${import.meta.env.BASE_URL}profile.webp`}
          alt="Deven Deshmukh"
          className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover object-top border-2 border-border/40 shadow-sm flex-shrink-0"
          data-testid="img-hero-photo"
        />
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-4" data-testid="text-hero-name">
            Deven Deshmukh
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light mb-6 leading-relaxed" data-testid="text-hero-tagline">
            Software Engineer &middot; Open to SDE Internships
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span data-testid="text-hero-location">Vadodara, GJ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
