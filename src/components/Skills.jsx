const knownSkills = [
  { name: 'HTML', description: 'Semantic structure and accessible markup' },
  { name: 'CSS', description: 'Responsive layouts and polished visual systems' },
  { name: 'JavaScript', description: 'Interactivity, logic, and frontend behavior' },
  { name: 'React', description: 'Reusable interfaces and component-driven UI' },
  { name: 'Tailwind CSS', description: 'Fast, clean styling with scalable design tokens' },
  { name: 'Git', description: 'Version control and project workflow' },
  { name: 'GitHub', description: 'Collaboration and project visibility' },
  { name: 'REST APIs', description: 'Connecting data and integrating services' },
  { name: 'Figma', description: 'Design exploration and interface planning' },
  { name: 'VS Code', description: 'Daily workflow and efficient development setup' },
];

const learningSkills = [
  { name: 'Node.js', description: 'Server-side JavaScript runtime' },
  { name: 'Backend Development', description: 'Understanding APIs and application logic' },
  { name: 'Databases', description: 'Data modeling and persistence fundamentals' },
];

function Skills() {
  return (
    <section id="skills" className="section-shell py-20 md:py-24">
      <div data-reveal className="mb-12 max-w-2xl">
        <p className="section-kicker">Skills / Toolbox</p>
        <h2 className="section-heading">Practical tools I use and the systems I’m actively learning.</h2>
      </div>

      <div className="space-y-12">
        <div>
          <h3 data-reveal className="mb-6 text-xl font-semibold text-white">Currently using</h3>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {knownSkills.map((skill) => (
              <div
                key={skill.name}
                data-reveal
                className="group rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.08)]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-sm font-bold text-cyan-300">
                  {skill.name.slice(0, 2).toUpperCase()}
                </div>
                <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-300">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 data-reveal className="mb-6 text-xl font-semibold text-white">Currently learning</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {learningSkills.map((skill) => (
              <div
                key={skill.name}
                data-reveal
                className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-500/10"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-200">
                  {skill.name.slice(0, 2).toUpperCase()}
                </div>
                <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-300">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
