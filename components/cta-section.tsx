'use client'

import { Sparkles, Phone, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAssistant } from '@/components/assistant/assistant-context'
import { Reveal } from '@/components/reveal'

export function CtaSection() {
  const { openAssistant } = useAssistant()

  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl shadow-primary/20 md:px-12 md:py-20">
            <div className="grid-pattern absolute inset-0 opacity-10" />
            <div className="absolute -right-16 -top-16 size-64 rounded-full bg-primary-foreground/10 blur-2xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
                Get your free AI estimate in under 2 minutes
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/85">
                No calls, no waiting. Describe the problem or upload a photo and
                our AI gives you an instant price range and books your crew.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  className="h-12 gap-2 bg-background px-6 text-[0.95rem] text-foreground hover:bg-background/90"
                  onClick={() => openAssistant('I want a free AI estimate for my home.')}
                >
                  <Sparkles className="size-4" />
                  Start AI Estimate
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  nativeButton={false}
                  className="h-12 gap-2 border-primary-foreground/30 bg-transparent px-6 text-[0.95rem] text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  render={<a href="tel:+15125550199" />}
                >
                  <Phone className="size-4" />
                  {'(512) 555-0199'}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
