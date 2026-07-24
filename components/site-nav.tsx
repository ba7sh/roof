'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Phone, Sparkles, Menu, X, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAssistant } from '@/components/assistant/assistant-context'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Service Area', href: '#area' },
  { label: 'Reviews', href: '#reviews' },
]

export function SiteNav() {
  const { openAssistant } = useAssistant()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3"
    >
      <div
        className={cn(
          'flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl border border-transparent px-3 py-2 transition-all duration-300',
          scrolled
            ? 'border-border bg-background/80 shadow-lg shadow-foreground/5 backdrop-blur-xl'
            : 'bg-transparent',
        )}
      >
        <a href="#top" className="flex items-center gap-2 pl-1">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <ShieldCheck className="size-5" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            KickTech<span className="text-primary">AI</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            nativeButton={false}
            className="h-10 gap-2 px-3 text-foreground"
            render={<a href="tel:+15125550199" />}
          >
            <Phone className="size-4" />
            {'(512) 555-0199'}
          </Button>
          <Button
            className="h-10 gap-2 px-4 shadow-sm shadow-primary/30"
            onClick={() => openAssistant('I want a free AI estimate for my home.')}
          >
            <Sparkles className="size-4" />
            Free AI Estimate
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex size-10 items-center justify-center rounded-lg text-foreground md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-4 top-[68px] rounded-2xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              nativeButton={false}
              className="h-11 gap-2"
              render={<a href="tel:+15125550199" />}
            >
              <Phone className="size-4" />
              Call
            </Button>
            <Button
              className="h-11 gap-2"
              onClick={() => {
                setMenuOpen(false)
                openAssistant('I want a free AI estimate for my home.')
              }}
            >
              <Sparkles className="size-4" />
              Estimate
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
