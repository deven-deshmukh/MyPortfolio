const skillGroups = [
  {
    category: "Languages",
    skills: ["Java", "Python", "C++", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["Git", "GitHub", "GitHub Actions", "Docker", "AWS"],
  },
  {
    category: "Tools",
    skills: ["Android Studio", "VS Code", "Postman", "Jupyter Notebook", "Google Colab"],
  },
  {
    category: "Fundamentals",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Agile/Scrum"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8" data-testid="heading-skills">
        Skills &amp; Technologies
      </h2>
      <div className="space-y-5">
        {skillGroups.map((group, gi) => (
          <div key={gi} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground w-28 flex-shrink-0 pt-1">
              {group.category}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <span
                  key={si}
                  className="px-3 py-1 border border-border rounded text-sm font-medium text-foreground bg-card"
                  data-testid={`skill-${gi}-${si}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
