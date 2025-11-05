import Link from "next/link";
import BookingForm from "@/components/booking-form";

const stats = [
  { label: "Cities Worldwide", value: "18" },
  { label: "Average Confirmation Time", value: "14 min" },
  { label: "Client Retention", value: "92%" },
  { label: "On-Time Arrivals", value: "99.7%" },
];

const features = [
  {
    title: "Concierge dispatch",
    description:
      "Dedicated travel concierges oversee every itinerary, coordinate with pilots, and adjust routes proactively.",
  },
  {
    title: "Curated chauffeurs",
    description:
      "Only senior chauffeurs with 1,200+ professional hours, hospitality training, and multilingual capability.",
  },
  {
    title: "Intelligent monitoring",
    description:
      "Live flight and traffic monitoring keeps your itinerary synchronized with the realities on the ground.",
  },
  {
    title: "In-ride indulgence",
    description:
      "Cold towels, connected tablets, curated playlists, still and sparkling waters, and preferred daily press.",
  },
  {
    title: "Executive security",
    description:
      "Discreet close-protection partners available on request with advance credentialing and route sweeps.",
  },
  {
    title: "Transparent billing",
    description:
      "Flat-rate confirmations with digital receipts, corporate profiles, and consolidated monthly statements.",
  },
];

const fleet = [
  {
    title: "Mercedes-Maybach S 680",
    subtitle: "Sanctuary sedan",
    description:
      "For founders, principals, and state guests who expect the quietest ride in the city. Fully reclining, massaging rear seating with climate pairings tuned to each guest.",
    amenities: [
      "In-seat champagne console",
      "Burmester 4D surround audio",
      "Heated and ventilated ottomans",
    ],
  },
  {
    title: "Range Rover Autobiography LWB",
    subtitle: "Command SUV",
    description:
      "Our most popular airport transfer. Elevated sight lines, signature Meridian sound, and long-wheelbase comfort for taller guests with multiple luggage pieces.",
    amenities: [
      "Executive rear seating package",
      "Onboard Wi-Fi 5G hotspot",
      "Refrigerated rear center console",
    ],
  },
  {
    title: "Mercedes Sprinter Luxe 144",
    subtitle: "Boardroom on wheels",
    description:
      "Preferred for roadshows and leadership teams. Stand-up cabin height with bespoke captain chairs, meeting table, and privacy partitions with integrated display.",
    amenities: [
      "Conference-class power & HDMI",
      "Acoustic privacy glass",
      "Dedicated attendant available",
    ],
  },
];

const experiences = [
  {
    title: "Reserve in under five minutes",
    description:
      "Submit your itinerary with at least four hours notice. Corporate profiles autofill traveler preferences, payment methods, and usual pickup logistics.",
  },
  {
    title: "Concierge confirmation",
    description:
      "Your concierge validates routing, aligns with airport operations, and allocates a chauffeur whose profile matches the traveler's preferences.",
  },
  {
    title: "Day-of intelligence",
    description:
      "Smart tracking synchronizes driver arrival with live flight, traffic, and hotel updates. Travelers receive discreet status links via SMS or WhatsApp.",
  },
  {
    title: "Post-ride follow through",
    description:
      "Digital receipts, detailed route logs, and satisfaction checks are delivered immediately. Adjustments apply automatically to future reservations.",
  },
];

const testimonials = [
  {
    quote:
      "ChronoLux is the only team I trust with board-level travel. They think like aviation pros, not car dispatchers, and anticipate every pivot.",
    name: "Elena Varga",
    role: "Chief of Staff, Zephyr Capital",
  },
  {
    quote:
      "We manage seven high-net clients with them. Every reservation is immaculate — from route briefings to preferred sparkling water and playlists.",
    name: "Marcus R.",
    role: "Lifestyle Director, Private Family Office",
  },
  {
    quote:
      "No other service integrates this smoothly with our flight desk. When a jet departs early, the chauffeur is there without us ever calling.",
    name: "Jocelyn Wright",
    role: "Director of Aviation, Skylane Jets",
  },
];

const faqs = [
  {
    question: "Why do you require four hours notice?",
    answer:
      "Our model revolves around meticulous planning: pairing the correct chauffeur, readying the requested vehicle configuration, and performing route and security sweeps. Four hours gives our team the runway to deliver flawlessly.",
  },
  {
    question: "Can I schedule recurring itineraries?",
    answer:
      "Absolutely. Corporate and family offices rely on us for recurring airport transfers, recurring school pickups, and roadshows. Your concierge builds templates that can be activated with a single message.",
  },
  {
    question: "Do you service outside major metros?",
    answer:
      "Yes. We operate in 18 primary cities, but we regularly stage vehicles to secondary destinations, private estates, and resorts with sufficient notice.",
  },
  {
    question: "How are chauffeurs vetted?",
    answer:
      "Every chauffeur is background checked, hospitality trained, and road-tested quarterly. We maintain strict NDAs and review client feedback after every journey.",
  },
];

export default function Home() {
  return (
    <div className="bg-[#09090f] text-white">
      <header className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,214,150,0.2),_transparent_60%)]" />
          <div className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(circle_at_top_right,_rgba(19,96,222,0.25),_transparent_55%)]" />
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 pb-20 pt-10 md:px-8 lg:px-12 lg:pb-24">
          <nav className="flex items-center justify-between rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <span className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-200">
              ChronoLux
            </span>
            <div className="hidden items-center gap-8 text-sm text-white/70 md:flex">
              <Link href="#fleet" className="transition hover:text-white">
                Fleet
              </Link>
              <Link href="#experience" className="transition hover:text-white">
                Experience
              </Link>
              <Link href="#book" className="transition hover:text-white">
                Reserve
              </Link>
            </div>
            <Link
              href="#book"
              className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-amber-200"
            >
              Book now
            </Link>
          </nav>

          <div className="grid gap-16 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                  Advance luxury travel
                </p>
                <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
                  Command chauffeured rides, scheduled exactly four hours ahead.
                </h1>
                <p className="text-lg text-white/70 md:text-xl">
                  ChronoLux orchestrates ultra-premium ground transport for
                  executives, principals, and family offices. Every itinerary is
                  curated by humans, powered by live intelligence, and executed
                  by chauffeurs who treat discretion as doctrine.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
                    Guaranteed lead time
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    All rides are confirmed with a minimum of four hours notice.
                    This window lets us stage the requested vehicle, coordinate
                    security, and brief your chauffeur in detail.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
                    Seamless operations
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    Integrations with private aviation, hotels, and EA desks keep
                    every stakeholder informed without group chats or manual
                    updates.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href="#experience"
                  className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:border-amber-300 hover:text-amber-200"
                >
                  See how it works
                </Link>
                <span className="text-white/60">
                  <strong className="text-white">24/7 concierge desk</strong> ·
                  NYC · LA · London · Dubai
                </span>
              </div>
            </div>

            <BookingForm />
          </div>
        </div>
      </header>

      <section className="border-y border-white/5 bg-[#0f101b]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4 md:px-8 lg:px-12">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <p className="text-3xl font-semibold text-white md:text-4xl">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-5 py-20 md:px-8 lg:px-12 lg:py-24">
        <section id="services" className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
              Service pillars
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Luxury tailored around deliberate journeys.
            </h2>
            <p className="text-base text-white/70 md:text-lg">
              Our transport architecture is built for teams that plan ahead.
              Every part of the ChronoLux flow is optimized for premium riders
              who demand precision, privacy, and indulgence.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <span className="h-1 w-10 rounded-full bg-amber-300" />
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-sm text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="fleet" className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
              Signature fleet
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Vehicles curated for rarefied travel moments.
            </h2>
            <p className="text-base text-white/70 md:text-lg">
              Every vehicle is under five years old, meticulously detailed
              between journeys, and equipped with personalization profiles tied
              to our guests.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {fleet.map((vehicle) => (
              <article
                key={vehicle.title}
                className="flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-6"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold text-white">
                    {vehicle.title}
                  </h3>
                  <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                    {vehicle.subtitle}
                  </p>
                </div>
                <p className="text-sm text-white/70">{vehicle.description}</p>
                <ul className="space-y-2 text-sm text-white/70">
                  {vehicle.amenities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <span className="mt-1 h-2 w-2 rounded-full bg-amber-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
              The ChronoLux method
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Our concierges choreograph every detail before wheels roll.
            </h2>
            <p className="text-base text-white/70 md:text-lg">
              Luxury ground travel should feel as orchestrated as a private
              flight. With advance lead times, we turn your preferences into a
              seamless sequence.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {experiences.map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 text-sm font-semibold text-zinc-900">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
                <p className="text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
              Trusted by insiders
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Principals, aviation teams, and chiefs of staff rely on us.
            </h2>
            <p className="text-base text-white/70 md:text-lg">
              We partner with those who value calm arrivals. Our concierge team
              liaises directly with your ecosystem so every engagement feels
              choreographed.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <blockquote className="text-sm text-white/80">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                    {testimonial.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="faq" className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
              FAQs
            </p>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Clarity before the chauffeur arrives.
            </h2>
            <p className="text-base text-white/70 md:text-lg">
              Everything about our model is designed for predictability. These
              are the answers planners return to most.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition"
              >
                <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-white">
                  <span>{item.question}</span>
                  <span className="text-sm text-white/50 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-white/70">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <section className="border-t border-white/5 bg-[#0d0e16]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 text-center md:px-8 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
            Reserve now
          </p>
          <h2 className="text-3xl font-semibold md:text-4xl">
            Your next chauffeur awaits with a four-hour runway.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/70 md:text-lg">
            Submit your itinerary and our concierge desk will confirm your
            driver, vehicle, and preferences in under fifteen minutes. Precision
            thrives on preparation—let’s plan your next arrival.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <Link
              href="#book"
              className="rounded-full bg-amber-300 px-8 py-3 text-base font-semibold text-zinc-900 transition hover:bg-amber-200"
            >
              Start reservation
            </Link>
            <a
              href="tel:+12125550100"
              className="text-sm text-white/70 transition hover:text-white"
            >
              Call concierge · +1 (212) 555 0100
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              ChronoLux Chauffeured
            </span>
            <p className="mt-2">
              Luxury ground transport curated exclusively with advance notice.
            </p>
          </div>
          <div className="flex gap-6">
            <Link href="#services" className="transition hover:text-white">
              Services
            </Link>
            <Link href="#fleet" className="transition hover:text-white">
              Fleet
            </Link>
            <Link href="#faq" className="transition hover:text-white">
              FAQs
            </Link>
          </div>
          <p>© {new Date().getFullYear()} ChronoLux. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
