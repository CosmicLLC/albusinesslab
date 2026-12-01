import { motion } from "framer-motion"
import { TradePage } from "@/components/landing/TradePage"
import { fadeUp, Eyebrow } from "@/components/landing/LandingKit"

const SOURCES = [
  { label: "ACHR News", href: "https://www.achrnews.com/articles/165799-survey-reveals-strategies-to-boost-hvac-close-rates-by-double-digits" },
  { label: "Housecall Pro (repair)", href: "https://www.housecallpro.com/?p=48540" },
  { label: "Housecall Pro (replacement)", href: "https://www.housecallpro.com/resources/how-to-price-hvac-services/" },
  { label: "Barchart survey", href: "https://www.barchart.com/story/news/34752666/bad-communication-not-high-prices-is-the-real-problem-in-hvac-industry-new-survey-reveals" },
  { label: "ServiceTitan", href: "https://www.servicetitan.com/blog/residential-industry-report" },
]

function PaysForItself() {
  const rows = [
    { job: "Service call", value: "~$390", covers: "About 1 month" },
    { job: "Repair", value: "~$1,205", covers: "About 3 months" },
    { job: "Replacement", value: "$5,000–$12,500", covers: "About 12–31 months" },
  ]
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <motion.div {...fadeUp}>
        <Eyebrow>Why it pays for itself</Eyebrow>
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          One saved service call a month roughly covers the $397.
        </h2>
        <p className="text-muted-foreground text-lg mb-4">
          Homeowners' biggest HVAC fear is a breakdown during extreme weather (47%). When the heat's out, they call
          until someone answers.
        </p>
        <p className="text-muted-foreground text-lg">
          And 71% of contractors say word of mouth is their biggest driver of business. Fresh reviews are how word of
          mouth shows up on Google.
        </p>
      </motion.div>
      <motion.div {...fadeUp}>
        <div className="border border-border rounded-lg overflow-hidden bg-white">
          <table className="w-full text-left">
            <thead className="bg-muted/40 border-b border-border">
              <tr className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                <th className="px-4 md:px-6 py-4">One caught job</th>
                <th className="px-4 md:px-6 py-4">Avg. ticket</th>
                <th className="px-4 md:px-6 py-4">Covers</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.job} className="border-b border-border last:border-0">
                  <td className="px-4 md:px-6 py-4 font-semibold text-foreground">{r.job}</td>
                  <td className="px-4 md:px-6 py-4 text-foreground">{r.value}</td>
                  <td className="px-4 md:px-6 py-4 text-muted-foreground text-sm">{r.covers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          Sources:{" "}
          {SOURCES.map((s, i) => (
            <span key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                {s.label}
              </a>
              {i < SOURCES.length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          Service-call average is for residential HVAC; repair average is for 2025.
        </p>
      </motion.div>
    </div>
  )
}

export default function Hvac() {
  return (
    <TradePage
      c={{
        label: "For HVAC shops in northern Rhode Island",
        heroTitle: "Stop losing heating jobs",
        heroHighlight: "to voicemail.",
        heroSub:
          "When you're on a roof or under a furnace, the phone goes to voicemail, and most people call the next shop. We text every missed caller back in seconds, so they wait for you.",
        trade: "heating",
        textBackQuestion: "your system",
        problems: [
          {
            title: "The 8 pm no-heat call hits voicemail",
            desc: "You're finishing a job or eating dinner. They don't leave a message. They call the next name on Google.",
          },
          {
            title: "Reviews stall",
            desc: "Nobody remembers to ask after the job. Meanwhile the shop down the road keeps collecting five-stars.",
          },
          {
            title: "The Google profile is out of date",
            desc: "Old hours, missing services, no recent photos. On the map, you don't look like the obvious pick.",
          },
        ],
        paysForItself: <PaysForItself />,
        finalEyebrow: "Winter's the busiest season to miss calls",
        finalTitle: "Book a 15-minute call.",
      }}
    />
  )
}
