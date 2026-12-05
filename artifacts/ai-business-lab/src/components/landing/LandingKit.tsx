import { motion } from "framer-motion"
import { useId, useState, type ReactNode } from "react"
import { useLocation } from "wouter"
import { ArrowRight, Check, ChevronDown, Phone, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Section } from "@/components/ui/section"
import { bookingUrlFor, DEMO_VIDEO_URL, FOUNDING_SPOTS_LEFT, PHONE_DISPLAY, PHONE_TEL } from "@/lib/booking"
import { cn } from "@/lib/utils"

// Shared building blocks for the contractor landing pages. Styling mirrors
// home.tsx: dark navy hero, uppercase eyebrow labels, bordered white cards.

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: "easeOut" as const },
}

export const COMPLIANCE_LINE =
  "We never post fake reviews, never pay for reviews, and never text anyone who opts out."

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-bold uppercase tracking-widest text-primary mb-2", className)}>
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <motion.div {...fadeUp} className="max-w-2xl mb-10 md:mb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">{title}</h2>
      {sub && <p className="text-muted-foreground text-lg mt-3">{sub}</p>}
    </motion.div>
  )
}

export function BookCallButton({
  className,
  variant = "hero",
  label = "Show me what I'm missing",
}: {
  className?: string
  variant?: "hero" | "primary"
  label?: string
}) {
  const [location] = useLocation()
  return (
    <Button
      asChild
      size="lg"
      className={cn(
        "h-[54px] px-8 text-[17px] font-semibold border-0 w-full sm:w-auto",
        variant === "hero"
          ? "bg-[#3B82F6] hover:bg-[#2563EB] text-white"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
        className,
      )}
    >
      <a href={bookingUrlFor(location)} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowRight className="ml-2 w-4 h-4" />
      </a>
    </Button>
  )
}

export function TrustStrip({ dark = false }: { dark?: boolean }) {
  return (
    <p className={cn("text-sm font-medium", dark ? "text-white/60" : "text-muted-foreground")}>
      Local to northern RI · Month-to-month · No setup fee for the first 5 shops
    </p>
  )
}

/** Dark hero matching the homepage hero. */
export function LandingHero({
  label,
  title,
  highlight,
  sub,
  offer,
}: {
  label?: string
  title: string
  highlight: string
  sub: string
  offer: ReactNode
}) {
  return (
    <section
      className="relative overflow-hidden bg-[#070E1C] -mt-20"
      style={{
        backgroundImage: "url('/hero-bg.svg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[#1E3A8A]/30 blur-[120px]" />
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/3 w-[600px] h-[400px] rounded-full bg-[#3B82F6]/10 blur-[100px]" />
      </div>

      <Container className="relative z-10 pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {label && (
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-5"
            >
              {label}
            </motion.p>
          )}
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6"
          >
            {title} <span className="text-[#3B82F6]">{highlight}</span>
          </motion.h1>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-lg leading-relaxed max-w-2xl mb-8"
          >
            {sub}
          </motion.p>

          {/* The offer, stated plainly, right in the hero */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-2xl rounded-lg border border-white/15 bg-white/[0.06] backdrop-blur-sm p-5 md:p-6 mb-8 text-left"
          >
            {offer}
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col items-center gap-3 w-full sm:w-auto"
          >
            <BookCallButton />
            <p className="text-white/60 text-sm">Books a free 15-minute call with James. No pitch deck.</p>
          </motion.div>
          <div className="mt-6">
            <TrustStrip dark />
          </div>
        </div>
      </Container>
    </section>
  )
}

/** The pilot offer as it appears inside the hero. */
export function HeroPilotOffer({ spots = "First 3 northern RI shops" }: { spots?: string }) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-2">
        The offer · {spots}
      </p>
      <p className="text-white text-xl md:text-2xl font-bold leading-snug mb-4">
        Free for 30 days. We set it all up. You keep your number.
      </p>
      <ul className="space-y-2">
        {[
          "Every missed caller gets a text back within seconds",
          "Every finished job gets a review request",
          "Your Google profile gets cleaned up and kept current",
          "Day 30: keep it at $397/mo, month-to-month, or walk away and owe nothing",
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

export function ProblemCards({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="bg-white border border-border rounded-lg p-6 md:p-7"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
            0{i + 1}
          </span>
          <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}

export function DemoVideo({ src = DEMO_VIDEO_URL, title }: { src?: string; title: string }) {
  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-lg overflow-hidden border border-border bg-[#070E1C]">
      {src ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#1E3A8A]/40 blur-[90px] pointer-events-none" />
          <PlayCircle className="relative w-12 h-12 md:w-16 md:h-16 text-[#3B82F6] mb-4" strokeWidth={1.5} />
          <p className="relative text-white font-semibold text-lg md:text-xl">2-minute demo coming soon</p>
          <p className="relative text-white/60 text-sm md:text-base mt-1">
            See a missed call get a text back in seconds.
          </p>
        </div>
      )}
    </div>
  )
}

export function CoreFeatures({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.5 }}
          className={cn(
            "border border-border rounded-lg p-6 md:p-7 bg-white",
            i === items.length - 1 && items.length % 2 === 1 && "md:col-span-2",
          )}
        >
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground mb-1.5">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export function HowItWorks({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {steps.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="bg-white border border-border rounded-lg p-6 flex flex-col"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Step {i + 1}</span>
          <h3 className="text-base font-bold text-foreground mb-2">{s.title}</h3>
          <p className="text-sm text-muted-foreground flex-1">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}

export function PilotBox({ spots = "First 3 shops only" }: { spots?: string }) {
  return (
    <motion.div {...fadeUp} className="bg-primary text-primary-foreground rounded-lg p-7 md:p-9">
      <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">{spots}</p>
      <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Free 30-day pilot</h3>
      <ul className="space-y-4">
        {[
          "We set up the text-back, review requests and the Google profile tune-up at no charge.",
          "You keep your phone number. Unanswered calls forward to a local business-texting number we set up.",
          "You get a 15-minute kickoff, and a 15-minute review at day 30 with your numbers.",
          "At day 30 you choose: keep it at $397/mo, month-to-month, or walk away and owe nothing. We switch it off within 24 hours.",
          "If it worked, you agree to a short testimonial.",
        ].map((t) => (
          <li key={t} className="flex items-start gap-3 text-primary-foreground/90">
            <Check className="w-4 h-4 text-white flex-shrink-0 mt-1" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function CorePricing({ mentionPlus = true }: { mentionPlus?: boolean }) {
  return (
    <motion.div {...fadeUp} className="bg-white border border-border rounded-lg p-7 md:p-9 flex flex-col">
      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">After the pilot · Core</p>
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-5xl font-bold tracking-tight text-foreground">$397</span>
        <span className="text-muted-foreground font-medium">/mo</span>
      </div>
      <p className="text-sm text-muted-foreground mb-5">
        Founding price for the first 5 shops. $497/mo after that.
      </p>
      <p className="inline-flex self-start items-center rounded-full bg-primary/10 text-primary text-sm font-semibold px-3 py-1 mb-6">
        {FOUNDING_SPOTS_LEFT} of 5 founding spots left
      </p>
      <ul className="space-y-3 mb-6">
        {[
          "Month-to-month. No contract, no cancellation fee.",
          "30 days' notice to stop billing.",
          "$497 setup, waived for the first 5 northern RI shops.",
        ].map((t) => (
          <li key={t} className="flex items-start gap-3 text-muted-foreground text-sm">
            <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      {mentionPlus && (
        <p className="text-sm text-muted-foreground border-t border-border pt-5 mt-auto">
          <span className="font-semibold text-foreground">Want the phone answered too?</span> Plus adds a receptionist
          that answers and books calls for $597/mo, offered after month 1.
        </p>
      )}
    </motion.div>
  )
}

export function MonthlyPromise() {
  return (
    <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center">
      <Eyebrow className="mb-4">Our monthly promise</Eyebrow>
      <p className="text-xl md:text-2xl font-light text-foreground leading-relaxed mb-5">
        If a calendar month goes by without at least one booked job from a caller who reached the text-back,{" "}
        <span className="font-semibold">that month is free.</span>
      </p>
      <p className="text-sm text-muted-foreground">
        For paid clients. Needs about 10+ completed jobs a month and the text-back left on.
      </p>
    </motion.div>
  )
}

export function FAQ({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <div className="max-w-3xl space-y-2">
      {items.map((faq, i) => (
        <div key={faq.q} className="border border-border rounded-lg overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-5 md:px-6 py-5 text-left bg-white hover:bg-muted/40 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`${uid}-a${i}`}
            data-faq-question
          >
            <span className="font-semibold text-foreground pr-4">{faq.q}</span>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300",
                open === i && "rotate-180",
              )}
            />
          </button>
          {/* Every answer stays in the DOM (and in the prerendered HTML, which
              non-JS crawlers read). Collapsed answers are only hidden visually. */}
          <div
            id={`${uid}-a${i}`}
            data-faq-answer
            inert={open !== i}
            aria-hidden={open !== i}
            className={cn(
              "grid transition-[grid-template-rows] duration-300 ease-in-out",
              open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <div className="px-5 md:px-6 pb-6 pt-3 text-muted-foreground leading-relaxed text-sm border-t border-border bg-muted/20">
                {faq.a}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function FinalCTA({
  eyebrow,
  title,
  note = "A free 15-minute call with James · Free 30-day pilot for 3 northern RI shops",
}: {
  eyebrow: string
  title: string
  note?: string
}) {
  return (
    <section className="bg-foreground text-background py-20 md:py-28">
      <Container>
        <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#3B82F6] mb-4">{eyebrow}</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">{title}</h2>
          <BookCallButton />
          <p className="text-background/60 text-sm mt-6">
            {note}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

/** "Who's behind it": photo, location, operator background, direct line. */
export function WhoBehind() {
  return (
    <Section className="border-b border-border bg-white">
      <Container>
        <motion.div
          {...fadeUp}
          className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10"
        >
          <img
            src="/james-288.webp"
            width={144}
            height={144}
            loading="lazy"
            alt="James Greulich, AI Biz Lab, Woonsocket RI"
            className="w-32 h-32 md:w-36 md:h-36 rounded-full object-cover flex-shrink-0 border border-border shadow-md"
          />
          <div className="flex-1 text-center md:text-left">
            <Eyebrow className="mb-3">Who's behind it</Eyebrow>
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-3">
              I'm <span className="font-semibold">James Greulich</span>, in Woonsocket, RI. Before this I ran a $5M
              operation and trained the people who ran it, so I know what a missed call costs.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-5">
              I set this up for your shop myself, and I'll come by in person if you want.
            </p>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:underline"
            >
              <Phone className="w-5 h-5" /> Call or text me: {PHONE_DISPLAY}
            </a>
            <p className="text-sm text-muted-foreground mt-6">{COMPLIANCE_LINE}</p>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}

/** Mobile-only tap-to-call bar pinned to the bottom of the screen. */
export function StickyCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-border px-4 py-3">
      <a
        href={PHONE_TEL}
        className="flex items-center justify-center gap-2 w-full h-12 rounded-md bg-primary text-primary-foreground font-semibold text-base"
      >
        <Phone className="w-5 h-5" /> Call James: {PHONE_DISPLAY}
      </a>
    </div>
  )
}

export { Section, Container }
