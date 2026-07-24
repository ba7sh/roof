'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import {
  Sparkles,
  X,
  Send,
  Paperclip,
  Siren,
  ScanLine,
  ShieldCheck,
  CalendarCheck,
  BellRing,
  Bot,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAssistant } from '@/components/assistant/assistant-context'
import {
  detectTopic,
  detectEmergency,
  getTopic,
  currency,
  topics,
  type Topic,
  type TopicConfig,
} from '@/lib/assistant-logic'
import { cn } from '@/lib/utils'

type Stage = 'topic' | 'location' | 'photo' | 'contact' | 'slots' | 'done'

type Message = {
  id: number
  role: 'bot' | 'user'
  kind: 'text' | 'image' | 'vision' | 'estimate' | 'slots' | 'booked'
  text?: string
  imageUrl?: string
  topic?: TopicConfig
  emergency?: boolean
  slot?: string
  score?: number
}

type Lead = {
  topic?: Topic
  emergency: boolean
  location?: string
  photo: boolean
  contact: boolean
  slot?: string
}

const slots = ['Today · 4:00 PM', 'Tomorrow · 9:00 AM', 'Tomorrow · 1:30 PM', 'Fri · 11:00 AM']
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function scoreLead(lead: Lead): number {
  let s = 25
  if (lead.topic) s += 20
  if (lead.emergency) s += 25
  if (lead.location) s += 10
  if (lead.photo) s += 10
  if (lead.contact) s += 10
  return Math.min(100, s)
}

export function AiAssistant() {
  const { open, openAssistant, closeAssistant, consumePrompt } = useAssistant()
  const [messages, setMessages] = useState<Message[]>([])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [stage, setStage] = useState<Stage>('topic')
  const [lead, setLead] = useState<Lead>({ emergency: false, photo: false, contact: false })
  const [started, setStarted] = useState(false)

  const idRef = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const leadRef = useRef(lead)
  leadRef.current = lead

  const nextId = () => ++idRef.current
  const addUser = (m: Omit<Message, 'id' | 'role'>) =>
    setMessages((prev) => [...prev, { id: nextId(), role: 'user', ...m }])

  const botText = async (text: string, delay = 650) => {
    setTyping(true)
    await sleep(delay)
    setTyping(false)
    setMessages((prev) => [...prev, { id: nextId(), role: 'bot', kind: 'text', text }])
  }
  const botCard = async (m: Omit<Message, 'id' | 'role'>, delay = 900) => {
    setTyping(true)
    await sleep(delay)
    setTyping(false)
    setMessages((prev) => [...prev, { id: nextId(), role: 'bot', ...m }])
  }

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  // Greeting + consume any pending prompt when opened
  useEffect(() => {
    if (!open) return
    if (!started) {
      setStarted(true)
      ;(async () => {
        await botText("Hi! I'm KAI, your KickTech assistant. Tell me what's going on and I'll get you an instant estimate and book a certified crew.", 400)
        const pending = consumePrompt()
        if (pending && !/free ai estimate/i.test(pending)) {
          await sleep(300)
          handleUserText(pending)
        }
      })()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  async function handleUserText(raw: string) {
    const text = raw.trim()
    if (!text) return
    addUser({ kind: 'text', text })
    setInput('')

    if (stage === 'topic') {
      const topicId = detectTopic(text)
      const emergency = detectEmergency(text)
      if (topicId) {
        const tc = getTopic(topicId)
        setLead((l) => ({ ...l, topic: topicId, emergency: l.emergency || emergency }))
        if (emergency) {
          await botText('That sounds urgent — I\'ve flagged this as an emergency and alerted our on-call dispatch team.')
        }
        await botText(`Got it — a ${tc.label.toLowerCase()} issue. So I can route the closest crew, what city or ZIP are you in?`)
        setStage('location')
      } else {
        await botText("I can help with roofing, HVAC, plumbing, electrical, or remodeling. Which one is closest to your issue?")
      }
      return
    }

    if (stage === 'location') {
      setLead((l) => ({ ...l, location: text, emergency: l.emergency || detectEmergency(text) }))
      await botText(`Perfect — we service ${text}. A quick photo helps our AI Vision pinpoint the damage and sharpen your estimate. Want to upload one?`)
      setStage('photo')
      return
    }

    if (stage === 'photo') {
      // treated as "skip"
      await proceedAfterPhoto(false)
      return
    }

    if (stage === 'contact') {
      setLead((l) => ({ ...l, contact: true }))
      await generateEstimate()
      return
    }
  }

  async function handlePhotoSelected(file: File) {
    const url = URL.createObjectURL(file)
    addUser({ kind: 'image', imageUrl: url })
    setLead((l) => ({ ...l, photo: true }))
    setTyping(true)
    await sleep(1400)
    setTyping(false)
    const tc = getTopic(leadRef.current.topic ?? 'other')
    await botCard({ kind: 'vision', topic: tc, imageUrl: url }, 200)
    await proceedAfterPhoto(true)
  }

  async function proceedAfterPhoto(hadPhoto: boolean) {
    if (!hadPhoto) {
      await botText('No problem, we can do that on-site.')
    }
    await botText('Last thing — what name and best phone number should we use to confirm your appointment?')
    setStage('contact')
  }

  async function generateEstimate() {
    const tc = getTopic(leadRef.current.topic ?? 'other')
    await botText('Thanks! Crunching the numbers with our pricing AI…', 500)
    await botCard(
      { kind: 'estimate', topic: tc, emergency: leadRef.current.emergency, score: scoreLead(leadRef.current) },
      1100,
    )
    await botText('Here are the next available appointment windows — pick one and I\'ll lock it in:')
    await botCard({ kind: 'slots' }, 300)
    setStage('slots')
  }

  async function handleSlot(slot: string) {
    addUser({ kind: 'text', text: `Book ${slot}` })
    setLead((l) => ({ ...l, slot }))
    await botCard(
      { kind: 'booked', slot, score: scoreLead({ ...leadRef.current, slot }) },
      900,
    )
    setStage('done')
  }

  function quickTopic(tc: TopicConfig) {
    handleUserText(tc.label)
  }

  const showTopicChips = stage === 'topic' && messages.some((m) => m.role === 'user') === false
  const showPhotoActions = stage === 'photo'

  return (
    <>
      {/* Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => openAssistant()}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-primary py-3 pl-4 pr-5 text-primary-foreground shadow-xl shadow-primary/30 md:bottom-6 md:right-6"
          >
            <span className="relative flex size-6 items-center justify-center">
              <span className="absolute inline-flex size-6 animate-ping rounded-full bg-primary-foreground/40" />
              <Sparkles className="size-5" />
            </span>
            <span className="text-sm font-semibold">Ask KAI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeAssistant}
              className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm md:bg-transparent md:backdrop-blur-0"
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              className="fixed inset-x-0 bottom-0 z-50 flex h-[88vh] flex-col overflow-hidden rounded-t-3xl border border-border bg-background shadow-2xl md:inset-x-auto md:bottom-6 md:right-6 md:h-[640px] md:max-h-[86vh] md:w-[420px] md:rounded-3xl"
              role="dialog"
              aria-label="KickTech AI assistant"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="relative flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bot className="size-5" />
                    <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card bg-chart-3" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">KAI Assistant</p>
                    <p className="text-xs text-muted-foreground">AI · replies instantly</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeAssistant}
                  aria-label="Close assistant"
                  className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-muted/30 px-4 py-4">
                {messages.map((m) => (
                  <MessageBubble key={m.id} message={m} onSlot={handleSlot} />
                ))}
                {typing && <TypingBubble />}

                {showTopicChips && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {topics
                      .filter((t) => t.id !== 'other')
                      .map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => quickTopic(t)}
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {t.label}
                        </button>
                      ))}
                    <button
                      type="button"
                      onClick={() => handleUserText('This is an emergency, I need help now.')}
                      className="inline-flex items-center gap-1 rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive"
                    >
                      <Siren className="size-3.5" /> Emergency
                    </button>
                  </div>
                )}
              </div>

              {/* Composer */}
              <div className="border-t border-border bg-card px-3 py-3">
                {showPhotoActions && (
                  <div className="mb-2 flex gap-2">
                    <Button
                      size="sm"
                      className="h-9 flex-1 gap-1.5"
                      onClick={() => fileRef.current?.click()}
                    >
                      <Paperclip className="size-4" /> Upload photo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 flex-1"
                      onClick={() => handleUserText('Skip the photo for now')}
                    >
                      Skip
                    </Button>
                  </div>
                )}
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleUserText(input)
                  }}
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    aria-label="Attach photo"
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <Paperclip className="size-5" />
                  </button>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Enter' &&
                        !e.shiftKey &&
                        !e.nativeEvent.isComposing &&
                        e.keyCode !== 229
                      ) {
                        e.preventDefault()
                        handleUserText(input)
                      }
                    }}
                    placeholder={
                      stage === 'contact'
                        ? 'e.g. Jordan Lee · (512) 555-0147'
                        : stage === 'location'
                          ? 'Enter your city or ZIP'
                          : 'Describe your issue…'
                    }
                    className="h-10 flex-1 rounded-xl border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 focus:ring-3 focus:ring-primary/15"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="size-10 shrink-0 rounded-xl"
                    aria-label="Send message"
                    disabled={!input.trim()}
                  >
                    <Send className="size-4" />
                  </Button>
                </form>
                <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] text-muted-foreground">
                  <ShieldCheck className="size-3" /> Secure &amp; private · No spam, ever
                </p>
              </div>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) handlePhotoSelected(f)
                  e.target.value = ''
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function TypingBubble() {
  return (
    <div className="flex items-end gap-2">
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Bot className="size-4" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-background px-4 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-2 rounded-full bg-muted-foreground/60"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  )
}

function MessageBubble({
  message,
  onSlot,
}: {
  message: Message
  onSlot: (slot: string) => void
}) {
  const isUser = message.role === 'user'

  if (message.kind === 'vision' && message.topic) {
    return <VisionCard topic={message.topic} imageUrl={message.imageUrl} />
  }
  if (message.kind === 'estimate' && message.topic) {
    return <EstimateCard topic={message.topic} emergency={message.emergency} score={message.score ?? 0} />
  }
  if (message.kind === 'slots') {
    return <SlotsCard onSlot={onSlot} />
  }
  if (message.kind === 'booked') {
    return <BookedCard slot={message.slot ?? ''} score={message.score ?? 0} />
  }
  if (message.kind === 'image') {
    return (
      <div className="flex justify-end">
        <div className="overflow-hidden rounded-2xl rounded-br-md border border-border">
          {/* user-uploaded blob preview */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={message.imageUrl} alt="Uploaded" className="h-40 w-40 object-cover" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn('flex items-end gap-2', isUser && 'flex-row-reverse')}>
      {!isUser && (
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Bot className="size-4" />
        </span>
      )}
      <div
        className={cn(
          'max-w-[80%] text-pretty rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm',
          isUser
            ? 'rounded-br-md bg-primary text-primary-foreground'
            : 'rounded-bl-md bg-background text-foreground',
        )}
      >
        {message.text}
      </div>
    </div>
  )
}

function VisionCard({ topic, imageUrl }: { topic: TopicConfig; imageUrl?: string }) {
  const sevColor =
    topic.vision.severity === 'High'
      ? 'text-destructive bg-destructive/10'
      : topic.vision.severity === 'Moderate'
        ? 'text-chart-4 bg-chart-4/10'
        : 'text-chart-3 bg-chart-3/10'
  return (
    <div className="flex items-end gap-2">
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <ScanLine className="size-4" />
      </span>
      <div className="w-[85%] overflow-hidden rounded-2xl rounded-bl-md border border-border bg-background shadow-sm">
        {imageUrl && (
          <div className="relative h-28 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="AI analysis" className="h-full w-full object-cover" />
            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-[11px] font-medium backdrop-blur">
              <ScanLine className="size-3 text-primary" /> AI Vision
            </span>
          </div>
        )}
        <div className="space-y-2.5 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Damage analysis
          </p>
          <div>
            <p className="text-[11px] text-muted-foreground">Problem</p>
            <p className="text-sm font-medium">{topic.vision.problem}</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-muted-foreground">Severity</p>
              <span className={cn('mt-0.5 inline-block rounded-full px-2 py-0.5 text-xs font-semibold', sevColor)}>
                {topic.vision.severity}
              </span>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-muted-foreground">Recommended service</p>
              <p className="text-sm font-medium">{topic.recommendedService}</p>
            </div>
          </div>
          <div className="rounded-lg bg-muted p-2.5">
            <p className="text-[11px] font-medium text-muted-foreground">Urgency</p>
            <p className="text-sm font-medium">{topic.vision.urgency}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function EstimateCard({
  topic,
  emergency,
  score,
}: {
  topic: TopicConfig
  emergency?: boolean
  score: number
}) {
  const hot = score >= 75
  return (
    <div className="flex items-end gap-2">
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Sparkles className="size-4" />
      </span>
      <div className="w-[85%] overflow-hidden rounded-2xl rounded-bl-md border border-border bg-background shadow-sm">
        <div className="bg-primary px-4 py-3 text-primary-foreground">
          <p className="text-xs font-medium opacity-90">Instant AI Estimate</p>
          <p className="font-display text-2xl font-extrabold">
            {currency(topic.estimate.low)} – {currency(topic.estimate.high)}
          </p>
        </div>
        <div className="space-y-2.5 p-3.5 text-sm">
          <Row label="Recommended service" value={topic.recommendedService} />
          <Row label="Estimated timeline" value={topic.estimate.timeline} />
          <Row
            label="Priority"
            value={emergency ? 'Emergency · same-day' : 'Standard scheduling'}
          />
          <div className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-2">
            <span className="text-[11px] font-medium text-muted-foreground">Lead score</span>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold',
                hot ? 'bg-chart-5/10 text-chart-5' : 'bg-chart-3/10 text-chart-3',
              )}
            >
              {score}/100 · {hot ? 'Hot lead' : 'Warm'}
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Final pricing confirmed on-site. No obligation.
          </p>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  )
}

function SlotsCard({ onSlot }: { onSlot: (slot: string) => void }) {
  return (
    <div className="flex items-end gap-2">
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <CalendarCheck className="size-4" />
      </span>
      <div className="grid w-[85%] grid-cols-2 gap-2">
        {slots.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSlot(s)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

function BookedCard({ slot, score }: { slot: string; score: number }) {
  return (
    <div className="flex items-end gap-2">
      <span className="flex size-7 items-center justify-center rounded-full bg-chart-3 text-background">
        <CalendarCheck className="size-4" />
      </span>
      <div className="w-[85%] rounded-2xl rounded-bl-md border border-chart-3/30 bg-chart-3/5 p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <CalendarCheck className="size-5 text-chart-3" />
          <p className="font-display text-base font-bold">Appointment confirmed</p>
        </div>
        <p className="mt-1 text-sm text-foreground">{slot}</p>
        <div className="mt-3 space-y-2 border-t border-chart-3/20 pt-3 text-xs">
          <p className="flex items-center gap-2 text-muted-foreground">
            <BellRing className="size-3.5 text-primary" /> Business owner notified · lead saved to CRM
          </p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <Send className="size-3.5 text-primary" /> Confirmation SMS &amp; email on the way
          </p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" /> Lead score {score}/100 — routed to top crew
          </p>
        </div>
      </div>
    </div>
  )
}
