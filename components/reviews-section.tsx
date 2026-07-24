'use client'

import { Star } from 'lucide-react'
import { reviews } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-y border-border bg-card/50 px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Reviews
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Loved by homeowners
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-chart-4 text-chart-4" />
              ))}
            </span>
            4.9 average from 2,400+ verified Google reviews
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} className="size-4 fill-chart-4 text-chart-4" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-foreground">
                  {`"${r.text}"`}
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.location} · {r.service}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
