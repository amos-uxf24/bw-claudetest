import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const brands = ['OLVIDA', 'LUMIO', 'FJARR', 'STRATA', 'NORTEX', 'NORDVIK']
// Quadruple for a generous seamless loop buffer
const ticker = [...brands, ...brands, ...brands, ...brands]

export default function Brands() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section className="py-14 border-y border-[#E2E2E2] overflow-hidden">
      {/* Label */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="container-page mb-8"
      >
        <p className="text-[11px] font-medium tracking-label uppercase text-border-strong">
          Brands We&apos;ve Worked With
        </p>
      </motion.div>

      {/* Marquee — pure CSS for buttery performance */}
      <div className="w-full overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee">
          {ticker.map((brand, i) => (
            <span
              key={i}
              className="font-inter font-bold text-[15px] tracking-[2px] text-border-strong px-10 whitespace-nowrap select-none"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
