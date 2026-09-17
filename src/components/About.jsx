const points = [
  'Web development that turns ideas into usable experiences',
  'Learning by building small products and solving real problems',
  'A frontend-first foundation with a growing full-stack mindset',
];

function About() {
  return (
    <section id="about" className="section-shell py-20 md:py-24">
      <div data-reveal className="mb-10 max-w-3xl">
        <p className="section-kicker">About Me</p>
        <h2 className="section-heading">I like building things that work and improve with each iteration.</h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div data-reveal className="rounded-3xl border border-white/10 bg-slate-900/60 p-7 md:p-8">
          <p className="text-lg leading-8 text-slate-200 md:text-xl">
            I&apos;m Yassar, a developer who enjoys turning ideas into real digital experiences. I learn
            primarily by building projects, experimenting, solving problems, and understanding how
            things work.
          </p>

          <div className="mt-8 space-y-5">
            {points.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="mt-1.5 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]" />
                <p className="text-base leading-7 text-slate-300">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="rounded-3xl border border-cyan-400/20 bg-cyan-500/5 p-6 md:p-7">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Developer profile</p>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan-200">
              Frontend
            </span>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Current focus</p>
              <p className="mt-2 text-lg font-semibold text-white">Responsive interfaces</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Learning path</p>
              <p className="mt-2 text-lg font-semibold text-white">Full-stack foundation</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Working style</p>
              <p className="mt-2 text-lg font-semibold text-white">Build, test, improve</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
