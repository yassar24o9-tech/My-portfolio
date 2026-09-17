const journeySteps = [
  {
    title: 'Learning',
    description: 'Building a strong foundation in web fundamentals, design thinking, and problem-solving.',
  },
  {
    title: 'Building',
    description: 'Turning ideas into working interfaces and real projects that help me understand implementation deeply.',
  },
  {
    title: 'Improving',
    description: 'Refining code quality, structure, and user experience through iteration and feedback.',
  },
  {
    title: 'Full-Stack',
    description: 'Expanding beyond the frontend by learning backend systems, APIs, and data flows.',
  },
  {
    title: 'Real Products',
    description: 'Working toward building useful products that solve real problems and create value.',
  },
];

function Journey() {
  return (
    <section id="journey" className="section-shell py-20 md:py-24">
      <div data-reveal className="mb-12 max-w-2xl">
        <p className="section-kicker">My Journey</p>
        <h2 className="section-heading">A path built through learning, shipping, and improving.</h2>
      </div>

      <div className="relative">
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-500/0 via-cyan-400/70 to-cyan-500/0 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-8">
          {journeySteps.map((step, index) => (
            <div
              key={step.title}
              data-reveal
              className={`relative grid gap-6 md:grid-cols-2 md:items-center ${
                index % 2 === 0 ? 'md:[&>*:first-child]:col-start-1 md:[&>*:first-child]:col-end-2' : 'md:[&>*:first-child]:col-start-2 md:[&>*:first-child]:col-end-3'
              }`}
            >
              <div className={`md:${index % 2 === 0 ? 'pr-10' : 'pl-10'} md:text-${index % 2 === 0 ? 'right' : 'left'}`}>
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_0_0_1px_rgba(34,211,238,0.04)]">
                  <div className="flex items-center gap-4 md:justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 text-sm font-bold text-cyan-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xs uppercase tracking-[0.22em] text-slate-400">Step {index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-300">{step.description}</p>
                </div>
              </div>

              <div className="md:block hidden">
                <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
