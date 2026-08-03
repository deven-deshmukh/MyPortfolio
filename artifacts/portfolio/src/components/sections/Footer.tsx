export default function Footer() {
  return (
    <footer id="contact" className="mt-32 py-12 bg-secondary/30 border-t border-border/50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-4 text-foreground" data-testid="heading-contact">Let's connect.</h2>
        <p className="text-foreground/80 font-light mb-8 max-w-md leading-relaxed" data-testid="text-contact-available">
          I'm currently available for SDE internships. If you have an opportunity or just want to chat, feel free to reach out.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a 
            href="mailto:devendeshmukh192007@gmail.com" 
            className="inline-flex items-center justify-center h-11 px-8 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
            data-testid="link-email"
          >
            Email Me
          </a>
          <a 
            href="https://linkedin.com/in/devendeshmukh" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-8 rounded-md border border-border bg-background text-foreground font-medium hover:bg-secondary transition-colors"
            data-testid="link-linkedin"
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/deven-deshmukh" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-8 rounded-md border border-border bg-background text-foreground font-medium hover:bg-secondary transition-colors"
            data-testid="link-github"
          >
            GitHub
          </a>
        </div>
        
        <div className="text-sm text-muted-foreground font-medium flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <span data-testid="text-footer-copyright">&copy; {new Date().getFullYear()} Deven Deshmukh.</span>
          <span data-testid="text-footer-location">Based in Vadodara, Gujarat.</span>
        </div>
      </div>
    </footer>
  );
}
