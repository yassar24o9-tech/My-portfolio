const contactLinks = [
  { label: 'Email', value: 'hello@yassariqbal.dev', href: 'mailto:hello@yassariqbal.dev' },
  { label: 'GitHub', value: 'github.com', href: 'https://github.com/' },
  { label: 'LinkedIn', value: 'linkedin.com/in', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', value: '@yassariqbal', href: 'https://www.instagram.com/' },
];

function Contact() {
  return (
    <section id="contact" className="section-shell py-20 md:py-24">
      <div data-reveal className="rounded-[2rem] border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(14,116,144,0.18),rgba(15,23,42,0.85))] p-7 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="section-kicker">Let&apos;s connect</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] text-white sm:text-4xl md:text-5xl">
              Have an idea? Let&apos;s build it.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 md:text-lg">
              I&apos;m open to projects, collaborations, and opportunities where I can build meaningful user experiences and keep learning through real work.
            </p>

            <a
              href="mailto:hello@yassariqbal.dev"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0"
            >
              Let&apos;s Connect
            </a>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Reach out</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  <span className="font-medium text-white">{link.label}</span>
                  <span className="truncate text-right">{link.value}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
