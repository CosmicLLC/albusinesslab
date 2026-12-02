import { useLocation } from "wouter"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { Container } from "@/components/ui/container"
import { StickyCallBar } from "@/components/landing/LandingKit"

// Offer landing pages: one action only, so no menu and no footer links.
const LANDING_PATHS = ["/hvac", "/plumbing"]

function LandingHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
      <Container>
        <div className="flex items-center h-20 gap-2.5">
          <img src="/logo-80.webp" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
          <span className="font-bold text-lg tracking-tight text-foreground">AI Business Lab</span>
        </div>
      </Container>
    </header>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation()
  const isLanding = LANDING_PATHS.includes(location.replace(/\/+$/, ""))

  if (isLanding) {
    return (
      <div className="min-h-screen flex flex-col relative bg-background text-foreground">
        <LandingHeader />
        <main className="flex-1 pt-20">{children}</main>
        <footer className="bg-foreground text-background/50 text-xs text-center pt-2 pb-24 md:pb-6">
          © {new Date().getFullYear()} AI Biz Lab · Woonsocket, RI ·{" "}
          <a href="/privacy" className="underline hover:text-background">Privacy</a> ·{" "}
          <a href="/terms" className="underline hover:text-background">Terms</a>
        </footer>
        <StickyCallBar />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-background text-foreground">
      <Navbar />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}
