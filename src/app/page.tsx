import Carousel from "@/components/shared/carousel"
import { Flame, Sparkles } from "lucide-react"
import ColorBox from "./_components/color-box"
import PopularProduct from "./_components/popular-product"

const dropHighlights = [
  {
    title: "Fresh drops weekly",
    description: "Handpicked collabs and exclusive colorways going live soon.",
    icon: Flame,
  },
  {
    title: "Members get first dibs",
    description: "Reserve access opens 12 hours before the public release.",
    icon: Sparkles,
  }
]

const page = () => {
  return (
    <div className="grid grid-cols-1 max-w-7xl mx-auto gap-8 p-4 lg:gap-8">
      <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-stretch">
        <div className="flex-1">
          <Carousel />
        </div>
        <aside className="w-full lg:max-w-sm">
          <div className="relative h-full overflow-hidden rounded-[32px] border border-white/60 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#312e81] p-6 text-white shadow-[0_40px_80px_-45px_rgba(15,30,70,0.65)]">
            <span className="pointer-events-none absolute -left-14 top-8 h-24 w-24 rounded-full bg-emerald-400/50 blur-3xl" />
            <span className="pointer-events-none absolute -right-16 bottom-8 h-28 w-28 rounded-full bg-sky-400/40 blur-3xl" />

            <div className="relative flex h-full flex-col gap-6">
              <header className="space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-slate-200">
                  upcoming drop
                </span>
                <h3 className="text-2xl font-semibold leading-tight">Stay ahead of the next release</h3>
                <p className="text-sm text-slate-200/80">
                  Track the most anticipated launches and lock in your reminder before they sell out.
                </p>
              </header>

              <div className="space-y-4">
                {dropHighlights.map(({ title, description, icon: Icon }) => (
                  <div
                    key={title}
                    className="group flex items-start gap-3 rounded-2xl border border-white/20 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-white/40 hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white group-hover:text-slate-900">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="text-xs text-slate-100/80">{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 text-xs uppercase tracking-[0.35em] text-slate-200">
                <div className="flex items-center gap-3 text-[0.7rem]">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
                  Next drop in
                  <span className="rounded-full bg-white/20 px-2 py-1 text-[0.65rem] font-semibold text-white">02h 45m</span>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-[0.65rem] font-semibold text-white transition hover:-translate-y-1 hover:border-white hover:bg-white/10">
                  Get notified
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <div className="flex w-full flex-col gap-6">
        <ColorBox />
        <PopularProduct />
      </div>
    </div>
  )
}
export default page