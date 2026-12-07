const githubProfile = 'https://github.com/yassar24o9-tech';

const projects = [
  {
    name: 'Code Craft Labs',
    repository: 'Code-Craft-Labs',
    description: 'Digital agency site showcasing web development, UI/UX design, and AI services.',
    website: 'https://code-craft-labs-lovat.vercel.app',
    screenshot: 'code-craft-labs.webp',
    screenshotAlt: 'Code Craft Labs homepage',
  },
  {
    name: "St. Joseph’s Convent School",
    repository: 'Convent-School-',
    description: 'School website concept for Rajouri with academic information, campus photography, and contact details.',
    website: 'https://convent-school-six.vercel.app',
    screenshot: 'convent-school.webp',
    screenshotAlt: 'St. Joseph’s Convent School homepage',
  },
  {
    name: 'YES DS High School',
    repository: 'Yes-Ds-School',
    description: 'School website for YES DS High School in Rajouri, with information for students and families.',
    website: 'https://yes-ds-school.vercel.app',
    screenshot: 'yes-ds-school.webp',
    screenshotAlt: 'YES DS High School homepage',
  },
  {
    name: 'My Portfolio',
    repository: 'My-portfolio',
    description: 'Personal developer portfolio built with React, Vite, and Tailwind CSS.',
    website: 'https://my-portfolio-plum-theta-96.vercel.app',
    screenshot: 'my-portfolio.webp',
    screenshotAlt: 'Yassar Iqbal’s developer portfolio homepage',
  },
  {
    name: 'SMR Mart',
    repository: 'SMR-Mart',
    description: 'Repository for the SMR Mart website.',
  },
];

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-shell scroll-mt-20 py-20 md:py-24">
      <div data-reveal className="mb-10">
        <p className="section-kicker">Portfolio</p>
        <h2 id="projects-heading" className="section-heading">Projects</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.repository}
            data-reveal
            className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 transition-colors hover:border-cyan-400/30"
          >
            {project.screenshot ? (
              <img
                src={`${import.meta.env.BASE_URL}projects/${project.screenshot}`}
                alt={project.screenshotAlt}
                width="1152"
                height="720"
                loading="lazy"
                decoding="async"
                className="aspect-[8/5] w-full border-b border-white/10 object-cover object-top"
              />
            ) : (
              <div className="grid aspect-[8/5] w-full place-items-center border-b border-white/10 bg-slate-950/60 px-4 text-center text-sm text-slate-400">
                Screenshot pending
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-white">{project.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                {project.website && (
                  <a href={project.website} aria-label={`Visit ${project.name}`} className="text-cyan-300 underline-offset-4 hover:underline">
                    Visit site
                  </a>
                )}
                <a
                  href={`${githubProfile}/${project.repository}`}
                  aria-label={`View ${project.name} on GitHub`}
                  className="text-slate-300 underline-offset-4 hover:text-white hover:underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
