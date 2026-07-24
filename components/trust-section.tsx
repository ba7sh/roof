'use client'

import Image from 'next/image'
import { ShieldCheck, Award, FileCheck2, Umbrella, CalendarClock } from 'lucide-react'
import { trustStats, badges } from '@/lib/site-data'
import { Reveal } from '@/components/reveal'

const badgeIcons = [ShieldCheck, Award, FileCheck2, Umbrella, CalendarClock]

export function TrustSection() {
  return (
    <section className="border-y border-border bg-card/50 px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {trustStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {badges.map((b, i) => {
              const Icon = badgeIcons[i % badgeIcons.length]
              return (
                <span
                  key={b}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm"
                >
                  <Icon className="size-4 text-primary" />
                  {b}
                </span>
              )
            })}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center gap-5 rounded-3xl border border-border bg-background p-6 shadow-sm md:flex-row md:p-8">
            <Image
              src="/images/technician.png"
              alt="KickTech certified technician"
              width={120}
              height={120}
              className="size-24 rounded-2xl object-cover md:size-28"
            />
            <div className="text-center md:text-left">
              <p className="text-pretty text-lg font-semibold leading-relaxed text-foreground">
                {'"Background-checked, certified pros — dispatched by AI to arrive faster and fix it right the first time."'}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Every technician is licensed, insured, and rated 4.8+ by real customers.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
