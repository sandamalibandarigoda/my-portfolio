export default function Home() {
  const projects = [
    {
      title: "Web-Based Construction Management System",
      role: "Project Management Module & UML/ER Design",
      tech: ["Java", "Spring Boot", "MySQL", "HTML", "CSS"],
      summary:
        "Group software engineering project designed with structured relational schemas and module workflows for project tracking and coordination.",
      githubUrl: "https://github.com/sandamalibandarigoda",
    },
    {
      title: "Industry-Ready Java Practice Portfolio",
      role: "Developer",
      tech: ["Java", "OOP", "Data Structures", "Maven"],
      summary:
        "Modular Java console applications focusing on clean object-oriented design, validation, and problem-solving.",
      githubUrl: "https://github.com/sandamalibandarigoda/industry-ready-java-practice",
    },
    {
      title: "Employee Performance & Productivity ML Analysis",
      role: "Data Preprocessing & Model Evaluation",
      tech: ["Python", "Pandas", "Scikit-learn", "PCA", "SVM", "K-Means"],
      summary:
        "Exploratory data analysis, feature preprocessing, dimensionality reduction, and classification/clustering model comparisons.",
      githubUrl: "https://github.com/sandamalibandarigoda",
    },
  ];

  const skills = [
    "Java & Spring Boot",
    "Next.js / TypeScript / HTML / CSS",
    "MySQL & SQL Server",
    "Git & GitHub",
    "UML & ER Modeling",
    "Data Analysis & ML (Python / R)",
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-400 selection:text-zinc-950">
      {/* Navigation */}
      <header className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-base font-semibold tracking-tight text-white">
            Darshani Bandarigoda
          </a>
          <nav className="flex gap-6 text-sm text-zinc-400">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6 py-16 space-y-24">
        {/* Hero Section */}
        <section className="space-y-6">
          <p className="inline-block rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-xs font-medium text-amber-300">
            IT &amp; Software Engineering Undergraduate • Psychology &amp; Counselling
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Building structured software solutions with an analytical, human-centered mindset.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-400">
            I&apos;m Darshani Sandamali Bandarigoda, a software engineering and IT student working
            across full-stack web development, database design, Java applications, and applied
            machine learning.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              View Projects
            </a>
            <a
              href="https://github.com/sandamalibandarigoda"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              GitHub Profile
            </a>
          </div>
        </section>

        {/* About & Skills */}
        <section id="about" className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">About Me</h2>
            <p className="text-sm leading-7 text-zinc-400">
              I enjoy turning real-world requirements into clean architectures, clear database
              schemas, and maintainable code. Alongside software engineering and data analysis, my
              background in psychology strengthens how I approach communication, teamwork, and
              user-focused problem solving.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">Core Stack &amp; Tools</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold text-white">Selected Projects</h2>
            <span className="text-xs text-zinc-500">Update links &amp; details anytime</span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-amber-300">{project.role}</p>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="text-sm leading-6 text-zinc-400">{project.summary}</p>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-amber-300 hover:underline"
                  >
                    View on GitHub →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold text-white">Get in Touch</h2>
            <p className="text-sm text-zinc-400">
              Open to software engineering internships, collaborative projects, and academic work.
            </p>
          </div>
          <a
            href="mailto:your-email@example.com"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 text-center"
          >
            Send an Email
          </a>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Darshani Sandamali Bandarigoda. Built with Next.js &amp;
        Tailwind CSS.
      </footer>
    </div>
  );
}