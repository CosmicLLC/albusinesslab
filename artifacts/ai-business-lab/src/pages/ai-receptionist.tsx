import { motion } from "framer-motion"
import { Check } from "lucide-react"
import {
  Container,
  Section,
  SectionHeading,
  LandingHero,
  HowItWorks,
  FAQ,
  FinalCTA,
  OwnerSignoff,
  fadeUp,
} from "@/components/landing/LandingKit"

function PlusOffer() {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-2">The Plus plan · $597/mo</p>
      <p className="text-white text-xl md:text-2xl font-bold leading-snug mb-4">
        Everything in Core, plus a receptionist that picks up every call.
      </p>
      <ul className="space-y-2">
        {[
          "Answers in your shop's name, day or night",
          "Asks what's wrong and gets the address",
          "Books the job or takes a message",
          "Texts you a summary of every call",
        ].map((t) => (
          <li key={t} className="flex items-start gap-3 text-white/85 text-[15px]">
            <Check className="w-4 h-4 text-[#3B82F6] flex-shrink-0 mt-1" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function AiReceptionist() {
  const steps = [
    { title: "It answers", desc: "In your shop's name, so callers hear your business, not a call center." },
    { title: "It asks what's wrong", desc: "What's going on, how urgent it is, and the address." },
    { title: "It books or takes a message", desc: "Into an open slot on your schedule, or a message for you to call back." },
    { title: "You get a text", desc: "A short summary of every call, so nothing slips." },
  ]

  const faqs = [
    {
      q: "What is an AI receptionist, in plain words?",
      a: "It's a phone assistant run by software. It talks with callers in normal sentences, follows the script we set up with you, and hands anything unusual back to you.",
    },
    {
      q: "Do I need this to start?",
      a: "No. Most shops start with Core: missed-call text-back, review requests and the Google profile tune-up. Plus is offered after month 1, once Core is running.",
    },
    { q: "Do I have to change my number?", a: "No. You keep your number." },
    { q: "Is this a contract?", a: "No. Month-to-month, no cancellation fee. 30 days' notice to stop billing." },
  ]

  return (
    <div className="flex flex-col w-full">
      <LandingHero
        label="The Plus upgrade for contractors"
        title="A receptionist that answers every call,"
        highlight="even at 2 a.m."
        sub="It answers in your shop's name, asks what's wrong, gets the address, books the job or takes a message, and texts you a summary."
        offer={<PlusOffer />}
      />

      <Section id="how-it-works" className="border-b border-border bg-muted/30 scroll-mt-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="What happens when a customer calls" />
          <HowItWorks steps={steps} />
        </Container>
      </Section>

      <Section className="border-b border-border">
        <Container>
          <motion.div {...fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-border rounded-lg p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Where most shops start · Core</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-4xl font-bold tracking-tight text-foreground">$397</span>
                <span className="text-muted-foreground font-medium">/mo</span>
              </div>
              <p className="text-muted-foreground mb-5">
                Missed-call text-back, review requests, Google profile tune-up and a monthly report. Free 30-day pilot
                for the first 3 northern RI shops.
              </p>
              <a href="/hvac" className="text-primary font-medium hover:underline">
                See the Core system →
              </a>
            </div>
            <div className="bg-primary text-primary-foreground rounded-lg p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">Upgrade · Plus</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-4xl font-bold tracking-tight">$597</span>
                <span className="text-white/70 font-medium">/mo</span>
              </div>
              <p className="text-primary-foreground/90">
                Everything in Core, plus the receptionist. Offered after month 1. Month-to-month.
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="FAQ" title="Straight answers" />
          <FAQ items={faqs} />
        </Container>
      </Section>

      <FinalCTA eyebrow="Start with a quick call" title="Book a 15-minute call." />
      <OwnerSignoff />
    </div>
  )
}
