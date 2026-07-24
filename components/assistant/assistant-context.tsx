'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

type AssistantContextValue = {
  open: boolean
  pendingPrompt: string | null
  openAssistant: (prompt?: string) => void
  closeAssistant: () => void
  consumePrompt: () => string | null
}

const AssistantContext = createContext<AssistantContextValue | null>(null)

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null)

  const openAssistant = (prompt?: string) => {
    if (prompt) setPendingPrompt(prompt)
    setOpen(true)
  }
  const closeAssistant = () => setOpen(false)
  const consumePrompt = () => {
    const p = pendingPrompt
    setPendingPrompt(null)
    return p
  }

  return (
    <AssistantContext.Provider
      value={{ open, pendingPrompt, openAssistant, closeAssistant, consumePrompt }}
    >
      {children}
    </AssistantContext.Provider>
  )
}

export function useAssistant() {
  const ctx = useContext(AssistantContext)
  if (!ctx) throw new Error('useAssistant must be used within AssistantProvider')
  return ctx
}
