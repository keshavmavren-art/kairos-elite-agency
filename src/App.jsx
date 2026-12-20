import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { CapabilityMarquee } from './components/CapabilityMarquee'
import { VerifiedEcosystem } from './components/VerifiedEcosystem'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { MavrenSpotlight } from './components/MavrenSpotlight'
import { DeploymentsSection } from './components/DeploymentsSection'
import { InvoiceServicesSection } from './components/InvoiceServicesSection'
import { ProcessSection } from './components/ProcessSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { AuditModal } from './components/AuditModal'

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false)
  const [auditBottleneck, setAuditBottleneck] = useState('')

  const handleOpenAudit = (bottleneck = '') => {
    setAuditBottleneck(bottleneck)
    setAuditModalOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080C0A] text-[#F2F0EB] overflow-x-clip">
        <Navbar onOpenAudit={handleOpenAudit} />

        <main>
          <Hero />
          <CapabilityMarquee />
          <VerifiedEcosystem />
          <CapabilitiesSection onOpenAudit={handleOpenAudit} />
          <MavrenSpotlight onOpenAudit={handleOpenAudit} />
          <DeploymentsSection onOpenAudit={handleOpenAudit} />
          <InvoiceServicesSection onOpenAudit={handleOpenAudit} />
          <ProcessSection onOpenAudit={handleOpenAudit} />
          <ContactSection />
        </main>

        <Footer />

        <AuditModal
          isOpen={auditModalOpen}
          initialBottleneck={auditBottleneck}
          onClose={() => setAuditModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
