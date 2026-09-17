const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Email', href: 'mailto:hello@yassariqbal.dev' },
];

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="section-shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-lg font-black tracking-[0.28em] text-white">YASSAR</div>
          <p className="mt-2 text-sm text-slate-400">Frontend Developer • Building toward Full-Stack</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-sm text-slate-500">
        © 2026 Yassar Iqbal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
