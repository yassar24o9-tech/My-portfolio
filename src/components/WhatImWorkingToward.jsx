const milestones = [
  'Frontend Development',
  'Full-Stack Development',
  'Real-World Products',
  'Business & Entrepreneurship',
];

function WhatImWorkingToward() {
  return (
    <section className="section-shell py-20 md:py-24">
      <div data-reveal className="mb-12 max-w-2xl">
        <p className="section-kicker">What I&apos;m working toward</p>
        <h2 className="section-heading">The goal is not just to learn technologies, but to build useful products with them.</h2>
      </div>

      <div data-reveal className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 md:p-8">
        <div className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-center md:gap-8">
          {milestones.map((item, index) => (
            <div key={item} className="flex items-center gap-3 md:flex-col">
              <div className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-200">
                {item}
              </div>
              {index < milestones.length - 1 && (
                <span className="text-xl text-cyan-300 md:rotate-90">↓</span>
              )}
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-8 text-slate-300 md:text-lg">
          I want to build skills that help me create products people actually use: thoughtful interfaces,
          working systems behind them, and the ability to turn ideas into something real.
        </p>
      </div>
    </section>
  );
}

export default WhatImWorkingToward;
