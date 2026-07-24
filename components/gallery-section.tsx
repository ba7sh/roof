'use client'

import { useState } from 'react'
import { MapPin, CalendarDays, Package, Quote } from 'lucide-react'
import { projects } from '@/lib/site-data'
import { CompareSlider } from '@/components/compare-slider'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function GallerySection() {
  const [active, setActive] = useState(projects[0].id)
  const project = projects.find((p) => p.id === active) ?? projects[0]

  return (
    <section id="work" className="border-y border-border bg-card/50 px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Work
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Real projects. Drag to see the difference.
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Every job is documented start to finish and shared in the customer portal.
          </p>
        </Reveal>

        <div className="mt-8 flex justify-center gap-2">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active === p.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-muted-foreground hover:text-foreground',
              )}
            >
              {p.service}
            </button>
          ))}
        </div>

        <Reveal key={project.id} delay={0.05}>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            <CompareSlider
              before={project.before}
              after={project.after}
              beforeAlt={`${project.title} before`}
              afterAlt={`${project.title} after`}
            />
            <div>
              <h3 className="font-display text-2xl font-bold">{project.title}</h3>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="size-4 text-primary" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-4 text-primary" />
                  Completed in {project.timeline}
                </span>
              </div>

              <div className="mt-5">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Package className="size-4 text-primary" />
                  Materials used
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <figure className="mt-6 rounded-2xl border border-border bg-background p-5 shadow-sm">
                <Quote className="size-5 text-primary" />
                <blockquote className="mt-2 text-pretty text-sm leading-relaxed text-foreground">
                  {project.review}
                </blockquote>
              </figure>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
