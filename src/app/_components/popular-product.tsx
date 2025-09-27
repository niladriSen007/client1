"use client"

import Image from "next/image"
import { useState } from "react"
import {
  Sparkles,
  Waves,
  BatteryCharging,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react"

const detailHighlights = [
  {
    title: "Spatial audio",
    description: "Immersive 360° surround with adaptive head tracking",
    icon: Sparkles,
  },
  {
    title: "Active noise cancel",
    description: "Silence distractions with dual beamforming mics",
    icon: Waves,
  },
  {
    title: "Rapid recharge",
    description: "10 min boost = 6 hrs playback via USB-C",
    icon: BatteryCharging,
  },
]

const specHighlights = [
  { label: "Battery", value: "36 hrs (w/ case)" },
  { label: "Latency", value: "28 ms low-lag" },
  { label: "Codec", value: "LDAC + AAC" },
  { label: "Resistance", value: "IPX6 splash-proof" },
]

const quickMetrics = [
  { label: "Rating", value: "4.9", icon: Star },
  { label: "Orders", value: "1.2K+", icon: Sparkles },
  { label: "Charge", value: "Fast", icon: Zap },
]

const PopularProduct = () => {
  const [activeView, setActiveView] = useState<"details" | "specs">("details")

  const renderDetails = () => (
    <ul className="space-y-4">
      {detailHighlights.map(({ title, description, icon: Icon }) => (
        <li
          key={title}
          className="group flex items-start gap-3 rounded-2xl border border-white/40 bg-white/60 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-emerald-200 hover:bg-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <p className="text-xs text-slate-500">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  )

  const renderSpecs = () => (
    <div className="grid grid-cols-2 gap-3 text-sm">
      {specHighlights.map((spec) => (
        <div
          key={spec.label}
          className="flex flex-col gap-1 rounded-2xl border border-white/50 bg-white/70 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-slate-200 hover:bg-white"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">
            {spec.label}
          </span>
          <span className="text-sm font-semibold text-slate-900">{spec.value}</span>
        </div>
      ))}
    </div>
  )

  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/60 bg-gradient-to-br from-[#f9fbff] via-white to-[#eef6ff] shadow-[0_35px_80px_-45px_rgba(22,63,118,0.4)]">
      <div className="absolute -left-12 top-8 h-32 w-32 rounded-full bg-emerald-200/80 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-[#ffdada]/80 blur-3xl" />

      <div className="relative flex flex-col gap-10 p-8 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/80 px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-emerald-500">
                flagship drop
              </span>
              <h3 className="text-3xl font-semibold tracking-tight text-slate-900">
                New Gen X-Bud
              </h3>
            </div>
            <div className="hidden rounded-3xl border border-white/60 bg-white/60 p-3 backdrop-blur lg:flex">
              <div className="flex flex-col gap-2 text-xs text-slate-500">
                {quickMetrics.map(({ label, value, icon: Icon }) => (
                  <span key={label} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-400" />
                    <span className="font-semibold text-slate-800">{value}</span>
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-white/60 bg-white/70 p-1 text-sm font-medium text-slate-600 shadow-sm w-fit">
            {["details", "specs"].map((view) => (
              <button
                key={view}
                onClick={() => setActiveView(view as "details" | "specs")}
                className={`rounded-full px-4 py-2 transition ${
                  activeView === view
                    ? "bg-slate-900 text-white shadow"
                    : "hover:bg-white"
                }`}
              >
                {view === "details" ? "Experience" : "Specifications"}
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur">
            {activeView === "details" ? renderDetails() : renderSpecs()}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
              Add to cart
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:bg-white/30">
                +
              </span>
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white">
              Try a demo
            </button>
            <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Free worldwide shipping
            </span>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative flex items-center justify-center">
            <span className="absolute inset-[-70px] hidden rounded-[48px] bg-white/70 blur-2xl lg:block" />
            <span className="absolute -left-24 top-8 h-16 w-16 rounded-full bg-emerald-200 shadow-lg" />
            <span className="absolute right-12 top-0 h-8 w-8 rounded-full bg-slate-900/80" />
            <span className="absolute bottom-6 right-6 h-4 w-4 rounded-full bg-emerald-400" />
            <div className="relative flex h-[360px] w-[360px] items-center justify-center rounded-[38%] border border-white/50 bg-gradient-to-br from-white via-[#f7fbff] to-[#e9f4ff] shadow-[0_45px_80px_-40px_rgba(18,52,94,0.35)]">
              <Image
                alt="earbuds"
                src={"/products/earbuds.png"}
                key="earbuds"
                className="h-[260px] w-[260px] object-contain drop-shadow-[0_30px_50px_rgba(14,50,105,0.35)]"
                width={480}
                height={480}
                priority
              />
              <div className="absolute -bottom-10 flex items-center gap-3 rounded-full border border-white/60 bg-white/80 px-5 py-2 text-xs font-semibold text-slate-600 shadow-md backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                2-year warranty included
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default PopularProduct