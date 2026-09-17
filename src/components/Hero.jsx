function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_38%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="section-shell relative z-10 text-center">
        <div
          data-reveal
          className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-200"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          Currently learning &amp; building
        </div>

        <h1
          data-reveal
          className="mt-8 max-w-5xl text-5xl font-black tracking-[-0.06em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          Hi, I&apos;m <span className="text-cyan-400">Yassar.</span>
          <br />
          I BUILD. <span className="text-cyan-400">I LEARN.</span>
          <br />
          I KEEP IMPROVING.
        </h1>

        <p
          data-reveal
          className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg"
        >
          I&apos;m a frontend developer focused on building modern, responsive web experiences. I&apos;m
          currently expanding my skills toward full-stack development through real projects.
        </p>

        <div data-reveal className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300 active:translate-y-0"
          >
            Let&apos;s Connect
          </a>
        </div>

        <div data-reveal className="mt-14 flex flex-col items-center justify-center gap-5 text-left md:flex-row">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-left shadow-[0_0_0_1px_rgba(34,211,238,0.05)]">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Focus
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-slate-200">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5">React</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5">HTML</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5">CSS</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5">APIs</span>
            </div>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-5 text-left">
            <div className="mb-3 text-xs uppercase tracking-[0.18em] text-cyan-200">Current direction</div>
            <p className="text-sm leading-6 text-slate-200">
              Learning full-stack fundamentals while building practical interfaces and products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
