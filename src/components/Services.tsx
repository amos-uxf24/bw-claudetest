import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import AnimateIn from './AnimateIn'

const ease = [0.22, 1, 0.36, 1] as const

const services = [
  {
    icon: '✦',
    title: 'Web Design',
    desc: 'Conversion-focused interfaces built around your brand identity and user psychology.',
  },
  {
    icon: '⬡',
    title: 'Web Development',
    desc: 'Lightning-fast, accessible, SEO-ready sites built with modern tech stacks.',
  },
  {
    icon: '◈',
    title: 'E-commerce',
    desc: 'Shopify & custom stores engineered to maximise average order value and repeat buyers.',
  },
  {
    icon: '◎',
    title: 'SEO & Performance',
    desc: 'Technical audits, Core Web Vitals optimisation, and content strategy that ranks.',
  },
  {
    icon: '⟁',
    title: 'Brand Identity',
    desc: 'Logo, type, colour, and guidelines that make your brand impossible to ignore.',
  },
  {
    icon: '◱',
    title: 'CRO & Analytics',
    desc: 'A/B testing and data-driven iteration to continuously lift conversion rates.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
}

export default function Services() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isGridVisible = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section id="services" className="bg-surface py-24 border-t border-[#E2E2E2]">
      <div className="container-page">
        {/* Section header */}
        <div className="mb-16">
          <AnimateIn>
            <p className="text-[11px] font-medium tracking-label uppercase text-ink-muted mb-5">
              What We Do
            </p>
          </AnimateIn>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-20">
            <AnimateIn delay={0.08} className="flex-1 min-w-0">
              <h2 className="font-inter font-bold text-ink text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.12] tracking-[-0.025em]">
                Full-Service Digital<br />for Growing Brands.
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.14} className="md:max-w-[420px] shrink-0">
              <p className="text-base text-ink-secondary leading-relaxed">
                From first pixel to final launch — we handle strategy, design, development,
                and growth so you don&apos;t have to.
              </p>
            </AnimateIn>
          </div>
        </div>

        {/* Staggered card grid */}
        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={isGridVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((s) => (
            <motion.article
              key={s.title}
              variants={cardVariants}
              className="group bg-white border border-[#E2E2E2] rounded-lg p-7 flex flex-col gap-6 hover:border-border-strong hover:shadow-sm transition-all duration-200 cursor-default"
            >
              <span
                className="text-xl text-ink-muted group-hover:text-ink transition-colors duration-200"
                aria-hidden
              >
                {s.icon}
              </span>
              <div className="flex flex-col gap-2.5">
                <h3 className="font-inter font-bold text-[17px] text-ink leading-snug">
                  {s.title}
                </h3>
                <p className="text-[14px] text-ink-muted leading-[1.65]">
                  {s.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
