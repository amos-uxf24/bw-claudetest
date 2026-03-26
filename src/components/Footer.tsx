const links = ['Services', 'Work', 'Process', 'About']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="container-page py-20">
        {/* CTA block */}
        <div className="pb-16 mb-16 border-b border-white/10">
          <p className="text-[11px] font-medium tracking-label uppercase text-white/40 mb-7">
            Start a Project
          </p>
          <h2 className="font-inter font-bold text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] tracking-[-0.03em] mb-8 max-w-lg">
            Ready to Build Something Great?
          </h2>
          <a
            href="mailto:hello@arcta.studio"
            className="inline-flex items-center gap-2 bg-white text-ink font-inter font-bold text-[15px] px-7 py-4 rounded-md hover:bg-surface transition-colors duration-150"
          >
            Get in touch
            <span aria-hidden>→</span>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
          <a
            href="/"
            className="font-inter font-bold text-[13px] tracking-[3px] uppercase text-white shrink-0"
          >
            ARCTA
          </a>

          <nav className="flex flex-wrap gap-6">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-white/50 hover:text-white transition-colors duration-150"
              >
                {link}
              </a>
            ))}
          </nav>

          <p className="text-sm text-white/30 sm:ml-auto">
            © {year} Arcta Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
