import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  }
}

export default function Hero() {
  return (
    <section className="pt-20 min-h-screen flex flex-col justify-center bg-white">
      <div className="container-page w-full py-20 md:py-28">
        {/* Label */}
        <motion.p
          {...fadeUp(0.1)}
          className="text-[11px] font-medium tracking-label uppercase text-ink-muted mb-7"
        >
          Web Design &amp; Development Studio
        </motion.p>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-inter font-bold text-ink text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.06] tracking-[-0.03em] max-w-[900px] mb-8"
        >
          We Build Digital Experiences That Convert.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-[clamp(1rem,1.5vw,1.25rem)] text-ink-secondary leading-[1.65] max-w-[560px] mb-12"
        >
          Arcta Studio partners with ambitious brands to design, build, and launch
          high-performance websites that turn visitors into customers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.38)}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 bg-ink text-white font-inter font-bold text-[15px] px-7 py-4 rounded-md hover:bg-ink-secondary transition-colors duration-150"
          >
            Start a project
            <span aria-hidden>→</span>
          </a>
          <a
            href="#services"
            className="inline-flex items-center bg-white text-ink font-inter font-bold text-[15px] px-7 py-4 rounded-md border border-[#E2E2E2] hover:border-border-strong transition-colors duration-150"
          >
            See our work
          </a>
        </motion.div>

        {/* Trust badge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="text-sm text-ink-muted"
        >
          ★★★★★
          <span className="ml-2">Trusted by 40+ brands across Europe &amp; North America</span>
        </motion.p>
      </div>
    </section>
  )
}
