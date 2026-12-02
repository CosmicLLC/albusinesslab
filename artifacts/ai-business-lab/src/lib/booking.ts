/**
 * One place for the booking link and the offer numbers James edits by hand.
 */

// James's Calendly "Introduction Call" event. Every Book button and the
// /contact embed use this.
export const BOOKING_URL = "https://calendly.com/aibizlab/30min"

/** Booking link tagged with the page it came from, so each Calendly booking shows its source. */
export function bookingUrlFor(path: string): string {
  const source = path.replace(/^\/+|\/+$/g, "") || "home"
  return `${BOOKING_URL}?utm_source=${encodeURIComponent(source)}&utm_medium=website`
}

// James's cell, used by the tap-to-call bar and "Who's behind it" on the landing pages.
export const PHONE_DISPLAY = "(508) 677-7143"
export const PHONE_TEL = "tel:+15086777143"

// Leave empty until the 2-minute demo video exists; a placeholder card shows instead.
export const DEMO_VIDEO_URL = ""

// Founding-price spots left. Update by hand. Never fake this.
export const FOUNDING_SPOTS_LEFT = 5
