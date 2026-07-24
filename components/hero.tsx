'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import {
  Sparkles,
  Siren,
  Star,
  ShieldCheck,
  Clock,
  ScanLine,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAssistant } from '@/components/assistant/assistant-context'

export function Hero() {
  const { openAssistant } = useAssistant()

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="grid-pattern absolute inset-0 -z-10 mask-fade-b opacity-70" />
      <div className="absolute -top-24 left-1/2 -z-10 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
          >
            <span className="flex size-2 rounded-full bg-primary">
              <span className="size-2 animate-ping rounded-full bg-primary" />
            </span>
            AI-powered revenue OS for home service pros
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">AI Powered Home Services.</span>{' '}
            Faster Repairs. Better Customer Experience.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Snap a photo, get an instant AI estimate, and book a certified crew
            in minutes. KickTech turns visitors into booked jobs — automatically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              className="h-12 gap-2 px-6 text-[0.95rem] shadow-lg shadow-primary/25"
              onClick={() => openAssistant('I want a free AI estimate for my home.')}
            >
              <Sparkles className="size-4" />
              Get Free AI Estimate
              <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              className="h-12 gap-2 border-destructive/30 px-6 text-[0.95rem] text-destructive hover:bg-destructive/10"
              render={<a href="tel:+15125550199" />}
            >
              <Siren className="size-4" />
              Emergency Service
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-chart-4 text-chart-4" />
              <strong className="font-semibold text-foreground">4.9/5</strong> · 2,400 reviews
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" />
              Licensed &amp; insured
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-primary" />
              Same-day availability
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-foreground/10">
            <Image
              src="/images/hero-home.png"
              alt="Modern suburban home with a freshly installed roof"
              width={720}
              height={560}
              priority
              className="h-full w-full object-cover"
            />
            {/* AI scan overlay */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/40 to-transparent"
              animate={{ y: ['0%', '340%', '0%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/85 px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur">
              <ScanLine className="size-4 text-primary" />
              AI Vision analyzing roof…
            </div>
          </div>

          {/* Floating estimate card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -bottom-6 -left-4 w-60 rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur sm:-left-6"
          >
            <p className="text-xs font-medium text-muted-foreground">Instant AI Estimate</p>
            <p className="mt-1 font-display text-2xl font-bold">$4,200–$5,600</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-chart-3">
              <span className="flex size-2 rounded-full bg-chart-3" />
              High confidence · 3 shingle sections
            </div>
          </motion.div>

          {/* Floating rating card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="absolute -right-3 top-8 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-chart-4 text-chart-4" />
              ))}
            </div>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              Booked in <strong className="text-foreground">under 2 min</strong>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
