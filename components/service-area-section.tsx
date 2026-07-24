'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { MapPin, Clock, CheckCircle2, Navigation } from 'lucide-react'
import { serviceAreas } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function ServiceAreaSection() {
  const [active, setActive] = useState(serviceAreas[0].city)
  const current = serviceAreas.find((a) => a.city === active) ?? serviceAreas[0]

  return (
    <section id="area" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Service Area
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            AI dispatch across Central Texas
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Our routing engine assigns the closest certified crew for the fastest
            possible response.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Coverage panel */}
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <div className="grid-pattern absolute inset-0 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              {/* coverage rings */}
              <div className="absolute left-1/2 top-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20" />
              <div className="absolute left-1/2 top-1/2 size-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/25" />
              <div className="absolute left-1/2 top-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/30" />

              {serviceAreas.map((a) => {
                const isActive = a.city === active
                return (
                  <button
                    key={a.city}
                    type="button"
                    onClick={() => setActive(a.city)}
                    style={{ left: `${a.x}%`, top: `${a.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    aria-label={`${a.city} service area`}
                  >
                    <span className="relative flex items-center justify-center">
                      {isActive && (
                        <motion.span
                          className="absolute size-8 rounded-full bg-primary/30"
                          animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity }}
                        />
                      )}
                      <span
                        className={cn(
                          'flex items-center justify-center rounded-full shadow-md transition-all',
                          isActive
                            ? 'size-9 bg-primary text-primary-foreground'
                            : 'size-7 bg-background text-primary hover:bg-primary hover:text-primary-foreground',
                        )}
                      >
                        <MapPin className="size-4" />
                      </span>
                    </span>
                    <span
                      className={cn(
                        'absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] font-semibold',
                        isActive ? 'bg-primary text-primary-foreground' : 'text-foreground',
                      )}
                    >
                      {a.city}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Detail + list */}
          <div className="flex flex-col gap-4">
            <Reveal>
              <div className="rounded-3xl border border-border bg-primary p-6 text-primary-foreground shadow-lg shadow-primary/20">
                <div className="flex items-center gap-2 text-sm font-medium opacity-90">
                  <Navigation className="size-4" />
                  Now serving
                </div>
                <p className="mt-1 font-display text-3xl font-extrabold">{current.city}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-primary-foreground/10 p-3">
                    <p className="flex items-center gap-1.5 text-xs opacity-90">
                      <Clock className="size-3.5" /> Avg response
                    </p>
                    <p className="mt-1 font-display text-xl font-bold">{current.response}</p>
                  </div>
                  <div className="rounded-xl bg-primary-foreground/10 p-3">
                    <p className="flex items-center gap-1.5 text-xs opacity-90">
                      <CheckCircle2 className="size-3.5" /> Jobs done
                    </p>
                    <p className="mt-1 font-display text-xl font-bold">{current.jobs}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-3">
                {serviceAreas.map((a) => (
                  <button
                    key={a.city}
                    type="button"
                    onClick={() => setActive(a.city)}
                    className={cn(
                      'rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors',
                      a.city === active
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                    )}
                  >
                    {a.city}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
