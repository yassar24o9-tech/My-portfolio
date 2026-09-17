const socialLinks = [
  {
    label: 'GitHub',
    value: 'github.com',
    href: 'https://github.com/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.31 6.84 9.66.5.1.68-.22.68-.49 0-.24-.01-1.03-.02-1.86-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.9-.63.07-.62.07-.62 1 .07 1.53 1.07 1.53 1.07.89 1.57 2.34 1.12 2.91.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.15-4.56-5.13 0-1.13.39-2.06 1.03-2.79-.11-.27-.45-1.36.1-2.84 0 0 .84-.28 2.75 1.06A9.08 9.08 0 0 1 12 6.84c.85 0 1.7.12 2.49.35 1.9-1.34 2.74-1.06 2.74-1.06.55 1.48.21 2.57.1 2.84.65.73 1.03 1.66 1.03 2.79 0 4-2.35 4.87-4.58 5.12.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .28.18.6.69.49A10.08 10.08 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/yassar-iqbal-41244137a',
    href: 'https://www.linkedin.com/in/yassar-iqbal-41244137a/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M6.94 8.5A1.5 1.5 0 1 1 6.94 5a1.5 1.5 0 0 1 0 3.5ZM5.5 9.75h2.88v8.5H5.5v-8.5Zm4.6 0h2.76v1.16h.04c.38-.72 1.33-1.48 2.74-1.48 2.93 0 3.47 1.92 3.47 4.42v4.4h-2.89v-4.13c0-1.02-.02-2.33-1.42-2.33-1.43 0-1.65 1.11-1.65 2.26v4.2H10.1v-8.5Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: '@yassariqbal',
    href: 'https://www.instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z" />
      </svg>
    ),
  },
];

function Projects() {
  return (
    <section id="projects" className="section-shell py-20 md:py-24">
      <div data-reveal className="mb-10 max-w-2xl">
        <p className="section-kicker">Connect</p>
        <h2 className="section-heading">Let&apos;s stay in touch and build something useful.</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            data-reveal
            className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.08)]"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 transition duration-300 group-hover:scale-105 group-hover:bg-cyan-500/15">
              {link.icon}
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{link.label}</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{link.value}</h3>
            <p className="mt-3 text-sm text-slate-300 transition group-hover:text-cyan-200">Open profile</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;
