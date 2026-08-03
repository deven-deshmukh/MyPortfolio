import { Link } from 'wouter';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm py-4">
      <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-foreground tracking-tight" data-testid="link-home">
          Deven Deshmukh
        </Link>
        <nav className="hidden sm:flex gap-6 text-sm text-muted-foreground font-medium">
          <a href="#about" className="hover:text-foreground transition-colors" data-testid="nav-about">About</a>
          <a href="#work" className="hover:text-foreground transition-colors" data-testid="nav-work">Work</a>
          <a href="#skills" className="hover:text-foreground transition-colors" data-testid="nav-skills">Skills</a>
          <a href="#experience" className="hover:text-foreground transition-colors" data-testid="nav-experience">Experience</a>
          <a href="#contact" className="hover:text-foreground transition-colors" data-testid="nav-contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
