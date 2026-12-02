import type { ReactNode } from "react"
import {
  Container,
  Section,
  SectionHeading,
  LandingHero,
  HeroPilotOffer,
  ProblemCards,
  DemoVideo,
  CoreFeatures,
  HowItWorks,
  PilotBox,
  CorePricing,
  MonthlyPromise,
  FAQ,
  FinalCTA,
  WhoBehind,
} from "./LandingKit"

export type TradeConfig = {
  label?: string
  pilotSpots?: string // hero offer label, e.g. "2 plumbing pilots in northern RI"
  heroTitle: string
  heroHighlight: string
  heroSub: string
  trade: string // "heating", "plumbing"
  textBackQuestion: string // "your system", "your plumbing"
  problems: { title: string; desc: string }[]
  paysForItself: ReactNode
  finalTitle: string
  finalEyebrow: string
}

export function TradePage({ c }: { c: TradeConfig }) {
  const textBack = `Sorry we missed you, what's going on with ${c.textBackQuestion}?`

  const features = [
    {
      title: "Missed-call text-back",
      desc: `Every caller you can't pick up gets a text from your business within seconds: "${textBack}" They wait for you instead of calling the next shop.`,
    },
    {
      title: "Fresh reviews, on autopilot",
      desc: "Every finished job gets a review request by text, and we reply to every review within 48 hours.",
    },
    {
      title: "Google profile tune-up",
      desc: "Hours, services, service area, photos and weekly posts, so you look like the obvious pick on the map.",
    },
    {
      title: "Past-customer review push",
      desc: "For founding clients: in week 1 we text your past customers once and ask for a review.",
    },
    {
      title: "One-page report every month",
      desc: "Calls caught, jobs booked from them, reviews gained. If it isn't working, you'll see it.",
    },
  ]

  const steps = [
    { title: "15-minute kickoff", desc: "A quick call so we know your hours, services and service area." },
    { title: "Texting number + forwarding", desc: "We set up a local business-texting number. Unanswered calls forward to it." },
    { title: "Test calls", desc: "We call your line and miss on purpose, so you see the text go out." },
    { title: "Your setup on video", desc: "You get a 2-minute video walking through your own setup." },
  ]

  const faqs = [
    { q: "Do I have to change my number?", a: "No. You keep your number. Only the calls you can't answer forward to the texting number we set up." },
    {
      q: "What does the text say?",
      a: (
        <>
          Something like: <span className="font-medium text-foreground">"{textBack}"</span> It comes from your
          business name, and we adjust the wording with you at kickoff.
        </>
      ),
    },
    {
      q: "What if a customer replies at night?",
      a: "You get notified, and they're told you'll call first thing.",
    },
    { q: "Is this a contract?", a: "No. Month-to-month, no cancellation fee. 30 days' notice to stop billing." },
    {
      q: "Do you buy or fake reviews?",
      a: "Never. We only ask real customers after a finished job, and we never text anyone who opts out.",
    },
    {
      q: "What does it cost after the pilot?",
      a: "$397/mo, month-to-month, for the first 5 shops. If you'd rather not continue at day 30, we switch it off within 24 hours and you owe nothing.",
    },
  ]

  return (
    <div className="flex flex-col w-full">
      <LandingHero
        label={c.label}
        title={c.heroTitle}
        highlight={c.heroHighlight}
        sub={c.heroSub}
        offer={<HeroPilotOffer spots={c.pilotSpots} />}
      />

      <Section className="border-b border-border bg-muted/30">
        <Container>
          <SectionHeading eyebrow="The problem" title={`Where ${c.trade} jobs slip away`} />
          <ProblemCards items={c.problems} />
        </Container>
      </Section>

      <Section className="border-b border-border">
        <Container>
          <SectionHeading
            eyebrow="See it work"
            title="A missed call, caught in seconds"
            sub="Here's what your customer sees when you can't get to the phone."
          />
          <DemoVideo title="Missed-call text-back demo" />
        </Container>
      </Section>

      <Section className="border-b border-border">
        <Container>{c.paysForItself}</Container>
      </Section>

      <Section className="border-b border-border bg-muted/30">
        <Container>
          <SectionHeading eyebrow="What you get" title="The Never-Miss-a-Job System" />
          <CoreFeatures items={features} />
        </Container>
      </Section>

      <Section className="border-b border-border bg-muted/30">
        <Container>
          <SectionHeading eyebrow="How it works" title="Set up in 48 hours" />
          <HowItWorks steps={steps} />
        </Container>
      </Section>

      <Section className="border-b border-border">
        <Container>
          <SectionHeading eyebrow="The offer" title="Try it free. Then decide." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PilotBox spots={c.pilotSpots ? `${c.pilotSpots}` : undefined} />
            <CorePricing />
          </div>
        </Container>
      </Section>

      <Section className="border-b border-border bg-muted/30">
        <Container>
          <MonthlyPromise />
        </Container>
      </Section>

      <WhoBehind />

      <Section>
        <Container>
          <SectionHeading eyebrow="FAQ" title="Straight answers" />
          <FAQ items={faqs} />
        </Container>
      </Section>

      <FinalCTA
        eyebrow={c.finalEyebrow}
        title={c.finalTitle}
        note={
          c.pilotSpots
            ? `A free 15-minute call with James · Free 30-day pilot: ${c.pilotSpots}`
            : undefined
        }
      />
    </div>
  )
}
