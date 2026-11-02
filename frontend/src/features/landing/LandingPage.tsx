import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useCatalog } from '@/features/catalog/api'
import { ErrorState, LoadingState } from '@/shared/ui'

import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Pricing } from './components/Pricing'
import { Services } from './components/Services'
import { Steps } from './components/Steps'

export default function LandingPage() {
  const { t, i18n } = useTranslation()
  const catalog = useCatalog()
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null)
  const products = catalog.data?.products ?? []

  useEffect(() => {
    document.title = `SS Stream — ${t('hero.badge')}`
  }, [t, i18n.language])

  const handleSelectPlan = (planId: number) => {
    setSelectedPlanId(planId)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        {catalog.isPending && <LoadingState />}
        {catalog.isError && (
          <ErrorState message={t('common.loadError')} retryLabel={t('common.retry')} onRetry={() => catalog.refetch()} />
        )}
        {catalog.data && (
          <>
            <Pricing products={products} onSelectPlan={handleSelectPlan} />
            <Services offerings={catalog.data.offerings} />
          </>
        )}
        <Steps />
        <Contact products={products} selectedPlanId={selectedPlanId} />
      </main>
      <Footer />
    </>
  )
}
