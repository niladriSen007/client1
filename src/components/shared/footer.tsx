"use client"

import { FormEvent, useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Twitter,
} from "lucide-react"

const navSections = [
  {
    title: "Shop",
    links: [
      { label: "New Releases", href: "/collections/new" },
      { label: "Best Sellers", href: "/collections/best" },
      { label: "Limited Edition", href: "/collections/limited" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Track Order", href: "/support/track" },
      { label: "Warranty", href: "/support/warranty" },
      { label: "FAQ", href: "/support/faq" },
      { label: "Returns", href: "/support/returns" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company/about" },
      { label: "Sustainability", href: "/company/sustainability" },
      { label: "Partnerships", href: "/company/partners" },
      { label: "Press", href: "/company/press" },
    ],
  },
] as const

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
]

const serviceHighlights = [
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Protected payments and buyer coverage",
  },
  {
    icon: Sparkles,
    title: "Curated drops",
    description: "Weekly capsules from global creators",
  },
  {
    icon: PhoneCall,
    title: "24/7 stylists",
    description: "Instant chat with product experts",
  },
]

const Footer = () => {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const message = useMemo(() => {
    if (status === "success") {
      return "Thanks for joining the Insider list!"
    }
    if (status === "error") {
      return "Enter a valid email to join our drops."
    }
    return ""
  }, [status])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const isValid = /\S+@\S+\.\S+/.test(email)

    if (!isValid) {
      setStatus("error")
      return
    }

    setStatus("success")
    setEmail("")
  }

  return (
    <footer className="relative mt-20 overflow-hidden rounded-t-[40px] border border-slate-100 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <span className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-32 left-6 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold tracking-[0.35em] text-white/70">
                <Sparkles className="h-3.5 w-3.5" />
                INSIDER ACCESS
              </p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Stay ahead of the next drop
              </h3>
              <p className="mt-3 max-w-xl text-sm text-slate-300">
                Subscribe for curated product capsules, early access alerts, and styling tips from our creative team.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-3 rounded-[26px] border border-white/10 bg-white/10 p-3 shadow-[0_25px_70px_-50px_rgba(15,118,110,0.8)] backdrop-blur"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                  <input
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      setStatus("idle")
                    }}
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="h-12 w-full rounded-2xl border border-white/0 bg-white/10 pl-11 pr-4 text-sm text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-300/60"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-300"
                >
                  Join the list
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
              <p
                aria-live="polite"
                className={`text-xs font-medium ${
                  status === "error" ? "text-rose-300" : "text-emerald-200"
                }`}
              >
                {message}
              </p>
            </form>
          </div>

          <div className="grid content-start gap-5 rounded-[28px] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/90 text-slate-950">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/50">Flagship studio</p>
                <p className="text-sm font-semibold text-white">Brooklyn, NY · Open late</p>
              </div>
            </div>
            <p className="text-sm text-slate-200/80">
              Swing by the Atelier for drop previews, full fit styling, and same-day pickup on curated sets.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-white/80">
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">Mon–Sat · 10am – 8pm</span>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">Concierge +1 (212) 555-0109</span>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10">
              Book a stylist session
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-lg font-semibold text-white">Pulse.</span>
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.35em] text-white/60">
                EST. 2024
              </span>
            </div>
            <p className="max-w-md text-sm text-slate-300">
              Pulse connects you with emerging designers and premium audio accessories that match your rhythm. Crafted for creators, collectors, and the style obsessed.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {serviceHighlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 transition hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
                >
                  <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-300/80">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {navSections.map(({ title, links }) => (
              <div key={title} className="flex flex-col gap-4">
                <p className="text-xs uppercase tracking-[0.35em] text-white/50">{title}</p>
                <ul className="flex flex-col gap-2 text-sm text-slate-200">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 rounded-full px-2 py-1 transition hover:-translate-y-0.5 hover:text-white"
                      >
                        <span className="h-1 w-1 rounded-full bg-white/40" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
            <span>© {new Date().getFullYear()} Pulse Collective</span>
            <span className="hidden h-1 w-1 rounded-full bg-white/25 lg:inline-block" />
            <Link href="/legal/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span className="hidden h-1 w-1 rounded-full bg-white/25 lg:inline-block" />
            <Link href="/legal/terms" className="hover:text-white">
              Terms
            </Link>
            <span className="hidden h-1 w-1 rounded-full bg-white/25 lg:inline-block" />
            <Link href="/legal/accessibility" className="hover:text-white">
              Accessibility
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15"
                target="_blank"
                rel="noreferrer"
              >
                <Icon className="h-4 w-4" />
              </Link>
              ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer