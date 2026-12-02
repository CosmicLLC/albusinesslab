import { LegalPage } from "@/components/legal/LegalPage"
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/booking"

export default function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms apply to your use of this website and to the services AI Biz Lab ("we," "us") provides to
        businesses ("you," "client"). By signing up for a pilot or a paid plan, you agree to them.
      </p>

      <h2>The services</h2>
      <p>
        The <strong>Core</strong> plan (the Never-Miss-a-Job System) includes missed-call text-back, review
        requests after finished jobs and replies to reviews, a Google Business Profile tune-up and upkeep, and a
        one-page monthly report. The <strong>Plus</strong> plan adds a phone receptionist that answers calls, books
        jobs or takes messages, and texts you a summary. We agree the details of your setup with you at kickoff.
      </p>

      <h2>Free 30-day pilot</h2>
      <p>
        Pilots are limited to the number of shops we state on our website. During the pilot we set up the service
        at no charge. At day 30 you choose to continue on a paid plan or to stop. If you stop, you owe nothing and
        we switch the service off within 24 hours. If the pilot works for you, you agree to give a short
        testimonial.
      </p>

      <h2>Pricing, billing and cancellation</h2>
      <ul>
        <li>Plans are billed monthly at the price agreed when you sign up. There is no long-term contract.</li>
        <li>A setup fee may apply. We tell you before you sign up if it does, or if it is waived.</li>
        <li>
          You can cancel at any time with 30 days' notice. There is no cancellation fee. Billing stops at the end
          of the notice period.
        </li>
      </ul>

      <h2>Monthly promise</h2>
      <p>
        For paid clients: if a calendar month goes by without at least one booked job from a caller who reached
        the text-back, that month is free. This applies only if your business completes about 10 or more jobs a
        month and the text-back stays switched on for the whole month. We check it against the call and text
        records in your monthly report.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Give us accurate information about your business, hours, services and service area.</li>
        <li>Keep call forwarding in place so missed calls reach the text-back.</li>
        <li>Follow up with the customers the service sends you.</li>
        <li>
          Use the service lawfully, including the rules for business text messaging. Do not ask us to text anyone
          who has not contacted your business or who has opted out.
        </li>
      </ul>

      <h2>Reviews</h2>
      <p>
        We never write, post or buy fake reviews. Review requests go only to real customers after a finished job,
        and we follow Google's review policies. We reply to reviews in your business's name using the tone you
        approve.
      </p>

      <h2>Text messaging program</h2>
      <p>
        Texts we send for you or for us are conversational and service-related, such as replies to missed calls,
        appointment details and review requests. Message frequency varies. Message and data rates may apply.
        Recipients can reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help. Carriers are not
        liable for delayed or undelivered messages. See our <a href="/privacy">Privacy Policy</a> for how we handle
        mobile information.
      </p>

      <h2>No other guarantee</h2>
      <p>
        Apart from the monthly promise above, we do not guarantee a particular number of calls, jobs, reviews or
        search rankings. Phone carriers, Google and other services we rely on can change or have outages that we
        do not control.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, our total liability for any claim related to the services is limited to the
        fees you paid us in the three months before the claim. We are not liable for lost profits or indirect
        damages.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Rhode Island.</p>

      <h2>Changes</h2>
      <p>
        If we change these terms, we will post the new version here with a new effective date and tell paid
        clients before the change takes effect.
      </p>

      <h2>Contact</h2>
      <p>
        AI Biz Lab, Woonsocket, RI. Call or text <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
      </p>
    </LegalPage>
  )
}
