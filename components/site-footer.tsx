import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react'

const columns = [
  {
    title: 'Services',
    links: ['Roof Repair', 'Roof Replacement', 'Storm Damage', 'HVAC', 'Plumbing', 'Electrical'],
  },
  {
    title: 'Platform',
    links: ['AI Assistant', 'AI Vision Analyzer', 'Instant Estimates', 'Owner Dashboard', 'Customer Portal'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Reviews', 'Service Areas', 'Contact'],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldCheck className="size-5" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                KickTech<span className="text-primary">AI</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The AI-powered revenue OS that helps home service companies win more
              jobs and delight every customer.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="tel:+15125550199" className="inline-flex items-center gap-2 hover:text-foreground">
                <Phone className="size-4 text-primary" /> (512) 555-0199
              </a>
              <a href="mailto:hello@kicktech.ai" className="inline-flex items-center gap-2 hover:text-foreground">
                <Mail className="size-4 text-primary" /> hello@kicktech.ai
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-primary" /> Austin, TX &amp; Central Texas
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-foreground">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} KickTech AI. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Licenses</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
