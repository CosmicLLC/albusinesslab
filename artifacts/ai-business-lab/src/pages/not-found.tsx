import { Link } from "wouter";
import { Container } from "@/components/ui/container";
import { BookCallButton } from "@/components/landing/LandingKit";

const LINKS = [
  { href: "/hvac", label: "HVAC: never miss another call", desc: "Missed-call text-back, review requests and a free 30-day pilot." },
  { href: "/plumbing", label: "Plumbing: never miss another call", desc: "The same system, set up for plumbers." },
  { href: "/training", label: "Team training", desc: "Hands-on training for your team." },
  { href: "/contact", label: "Book a 15-minute call", desc: "Pick a time and James calls you." },
];

export default function NotFound() {
  return (
    <section className="py-32">
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">404</p>
          <h1 className="text-4xl md:text-5xl font-medium tracking-tighter mb-6">Page not found</h1>
          <p className="text-lg text-muted-foreground mb-10">
            That page doesn't exist or has moved. Here's where most people are headed:
          </p>
        </div>
        <ul className="max-w-xl mx-auto space-y-3 mb-10">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block border border-border rounded-lg px-5 py-4 hover:bg-muted/40 transition-colors"
              >
                <span className="font-semibold text-foreground">{l.label}</span>
                <span className="block text-sm text-muted-foreground mt-1">{l.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex justify-center">
          <BookCallButton variant="primary" label="Book a call with James" />
        </div>
      </Container>
    </section>
  );
}
