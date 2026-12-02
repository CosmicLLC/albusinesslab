import { LegalPage } from "@/components/legal/LegalPage"
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/booking"

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        AI Biz Lab ("we," "us") is a local service business in Woonsocket, Rhode Island. This policy explains what
        information we collect, how we use it, and the choices you have. It covers this website, our calls and
        emails with you, and the text messages we send for ourselves and on behalf of the businesses we work for.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us.</strong> Your name, phone number, email, business name and anything you
          tell us when you book a call, fill out a form, call, text or email us.
        </li>
        <li>
          <strong>Information we handle for our clients.</strong> When we run missed-call text-back or review
          requests for a business (our "client"), we process the phone numbers of people who call that business,
          the messages they send and receive, and call times. We handle this only to provide the service to that
          client.
        </li>
        <li>
          <strong>Website usage.</strong> We count page views and visits with Vercel Web Analytics, which does not use
          cookies. Our booking calendar is provided by Calendly, which has its own privacy policy and may set
          cookies when you use it.
        </li>
      </ul>

      <h2>How we use information</h2>
      <ul>
        <li>To schedule and hold calls with you and answer your questions.</li>
        <li>To set up and run the services our clients sign up for, including sending text messages.</li>
        <li>To send the monthly results report to our clients.</li>
        <li>To bill clients, keep records, and meet legal obligations.</li>
      </ul>
      <p>We do not sell personal information.</p>

      <h2>Text messaging (SMS)</h2>
      <p>
        We send text messages only to people who have contacted us or our client's business, or who have otherwise
        agreed to receive them. Message frequency varies. Message and data rates may apply. Reply{" "}
        <strong>STOP</strong> to any message to opt out, and we will stop texting that number. Reply{" "}
        <strong>HELP</strong> for help, or call {PHONE_DISPLAY}.
      </p>
      <p>
        <strong>
          No mobile information will be shared with third parties or affiliates for marketing or promotional
          purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.
        </strong>
      </p>

      <h2>Who we share information with</h2>
      <p>
        We share information only with service providers that help us run the business, such as our texting
        provider, scheduling tool, email and website hosting, and only as needed to provide our services. We may
        also disclose information if the law requires it. The text-messaging exclusion above applies to all
        sharing.
      </p>

      <h2>How long we keep it, and how we protect it</h2>
      <p>
        We keep information only as long as we need it to provide our services and meet legal and accounting
        requirements. When a client stops working with us, we switch off their text-back and delete or return
        their customer data on request. We use reasonable safeguards to protect information, but no system is
        perfectly secure.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Reply STOP to any text to stop messages from that number.</li>
        <li>
          Ask us to see, correct or delete the information we hold about you by calling or texting{" "}
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
        </li>
      </ul>

      <h2>Children</h2>
      <p>Our services are for businesses. We do not knowingly collect information from children under 13.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will post the new version here with a new effective date.</p>

      <h2>Contact</h2>
      <p>
        AI Biz Lab, Woonsocket, RI. Call or text <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
      </p>
    </LegalPage>
  )
}
