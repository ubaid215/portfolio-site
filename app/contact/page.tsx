import { MONTHLY_PLANS, PROJECT_OFFERS } from "@/lib/offers"
import ContactForm from "./ContactForm"

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { offer } = await searchParams
  const selected = [...PROJECT_OFFERS, ...MONTHLY_PLANS].find(item => item.id === offer)
  return <ContactForm key={selected?.id ?? "general"} offer={selected} />
}
