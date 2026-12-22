import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { MONTHLY_PLANS, PROJECT_OFFERS } from "@/lib/offers"
import s from "./page.module.css"

export function Offers() {
  return (
    <section id="pricing" className={s.container + " " + s.pricing} aria-labelledby="pricing-heading">
      <h2 id="pricing-heading" className={s.sectionHeading}>What’s slowing you down?</h2>
      <p className={s.offerIntro}>Choose the closest fit. Prices are estimates in USD. You’ll get a fixed written quote and timeline before work begins.</p>
      <div className={s.packages}>
        {PROJECT_OFFERS.map(offer => (
          <article key={offer.id} className={s.package + " " + (offer.id === "acquisition" ? s.cardTint : s.cardPaper)}>
            <p className={s.goal}>{offer.goal}</p>
            <h3>{offer.name}</h3>
            <p>{offer.fit}</p>
            <div className={s.estimate}><strong>{offer.price}</strong> {offer.time}</div>
            <ul>
              {offer.includes.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}
            </ul>
            <Link href={"/contact?offer=" + offer.id} className={s.primaryAction} data-track="service_cta_click" data-track-label={offer.id}>
              {offer.action}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className={s.example} href={"/work/" + offer.example.slug}>
              {offer.example.label}
            </Link>
          </article>
        ))}
      </div>
      <p className={s.offerIntro}>Already have a website? <Link href="#services">Explore individual services</Link> or <Link href="/audit">request a free audit</Link> before deciding what to change. Explore websites for <Link href="/roofing-website-design">roofers</Link>, <Link href="/hvac-website-design">HVAC contractors</Link> and <Link href="/restaurant-website-design">restaurants</Link>, or compare <Link href="/restaurants">restaurant POS packages from $1,490</Link>.</p>
      <div className={s.plans} id="plans">
        <h2 className={s.sectionHeading}>After launch</h2>
        <p className={s.offerIntro}>Take the handover and manage things yourself, or choose monthly support. We agree on the workload, response times and any third-party costs in writing.</p>
        {MONTHLY_PLANS.map(plan => (
          <Link key={plan.id} className={s.plan} href={"/contact?offer=" + plan.id} data-track="service_cta_click" data-track-label={plan.id}>
            <strong>{plan.name}</strong><span>{plan.detail}</span><b>{plan.price}</b>
            <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}
