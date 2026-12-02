import { motion } from "framer-motion"
import { TradePage } from "@/components/landing/TradePage"
import { fadeUp, Eyebrow } from "@/components/landing/LandingKit"

// TODO: add sourced plumbing ticket averages (service call, repair, replacement)
// and a "pays for itself" table like /hvac. Don't use HVAC numbers here.
function PaysForItself() {
  return (
    <motion.div {...fadeUp} className="max-w-3xl">
      <Eyebrow>Why it pays for itself</Eyebrow>
      <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">
        If one caught caller a month turns into a job, it pays for itself.
      </h2>
    </motion.div>
  )
}

export default function Plumbing() {
  return (
    <TradePage
      c={{
        label: "Coming next · Taking 2 plumbing pilots",
        pilotSpots: "2 plumbing pilots in northern RI",
        heroTitle: "Stop losing plumbing jobs",
        heroHighlight: "to voicemail.",
        heroSub:
          "We text every missed caller back in seconds, so they wait for you instead of calling the next shop. Local, set up in 48 hours, no contract.",
        trade: "plumbing",
        textBackQuestion: "your plumbing",
        problems: [
          {
            title: "The burst-pipe call hits voicemail",
            desc: "Water on the floor or no hot water at night. They don't leave a message. They call the next name on Google.",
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
        finalEyebrow: "Taking 2 plumbing pilots",
        finalTitle: "Book a 15-minute call.",
      }}
    />
  )
}
