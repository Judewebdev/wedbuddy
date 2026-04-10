import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Calculator from '@/components/Calculator'
import SavingsPlanner from '@/components/SavingsPlanner'
import CompareTable from '@/components/CompareTable'
import GiftRegistry from '@/components/GiftRegistry'
import Founders from '@/components/Founders'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero — full viewport */}
        <Hero />

        {/* Divider */}
        <div className="divider" />

        {/* Features grid */}
        <Features />

        <div className="divider" />

        {/* Interactive budget calculator */}
        <Calculator />

        <div className="divider" />

        {/* Savings goal planner */}
        <SavingsPlanner />

        <div className="divider" />

        {/* All-plans comparison table */}
        <CompareTable />

        <div className="divider" />

        {/* Gift registry with product links */}
        <GiftRegistry />

        <div className="divider" />

        {/* Founders + disclaimer */}
        <Founders />
      </main>

      <Footer />
    </>
  )
}
