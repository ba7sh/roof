import { AssistantProvider } from '@/components/assistant/assistant-context'
import { AiAssistant } from '@/components/assistant/ai-assistant'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { TrustSection } from '@/components/trust-section'
import { ServicesSection } from '@/components/services-section'
import { GallerySection } from '@/components/gallery-section'
import { ServiceAreaSection } from '@/components/service-area-section'
import { ReviewsSection } from '@/components/reviews-section'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <AssistantProvider>
      <SiteNav />
      <main>
        <Hero />
        <TrustSection />
        <ServicesSection />
        <GallerySection />
        <ServiceAreaSection />
        <ReviewsSection />
        <CtaSection />
      </main>
      <SiteFooter />
      <AiAssistant />
    </AssistantProvider>
  )
}
