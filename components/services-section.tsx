'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { services } from '@/lib/site-data'
import { useAssistant } from '@/components/assistant/assistant-context'
import { Reveal } from '@/components/reveal'

export function ServicesSection() {
  const { openAssistant } = useAssistant()

  return (
    <section id="services" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Services
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            One platform for every home service
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Transparent pricing, AI-diagnosed jobs, and same-day availability
            across every trade.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <motion.button
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  onClick={() =>
                    openAssistant(`I need help with ${s.name.toLowerCase()}.`)
                  }
                  className="group relative flex h-full w-full flex-col rounded-2xl border border-border bg-card p-6 text-left shadow-sm transition-colors hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                >
                  {s.popular && (
                    <span className="absolute right-4 top-4 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      Popular
                    </span>
                  )}
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{s.name}</h3>
                  <p className="text-sm font-medium text-primary/80">{s.tagline}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Starting at</p>
                      <p className="font-display text-lg font-bold">{s.priceFrom}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                        <Clock className="size-3.5" />
                        {s.eta}
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
