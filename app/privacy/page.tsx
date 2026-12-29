import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how FreightIQ collects, uses, shares, retains, and protects information through the FreightIQ application and website.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | FreightIQ",
    description:
      "Learn how FreightIQ collects, uses, shares, retains, and protects information through the FreightIQ application and website.",
    url: "/privacy",
    images: [
      {
        url: "/freightiq-social.jpg",
        alt: "A FreightIQ delivery truck approaching a receiving facility at sunrise",
      },
    ],
  },
};

const sectionLinks = [
  { href: "#information-we-collect", label: "Information we collect" },
  { href: "#how-we-use-information", label: "How we use information" },
  { href: "#shared-stop-intelligence", label: "Shared stop intelligence" },
  { href: "#when-information-is-shared", label: "When information is shared" },
  { href: "#service-providers", label: "Service providers" },
  { href: "#retention-and-deletion", label: "Retention and deletion" },
  { href: "#security", label: "Security" },
  { href: "#your-choices", label: "Your choices" },
  { href: "#childrens-privacy", label: "Children’s privacy" },
  { href: "#changes-to-this-policy", label: "Policy changes" },
  { href: "#contact-freightiq", label: "Contact FreightIQ" },
];

const useCases = [
  "Create, authenticate, and maintain accounts",
  "Provide and update driver profiles",
  "Find addresses, display maps, plan routes, and provide turn-by-turn directions",
  "Read delivery manifests you choose to import and prepare stops for your review",
  "Suggest a stop order, help draft routing rules, and review changes you choose to submit",
  "Track monthly allowances, summarize feature use, and remember navigation acknowledgments",
  "Store, organize, and display stop intelligence",
  "Associate contributions and votes with the appropriate accounts",
  "Process Early Access and Founding Drivers Program requests",
  "Respond to support questions and feedback",
  "Maintain, troubleshoot, and secure the service",
  "Investigate misuse and protect FreightIQ and its users",
  "Comply with applicable legal obligations",
];

const sharingCases = [
  "With other FreightIQ users when information is submitted as shared stop intelligence",
  "With service providers that help operate the application and website",
  "At your direction or with your consent",
  "When reasonably necessary to comply with law, respond to lawful requests, protect users, investigate misuse, or secure the service",
];

const serviceProviders = [
  {
    name: "Supabase",
    purpose: "authentication, database services, file storage, and server functions",
  },
  { name: "Mapbox", purpose: "address lookup, nearby search, maps, routing, navigation, diagnostics, and analytics" },
  { name: "OpenAI", purpose: "reading manifest images, reviewing stop order, and drafting routing rules" },
  { name: "Apple Maps or Google Maps", purpose: "map display and interactions" },
  {
    name: "Resend",
    purpose: "Contact, Early Access, Founding Drivers Program, security notification emails, and aggregate usage reports",
  },
  { name: "UptimeRobot", purpose: "service health monitoring and operational alerts" },
  { name: "Vercel", purpose: "hosting the public website and the Smart Sequence route calculation service" },
];

const userChoices = [
  "Update your username and tractor type through your FreightIQ profile",
  "Stop Driving Alerts in the app or change location permissions through your device settings",
  "Arrange stops manually or review and change the order Smart Sequence suggests",
  "Disable or delete personal rules under My Routing Rules in Smart Sequence",
  "Clear locally cached stop information through the app",
];

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-t border-stone-300/80 pt-9 first:border-t-0 first:pt-0"
    >
      <h2 className="text-2xl font-semibold tracking-[-0.035em] text-stone-950 sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-[0.975rem] leading-7 text-stone-700">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="relative flex-1 overflow-hidden bg-[#0a0d0f] text-white">
      <div className="absolute inset-0 sunrise-grid opacity-25" aria-hidden="true" />
      <div
        className="absolute left-[-12rem] top-[-14rem] h-[42rem] w-[42rem] rounded-full bg-orange-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute right-[-12rem] top-[24rem] h-[38rem] w-[38rem] rounded-full bg-amber-400/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        <section className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-18 lg:pb-14 lg:pt-24">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:gap-16">
            <div className="max-w-4xl">
              <p className="eyebrow">Privacy Policy</p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-balance sm:text-5xl lg:text-6xl">
                FreightIQ <span className="sunrise-text block">Privacy Policy</span>
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-stone-300">
                This Privacy Policy explains how FreightIQ (“FreightIQ,” “we,” “us,” or “our”)
                handles information through the FreightIQ application and website.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                Policy dates
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-5">
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-stone-500">Effective</dt>
                  <dd className="mt-1.5 text-sm font-semibold text-stone-100">October 5, 2026</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-stone-500">
                    Last updated
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-stone-100">December 28, 2026</dd>
                </div>
              </dl>
            </div>
          </div>

          <section className="mt-12" aria-labelledby="privacy-at-a-glance">
            <div className="flex items-center gap-4">
              <h2
                id="privacy-at-a-glance"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300"
              >
                Privacy at a glance
              </h2>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <article className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-5">
                <p className="text-sm font-semibold text-white">
                  Information that powers the service
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-400">
                  FreightIQ collects information needed to operate accounts, driver profiles, shared
                  stop intelligence, Operations updates, maps, navigation, Early Access requests,
                  and support communications. OpenAI processes the manifest pages you choose to
                  import and may help review stop order and draft routing rules in Smart Sequence.
                </p>
              </article>
              <article className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-5">
                <p className="text-sm font-semibold text-white">
                  Location for maps, navigation, and alerts
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-400">
                  FreightIQ uses foreground location to center the map, provide nearby search
                  results, and guide you along a route. With permission, active navigation and
                  Driving Alerts can use location while the app is in the background.
                </p>
              </article>
              <article className="rounded-[1.35rem] border border-orange-400/20 bg-orange-400/[0.07] p-5">
                <p className="text-sm font-semibold text-amber-100">Shared intel, not sold data</p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Stop intelligence is designed to be shared with other FreightIQ users. FreightIQ
                  does not sell personal information, share it with data brokers, or use it for
                  third-party behavioral advertising.
                </p>
              </article>
            </div>
          </section>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
          <div className="grid items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
            <aside className="rounded-[1.4rem] border border-white/10 bg-[#121618]/95 p-5 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                On this page
              </p>
              <nav className="mt-4" aria-label="Privacy Policy sections">
                <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {sectionLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="block rounded-lg px-3 py-2 text-sm leading-5 text-stone-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <article className="rounded-[1.7rem] border border-stone-300/80 bg-[#f1eee8] px-6 py-8 text-[#171513] shadow-[0_30px_90px_rgba(0,0,0,0.3)] sm:px-9 sm:py-10 lg:px-12 lg:py-12">
              <div className="space-y-10">
                <PolicySection id="information-we-collect" title="Information we collect">
                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">Account information</h3>
                    <p className="mt-2">
                      When you create or access a FreightIQ account, we process your email address,
                      authentication identifiers, account ID, and session information.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Driver profile and contributions
                    </h3>
                    <p className="mt-2">
                      FreightIQ may collect your username, tractor type, contribution-related
                      profile information, and information you submit about delivery stops.
                    </p>
                    <p className="mt-3">
                      Stop intelligence may include business names and addresses, stop and
                      delivery-zone coordinates, delivery type, truck fit, backing requirements,
                      approach guidance, operational notes, business contact names and phone numbers,
                      votes,
                      timestamps, and contributor identifiers.
                    </p>
                    <p className="mt-3">
                      Operations updates may include a broad operating area, category, short
                      condition report, optional stop or map location, expiration, confirmation
                      responses, timestamps, and contributor identifier. The contributor&apos;s
                      username and Founding Driver status may appear with an active update.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Location and map information
                    </h3>
                    <p className="mt-2">
                      FreightIQ may request foreground location access to center the map and show
                      your position while you use the app.
                    </p>
                    <p className="mt-3">
                      When you choose Start Alerts and grant the required permissions, FreightIQ
                      uses background location to check for nearby Operations conditions and issue
                      notifications, including while the app is not in the foreground. You can stop
                      alerts in the app or revoke location permission in device settings. The app
                      keeps local alert-session, condition, and encounter state; this is separate
                      from shared stop information and does not mean FreightIQ maintains a continuous
                      server-side location trail.
                    </p>
                    <p className="mt-3">
                      Mapbox processes search text and map-center coordinates for nearby results.
                      When you look up an address, including one from a manifest, FreightIQ may
                      send Mapbox the street, city, state, and postal code to locate the stop.
                      For routing and turn-by-turn guidance, Mapbox may process your current
                      location, destination, stop coordinates, route progress, and navigation
                      diagnostics. With permission, guidance can continue while the screen is
                      locked or another app is open. Apple or Google may also process map
                      interactions through their mapping services.
                    </p>
                    <p className="mt-3">
                      Mapbox collects de-identified location and usage data to improve its maps
                      and navigation. This can include precise or approximate location, a
                      pseudonymous identifier, app interactions, crash reports, performance
                      measurements, and other diagnostics. To opt out of Mapbox telemetry, open
                      the information button on the navigation map and select the telemetry
                      option. Navigation still needs location data to give directions.
                    </p>
                    <p className="mt-3">
                      FreightIQ does not intentionally maintain continuous device-location history.
                      Stop and delivery-zone coordinates that you deliberately create or update are
                      stored as shared stop intelligence.
                    </p>
                    <p className="mt-3">
                      When FreightIQ is open, the app may compare your current device location and
                      heading with active Operations update locations to ask whether a nearby
                      condition is still present. This check does not save a history of your
                      movements. FreightIQ stores your Yes or No response and its time with the
                      update.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Camera, photo library, and manifest imports
                    </h3>
                    <p className="mt-2">
                      If manifest import is available to your account, you can take a photo or
                      choose images from your photo library or files. Your device may ask for
                      camera or photo access. Only select pages you are authorized to share.
                      The entire page may be visible during processing, including customer names,
                      addresses, shipment details, and anything else in the image.
                    </p>
                    <p className="mt-3">
                      When you ask FreightIQ to read a manifest, our server sends a prepared copy
                      of each selected page to OpenAI to extract delivery details. You can review
                      and correct the stops before adding them to your route. Importing a page
                      does not publish it to other drivers.
                    </p>
                    <p className="mt-3">
                      FreightIQ asks OpenAI not to store the response for later retrieval.
                      OpenAI may retain data for abuse monitoring under its{" "}
                      <a className="underline" href="https://developers.openai.com/api/docs/guides/your-data">
                        data controls
                      </a>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Smart Sequence
                    </h3>
                    <p className="mt-2">
                      When you use Smart Sequence, FreightIQ uses your starting point, delivery
                      locations, any first and last deliveries you select, and applicable routing
                      rules to suggest an order. Mapbox may process coordinates to estimate travel
                      times and distances. Our route calculation service uses travel estimates,
                      approach preferences, and your selected endpoint.
                    </p>
                    <p className="mt-3">
                      FreightIQ may ask OpenAI to review the suggested order. For this review,
                      we use numbered stops, travel times and distances, area groups, and ordering
                      preferences. We leave out customer names, street addresses, and manifest images.
                      You decide whether to apply the suggestion.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      AI-assisted routing rules
                    </h3>
                    <p className="mt-2">
                      When you change the order and explain why, FreightIQ may use approximate
                      stop areas, the original and revised orders, and your selected reasons to
                      draft a rule. OpenAI may help write the draft using numbered stops, order
                      changes, and those reasons. The OpenAI data controls linked above also apply
                      to Smart Sequence and rule drafting.
                    </p>
                    <p className="mt-3">
                      Save for Me keeps a personal rule on this device for your account. If you
                      choose Send for Review, FreightIQ receives your rule text, including edits,
                      selected reasons, approximate stop areas, and order changes linked to your
                      account. Leave customer details out of the text. FreightIQ may use approved
                      guidance to improve routes for other drivers.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Monthly usage tracking
                    </h3>
                    <p className="mt-2">
                      FreightIQ records successful manifest imports and distinct Smart Sequence
                      routes for your account. We use the feature name, a coded identifier for the
                      import or route, and timing information to count each item once, keep monthly
                      allowances in sync across devices, and prepare weekly summaries. Rerunning
                      Smart Sequence on the same route does not use another allowance.
                    </p>
                    <p className="mt-3">
                      These usage records exclude manifest images, customer names, addresses, and
                      route coordinates. Our internal weekly email reports totals across accounts.
                      Monthly allowances reset on the first of the month, Mountain Time.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      How we estimate operating costs
                    </h3>
                    <p className="mt-2">
                      We link daily usage totals to your account to estimate what it costs us to
                      read manifests, review stop order, draft rules, look up addresses, calculate
                      routes and provide navigation. These totals can include retries and failed
                      requests. They do not change your monthly allowance or trigger a charge.
                    </p>
                    <p className="mt-3">
                      We count requests, routing calculations and navigation events such as
                      guidance starts and reroutes. We record whether requests succeeded, the
                      AI model, service tier and amount of AI processing used. When available,
                      we also record the phone platform and whether the app is a development or release
                      build. These records exclude names, addresses, coordinates, route identifiers,
                      manifest contents, AI prompts and responses.
                    </p>
                    <p className="mt-3">
                      We normally delete duplicate-prevention keys after 30 days and daily totals
                      after 90 days, or sooner if you delete your account. When offline, the app
                      may keep pending counts on your device. It drops entries older than 29 days
                      the next time it checks that account’s queue.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Navigation acknowledgments
                    </h3>
                    <p className="mt-2">
                      When you acknowledge the notice about built-in navigation being free for now,
                      FreightIQ records this on your account so the notice won’t repeat on
                      other devices. The acknowledgment contains no trip or location data and does
                      not authorize a charge.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Profile and entrance photos
                    </h3>
                    <p className="mt-2">
                      Founding Drivers can choose, replace, or remove an optional profile photo
                      on the website. FreightIQ stores it privately and may display it to
                      authorized program participants and administrators.
                    </p>
                    <p className="mt-3">
                      FreightIQ retains a limited number of entrance photos from an earlier
                      stop-reporting feature. The current app does not display those archived
                      photos or accept new entrance photos.
                    </p>
                    <p className="mt-3">
                      Access to the archived files is restricted. They are retained only while
                      reasonably necessary to preserve historical data integrity and may be deleted
                      separately when that retention is no longer required.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Website forms and communications
                    </h3>
                    <p className="mt-2">
                      When you request Early Access or consideration for the Founding Drivers
                      Program, FreightIQ may collect your name, email address, mobile platform, city
                      and state, driver type, request category, and optional notes.
                    </p>
                    <p className="mt-3">
                      When you use the Contact form, FreightIQ processes your name, email address,
                      selected topic, and message. We also receive information you choose to send
                      directly by email.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Information stored on your device
                    </h3>
                    <p className="mt-2">
                      FreightIQ stores certain information locally on your device, including
                      authentication state, onboarding status, profile-setup status, route stops,
                      addresses, and cached stop information. The app provides controls for
                      clearing locally cached stops.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">Technical information</h3>
                    <p className="mt-2">
                      FreightIQ’s infrastructure and service providers may automatically process
                      standard technical information needed to operate and protect their services,
                      such as IP addresses, device or browser information, request timestamps, and
                      diagnostic logs.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Login security alerts
                    </h3>
                    <p className="mt-2">
                      When you request a login code, password recovery, or email or identity
                      confirmation, FreightIQ emails its security inbox through Resend. The
                      notice includes the account email, request time, and, when available,
                      the approximate location and network provider from the request logs.
                      The network location can be inaccurate and does not use your phone’s GPS.
                      The notice never includes your code or password.
                    </p>
                    <p className="mt-3">
                      A follow-up notice records the first sign-in to that account within one
                      hour of the latest request. This helps investigate unexpected access.
                      A sign-in alone does not tell us who requested or used a code.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-stone-950">
                      Protecting shared information
                    </h3>
                    <p className="mt-2">
                      To detect and limit automated collection of shared information, FreightIQ
                      records request types, timing, counts, amounts of information returned,
                      temporary reading restrictions, and security review decisions. Some observation
                      records include coarse map areas and search-length categories, not search wording
                      or exact locations. Coded account, session, and information identifiers help
                      recognize repeated activity. These records are pseudonymous, not anonymous.
                    </p>
                    <p className="mt-3">
                      This security accounting does not store raw stop or report identifiers, report
                      contents, contacts, private notes, IP addresses, or device identifiers.
                      Infrastructure providers may separately process the technical information
                      described above. Authorized moderators review unusual activity and can
                      temporarily pause shared reading; unusual activity alone is not proof of abuse.
                    </p>
                  </div>
                </PolicySection>

                <PolicySection id="how-we-use-information" title="How we use information">
                  <p>FreightIQ uses information to:</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {useCases.map((useCase) => (
                      <li key={useCase} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-700"
                          aria-hidden="true"
                        />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </PolicySection>

                <PolicySection id="shared-stop-intelligence" title="Shared stop intelligence">
                  <p>
                    Stop intelligence is designed to help other drivers understand delivery
                    locations. Information submitted as stop intelligence may be visible to other
                    FreightIQ users.
                  </p>
                  <p>
                    A contributor’s username and relevant equipment context may appear with their
                    contributions. Account email addresses are not displayed as part of shared stop
                    intelligence.
                  </p>
                  <div className="rounded-xl border border-orange-300 bg-orange-50 px-4 py-3 text-stone-800">
                    Do not submit personal, confidential, or sensitive information that is not
                    necessary to describe the delivery stop.
                  </div>
                  <p>
                    Active Operations updates are shared with signed-in FreightIQ users and expire
                    automatically. They may identify the contributor by username and Founding
                    Driver status, but do not display the contributor&apos;s email address or live
                    location. Reports about an update are private to FreightIQ moderators.
                  </p>
                </PolicySection>

                <PolicySection id="when-information-is-shared" title="When information is shared">
                  <p>FreightIQ may share information:</p>
                  <ul className="space-y-3">
                    {sharingCases.map((sharingCase) => (
                      <li key={sharingCase} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-700"
                          aria-hidden="true"
                        />
                        <span>{sharingCase}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="font-semibold text-stone-900">
                    FreightIQ does not sell personal information, share it with data brokers, or use
                    it for third-party behavioral advertising.
                  </p>
                </PolicySection>

                <PolicySection id="service-providers" title="Service providers">
                  <p>FreightIQ currently relies on:</p>
                  <dl className="grid gap-3">
                    {serviceProviders.map((provider) => (
                      <div
                        key={provider.name}
                        className="rounded-xl border border-stone-300 bg-white/45 px-4 py-3"
                      >
                        <dt className="font-semibold text-stone-950">{provider.name}</dt>
                        <dd className="mt-0.5 text-sm leading-6 text-stone-600">
                          {provider.purpose}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p>
                    These providers may process information as necessary to provide their services
                    and according to their applicable terms and privacy practices.
                  </p>
                </PolicySection>

                <PolicySection id="retention-and-deletion" title="Retention and account deletion">
                  <p>
                    To let you resume an unfinished import, FreightIQ saves the draft and prepared
                    images on your device. The app removes these working copies when you add the
                    stops to your route, discard the draft, sign out, or switch accounts.
                    Temporary files created while selecting or resizing images may remain until
                    the device clears its cache. Clearing the draft leaves your original photos
                    and any stops already added to your route in place.
                  </p>
                  <p>
                    A monthly reset changes your allowance. It does not erase usage records.
                    Deleting a personal rule on your device leaves any separate review submission
                    in place. When you delete your account, FreightIQ removes your account-linked
                    routing submissions, usage and allowance records, and navigation acknowledgment.
                  </p>
                  <p>
                    FreightIQ normally removes login alert records and their delivery queue
                    entries from its database after seven days or when the account is deleted.
                    Separate service logs and delivered emails have their own retention periods.
                  </p>
                  <p>
                    Short-lived security counters and repeat-read identifiers normally expire within
                    two hours. Observation records and security review cases, decisions, and queued
                    notification records normally expire after 30 days. Scheduled cleanup removes
                    expired records, so deletion is not necessarily immediate at the expiration time.
                    Observation records may remain through their normal retention period after an
                    account is deleted. Notification-provider records, delivered email copies, and
                    backups have separate retention lifecycles; deleting an application record does
                    not automatically remove those copies.
                  </p>
                  <p>
                    FreightIQ retains information while an account is active and as reasonably
                    necessary to operate the service, respond to requests, maintain security, and
                    meet legal obligations.
                  </p>
                  <p>
                    When permanent in-app account deletion is confirmed, FreightIQ deletes the
                    account and associated personal data, including the driver profile, user-linked
                    reports, votes, contacts, notes, private images, program records, referrals,
                    safety records, and contributor attribution.
                  </p>
                  <p>
                    Factual stop information may remain only when it has been de-identified and can
                    no longer be connected to the deleted user.
                  </p>
                  <p>
                    Information required for legitimate legal, security, fraud-prevention, or
                    regulatory reasons may be retained only for those purposes.
                  </p>
                  <p>
                    Contact, Early Access, and Founding Drivers Program submissions are retained
                    only as long as reasonably necessary to respond, administer access, maintain
                    appropriate business records, or satisfy legal obligations.
                  </p>
                  <p>
                    Expired, resolved, or removed Operations updates and their confirmation records
                    may be retained for pilot review, safety, and moderation. Open reports and a
                    deleting user&apos;s confirmation records are removed through the account-deletion
                    process, subject to legal or security retention requirements.
                  </p>
                  <p>
                    Some information may remain temporarily in routine service backups before being
                    removed through normal backup-retention cycles.
                  </p>
                  <p>
                    To delete an account, use Profile → Settings → Delete Account in the FreightIQ
                    app. For a summary of the process, visit the{" "}
                    <Link
                      href="/delete-account"
                      className="rounded-sm font-semibold text-orange-800 underline decoration-orange-700/30 underline-offset-4 transition-colors hover:text-orange-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange-700"
                    >
                      FreightIQ Delete Account page
                    </Link>
                    . The signed-in session verifies the account before permanent deletion.
                  </p>
                </PolicySection>

                <PolicySection id="security" title="Security">
                  <p>
                    FreightIQ uses reasonable technical, administrative, and organizational measures
                    intended to protect personal information. These measures include authenticated
                    account access, access controls around stored data, and established
                    infrastructure providers.
                  </p>
                  <p>
                    No electronic system or transmission method can be guaranteed completely secure.
                  </p>
                </PolicySection>

                <span id="your-privacy-choices" className="block scroll-mt-24" aria-hidden="true" />
                <PolicySection id="your-choices" title="Your choices and privacy requests">
                  <p>You may:</p>
                  <ul className="space-y-3">
                    {userChoices.map((choice) => (
                      <li key={choice} className="flex gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-700"
                          aria-hidden="true"
                        />
                        <span>{choice}</span>
                      </li>
                    ))}
                    <li className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-700"
                        aria-hidden="true"
                      />
                      <span>
                        Permanently delete your signed-in account through FreightIQ Settings; see
                        the{" "}
                        <Link
                          href="/delete-account"
                          className="rounded-sm font-semibold text-orange-800 underline decoration-orange-700/30 underline-offset-4 transition-colors hover:text-orange-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange-700"
                        >
                          FreightIQ Delete Account page
                        </Link>
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-700"
                        aria-hidden="true"
                      />
                      <span>
                        Contact FreightIQ to ask questions or request access to, correction of, or
                        deletion of personal information
                      </span>
                    </li>
                  </ul>
                  <p>
                    FreightIQ will respond according to applicable law and may need to verify the
                    requester’s identity.
                  </p>
                </PolicySection>

                <PolicySection id="childrens-privacy" title="Children’s privacy">
                  <p>
                    FreightIQ is designed for delivery drivers and is not directed to children under
                    13. FreightIQ does not knowingly collect personal information from children
                    under 13.
                  </p>
                  <p>
                    If FreightIQ learns that personal information from a child under 13 was
                    collected, reasonable steps will be taken to delete it. A parent or guardian may
                    contact FreightIQ with a concern.
                  </p>
                </PolicySection>

                <PolicySection id="changes-to-this-policy" title="Changes to this policy">
                  <p>
                    FreightIQ may update this Privacy Policy as the product, data practices, or
                    legal requirements change. The revised policy will be posted on this page with
                    an updated effective date.
                  </p>
                  <p>
                    When a change materially affects how personal information is handled, FreightIQ
                    may provide additional notice through the app, website, or account email when
                    appropriate.
                  </p>
                </PolicySection>

                <PolicySection id="contact-freightiq" title="Contact FreightIQ">
                  <p>For privacy questions or requests, contact:</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href="mailto:hello@freightiqapp.com"
                      className="rounded-xl border border-stone-300 bg-white/45 px-4 py-4 transition-colors hover:border-orange-300 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange-700"
                    >
                      <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                        Email
                      </span>
                      <span className="mt-1.5 block font-semibold text-stone-950">
                        hello@freightiqapp.com
                      </span>
                    </a>
                    <a
                      href="https://freightiqapp.com"
                      className="rounded-xl border border-stone-300 bg-white/45 px-4 py-4 transition-colors hover:border-orange-300 hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange-700"
                    >
                      <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                        Website
                      </span>
                      <span className="mt-1.5 block font-semibold text-stone-950">
                        freightiqapp.com
                      </span>
                    </a>
                  </div>
                </PolicySection>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
