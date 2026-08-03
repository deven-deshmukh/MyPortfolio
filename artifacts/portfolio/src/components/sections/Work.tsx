const projects = [
  {
    title: "MediLinks",
    tags: ["Python", "Machine Learning", "Deep Learning", "CNN"],
    period: "Jan 2025 – May 2025",
    description:
      "Engineered a multi-disease diagnostic pipeline using CNNs and classical ML models to classify COVID-19, pneumonia, and breast cancer from 4,000+ patient records. Implemented data preprocessing and augmentation pipelines, improving prediction accuracy to 70%.",
  },
  {
    title: "Food Delivery App",
    tags: ["Java", "Android Studio", "Firebase"],
    period: "May 2024 – Jun 2024",
    description:
      "Built a native Android food-ordering app with user authentication, menu browsing, cart management, and real-time order tracking via Firebase Realtime Database. Eliminated third-party delivery commissions for local vendors by enabling direct customer ordering.",
  },
  {
    title: "MERN Stack E-Commerce Platform",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay"],
    period: "Jul 2026 – Sep 2026",
    description:
      "Full-stack e-commerce platform with JWT-based authentication and role-based access control for sellers and customers. Built RESTful APIs for product catalog, order management, and inventory. Integrated Razorpay for secure real-time transactions.",
  },
];

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8" data-testid="heading-work">Selected Work</h2>
      <div className="space-y-12">
        {projects.map((project, index) => (
          <div key={index} className="group" data-testid={`project-${index}`}>
            <div className="flex items-baseline justify-between flex-wrap gap-2 mb-2">
              <h3 className="text-xl font-semibold text-foreground" data-testid={`project-title-${index}`}>{project.title}</h3>
              <span className="text-sm text-muted-foreground font-light">{project.period}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {project.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  className="text-xs font-semibold px-2 py-1 bg-secondary text-secondary-foreground rounded"
                  data-testid={`project-tag-${index}-${tagIndex}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-foreground/80 font-light leading-relaxed" data-testid={`project-desc-${index}`}>
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
