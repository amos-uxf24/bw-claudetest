import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import AnimateIn from './AnimateIn'

const ease = [0.22, 1, 0.36, 1] as const

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We deep-dive into your business goals, audience, and competitors to map a clear strategic direction.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'High-fidelity mockups grounded in conversion research. Every layout decision has a reason.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Clean, performant code. Pixel-perfect execution. Tested across devices before a single line ships.',
  },
  {
    num: '04',
    title: 'Launch & Grow',
    desc: 'We handle deployment, monitor performance, and iterate based on real user data post-launch.',
  },
]

interface StepCardProps {
  num: string
  title: string
  desc: string
  delay: number
}

function StepCard({ num, title, desc, delay }: StepCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease }}
      className="flex flex-col"
    >
      {/* Step number — decorative */}
      <span className="font-inter font-bold text-[3rem] leading-none text-[#EFEFEF] mb-5 select-none">
        {num}
      </span>

      {/* Divider */}
      <div className="w-10 h-px bg-ink mb-5" />

      {/* Content */}
      <h3 className="font-inter font-bold text-[18px] text-ink mb-2.5 leading-snug">
        {title}
      </h3>
      <p className="text-[14px] text-ink-muted leading-[1.65]">
        {desc}
      </p>
    </motion.div>
  )
}

export default function Process() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section id="process" className="py-24 bg-white border-t border-[#E2E2E2]">
      <div className="container-page">
        {/* Section header */}
        <div ref={headerRef} className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease }}
            className="text-[11px] font-medium tracking-label uppercase text-ink-muted mb-5"
          >
            How We Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="font-inter font-bold text-ink text-[clamp(2rem,3.5vw,2.75rem)] leading-[1.12] tracking-[-0.025em]"
          >
            From Brief to Launch<br />in Four Steps.
          </motion.h2>
        </div>

        {/* Step cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {steps.map((step, i) => (
            <StepCard key={step.num} {...step} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
