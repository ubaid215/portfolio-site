import type { Metadata } from "next"
import {
  Panel,
  StackHero,
  StackServices,
  StackWork,
  StackClients,
  approvedFeedback,
  StackJourney,
} from "@/components/home/stack/StackSections"
import { StackMotion } from "@/components/home/stack/StackMotion"
import { About } from "@/components/home/About"
import { JsonLd } from "@/components/seo/JsonLd"
import { createMetadata, homePageSchema, PAGE_SEO } from "@/lib/seo"

export const metadata: Metadata = createMetadata(PAGE_SEO.home)

export default function HomePage() {
  return (
    <StackMotion>
      <JsonLd data={homePageSchema} />
      {/* A deck of panels that slide over each other, alternating porcelain and
          ink. The story: the promise, what I do, the work, how it works (its
          line runs on into who builds it, joined flush). */}
      <StackHero />
      <Panel tone="ink" label="What I do"><StackServices /></Panel>
      <Panel tone="paper" label="Recent work"><StackWork /></Panel>
      {approvedFeedback.length > 0 && (
        <Panel tone="paper" label="Client feedback" flow><StackClients /></Panel>
      )}
      <Panel tone="ink" label="How it works" flow><StackJourney /></Panel>
      <Panel tone="paper" label="Who builds it" flow><About /></Panel>
    </StackMotion>
  )
}
