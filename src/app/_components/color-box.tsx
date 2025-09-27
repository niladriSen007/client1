"use client"

import { useEffect, useMemo, useState } from "react"
import {
	Palette,
	Droplets,
	Check,
	SunMedium,
	MoonStar,
	Copy,
} from "lucide-react"

const paletteOptions = [
	{
		name: "Sunset Ember",
		hex: "#FF5733",
		accent: "#FFC371",
		mood: "Bold & energetic",
	},
	{
		name: "Verdant Glow",
		hex: "#33FF57",
		accent: "#7CFFBE",
		mood: "Fresh & calming",
	},
	{
		name: "Sapphire Pulse",
		hex: "#3357FF",
		accent: "#76A9FF",
		mood: "Minimal & confident",
	},
	{
		name: "Neon Orchid",
		hex: "#F333FF",
		accent: "#FF99FF",
		mood: "Playful & expressive",
	},
	{
		name: "Aqua Mist",
		hex: "#33FFF5",
		accent: "#8CFFF7",
		mood: "Soft & futuristic",
	},
] as const

type PaletteOption = (typeof paletteOptions)[number]
type PreviewMode = "light" | "dark"

const hexToRgb = (hex: string): [number, number, number] => {
	const normalized = hex.replace("#", "")
	const value =
		normalized.length === 3
			? normalized
					.split("")
					.map((char) => char + char)
					.join("")
			: normalized
	const num = parseInt(value, 16)
	return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

const rgbToHex = (r: number, g: number, b: number) =>
	`#${[r, g, b]
		.map((channel) => {
			const clamped = Math.max(0, Math.min(255, Math.round(channel)))
			return clamped.toString(16).padStart(2, "0")
		})
		.join("")}`

const mixColor = (base: string, target: string, weight: number) => {
	const [r1, g1, b1] = hexToRgb(base)
	const [r2, g2, b2] = hexToRgb(target)
	const w = Math.max(0, Math.min(1, weight))
	return rgbToHex(
		r1 * (1 - w) + r2 * w,
		g1 * (1 - w) + g2 * w,
		b1 * (1 - w) + b2 * w,
	)
}

const buildPreviewTheme = (color: PaletteOption, mode: PreviewMode) => {
	const surface = mode === "light"
		? mixColor(color.hex, "#ffffff", 0.75)
		: mixColor(color.hex, "#0f172a", 0.65)
	const elevated = mode === "light"
		? mixColor(color.accent, "#ffffff", 0.6)
		: mixColor(color.accent, "#020617", 0.5)
	const outline = mode === "light"
		? mixColor(color.hex, "#1f2937", 0.35)
		: mixColor(color.hex, "#e2e8f0", 0.6)
	const text = mode === "light" ? "#0f172a" : "#f8fafc"
	const muted = mode === "light"
		? mixColor(color.accent, "#ffffff", 0.85)
		: mixColor(color.hex, "#020617", 0.8)

	return { surface, elevated, outline, text, muted }
}

const previewModes: { value: PreviewMode; label: string; icon: typeof SunMedium }[] = [
	{ value: "light", label: "Light view", icon: SunMedium },
	{ value: "dark", label: "Dark view", icon: MoonStar },
]

const ColorBox = () => {
	const [activeColor, setActiveColor] = useState<PaletteOption>(paletteOptions[0])
	const [previewMode, setPreviewMode] = useState<PreviewMode>("light")
	const [copiedValue, setCopiedValue] = useState<string | null>(null)

	const previewTheme = useMemo(
		() => buildPreviewTheme(activeColor, previewMode),
		[activeColor, previewMode],
	)

	const swatches = useMemo(
		() => [
			{ label: "Primary", value: activeColor.hex },
			{ label: "Accent", value: activeColor.accent },
			{ label: "Surface", value: previewTheme.surface },
			{ label: "Outline", value: previewTheme.outline },
		],
		[activeColor.hex, activeColor.accent, previewTheme.surface, previewTheme.outline],
	)

	useEffect(() => {
		if (!copiedValue) return
		const timeout = window.setTimeout(() => setCopiedValue(null), 1800)
		return () => window.clearTimeout(timeout)
	}, [copiedValue])

	const handleCopy = async (value: string) => {
		if (typeof navigator === "undefined" || !navigator.clipboard) return
		try {
			await navigator.clipboard.writeText(value)
			setCopiedValue(value)
		} catch (error) {
			console.error("Failed to copy", error)
		}
	}

	return (
		<section className="relative overflow-hidden rounded-[32px] border border-white/70 bg-gradient-to-br from-[#fcfdff] via-white to-[#f4f8ff] p-6 shadow-[0_30px_60px_-45px_rgba(28,63,124,0.35)]">
			<span className="pointer-events-none absolute -left-10 top-6 h-24 w-24 rounded-full bg-emerald-200/70 blur-3xl" />
			<span className="pointer-events-none absolute -right-8 bottom-0 h-28 w-28 rounded-full bg-sky-200/70 blur-3xl" />

			<div className="relative flex flex-col gap-6">
				<header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
							<Palette className="h-5 w-5" />
						</span>
						<div>
							<h4 className="text-xl font-semibold text-slate-900">Popular Colors</h4>
							<p className="text-xs uppercase tracking-[0.35em] text-slate-400">
								Tap to preview
							</p>
						</div>
					</div>
					<button className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white md:inline-flex">
						Save palette
					</button>
				</header>

				<div className="flex flex-wrap items-center justify-between gap-3">
					<div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 text-xs font-semibold text-slate-500 shadow-sm">
						{previewModes.map(({ value, label, icon: Icon }) => {
							const active = previewMode === value
							return (
								<button
									key={value}
									type="button"
									onClick={() => setPreviewMode(value)}
									aria-pressed={active}
									className={`flex items-center gap-2 rounded-full px-4 py-2 transition ${
										active ? "bg-slate-900 text-white shadow" : "hover:bg-white"
									}`}
								>
									<Icon className="h-4 w-4" />
									{label}
								</button>
							)
						})}
					</div>
					<p className="text-xs text-slate-500">
						Preview the collection in your preferred interface mode.
					</p>
				</div>

				<div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
					<div
						className="group relative overflow-hidden rounded-[28px] border border-white/60 p-6 shadow-inner transition"
						style={{
							background: `linear-gradient(135deg, ${activeColor.hex} 0%, ${activeColor.accent} 100%)`,
						}}
					>
						<div className="absolute inset-0 bg-black/10 opacity-0 transition group-hover:opacity-10" />
						<div className="relative flex flex-col gap-4 text-white">
							<span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/80">
								<Droplets className="h-4 w-4" />
								Selected hue
							</span>
							<h5 className="text-2xl font-semibold tracking-tight">{activeColor.name}</h5>
							<div className="flex items-center gap-6 text-sm">
								<span className="flex flex-col text-white/90">
									<span className="text-xs uppercase tracking-[0.35em]">Hex</span>
									<span className="text-lg font-semibold">{activeColor.hex}</span>
								</span>
								<span className="flex flex-col text-white/90">
									<span className="text-xs uppercase tracking-[0.35em]">Mood</span>
									<span className="text-sm font-semibold">{activeColor.mood}</span>
								</span>
							</div>
							<div className="mt-4 flex items-center gap-2 text-xs text-white/80">
								<span className="inline-flex h-2 w-2 rounded-full bg-white/70 animate-pulse" />
								On-trend across streetwear & premium collections
							</div>

							<div
								className="mt-6 flex flex-col gap-4 rounded-[24px] border border-white/30 bg-white/15 p-5 shadow-lg"
								style={{ color: previewTheme.text }}
							>
								<span className="text-[0.65rem] uppercase tracking-[0.4em] text-white/60">
									Live interface preview
								</span>
								<div
									className={`rounded-[20px] border p-5 transition`}
									style={{
										background: previewTheme.surface,
										borderColor: previewTheme.outline,
										color: previewTheme.text,
									}}
								>
									<div className="flex items-center justify-between">
										<div>
											<p className="text-xs uppercase tracking-[0.4em]" style={{ color: previewTheme.muted }}>
												Collection drop
											</p>
											<h6 className="text-lg font-semibold">{activeColor.name}</h6>
										</div>
										<span
											className="rounded-full px-3 py-1 text-[0.65rem] font-semibold"
											style={{
												background: activeColor.accent,
												color: mixColor(activeColor.accent, previewTheme.text, 0.8),
											}}
										>
											Trending
										</span>
									</div>
									<div className="mt-6 flex items-center gap-3">
										<button
											type="button"
											className="rounded-full px-4 py-2 text-xs font-semibold shadow"
											style={{
												background: activeColor.hex,
												color: mixColor(activeColor.hex, previewTheme.text, 0.82),
											}}
										>
											Primary CTA
										</button>
										<button
											type="button"
											className="rounded-full border px-4 py-2 text-xs font-semibold"
											style={{
												borderColor: previewTheme.outline,
												color: previewTheme.text,
											}}
										>
											Secondary
										</button>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="flex flex-col gap-5">
						<div className="flex flex-wrap gap-4">
							{paletteOptions.map((option) => {
								const isSelected = activeColor.hex === option.hex
								return (
									<button
										key={option.hex}
										aria-pressed={isSelected}
										onClick={() => setActiveColor(option)}
										onFocus={() => setActiveColor(option)}
										onMouseEnter={() => setActiveColor(option)}
										title={`${option.name} (${option.hex})`}
										className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300 ${
											isSelected
												? "scale-110 border-white/80 shadow-xl"
											: "border-white/40 shadow-sm hover:scale-105"
										}`}
										style={{
											background: `radial-gradient(circle at 35% 35%, ${option.accent} 0%, ${option.hex} 75%)`,
										}}
									>
										{isSelected && (
											<span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow">
												<Check className="h-4 w-4" />
											</span>
										)}
									</button>
								)
							})}
						</div>

						<div className="grid gap-3 text-sm">
							{swatches.map((swatch) => (
								<div
									key={swatch.label}
									className="flex items-center justify-between rounded-2xl border border-slate-100/70 bg-white/70 p-3 shadow-sm backdrop-blur"
								>
									<div className="flex items-center gap-3">
										<span
											className="h-8 w-8 rounded-full border border-white shadow"
											style={{ background: swatch.value }}
										/>
										<div>
											<p className="text-xs uppercase tracking-[0.35em] text-slate-400">
												{swatch.label}
											</p>
											<p className="font-semibold text-slate-900">{swatch.value}</p>
										</div>
									</div>
									<button
										type="button"
										onClick={() => handleCopy(swatch.value)}
										className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-[0.65rem] font-semibold text-slate-500 transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white"
									>
										<Copy className="h-3.5 w-3.5" />
										Copy
									</button>
								</div>
							))}
						</div>

						<div className="rounded-3xl border border-white/60 bg-white/70 p-4 text-sm text-slate-600 shadow-sm backdrop-blur">
							<p>
								{activeColor.name} pairs beautifully with neutral bases, delivering a
								<span className="font-semibold text-slate-900"> {activeColor.mood.toLowerCase()}</span>
								 energy to your setup.
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-3">
							<button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow transition hover:-translate-y-1 hover:shadow-lg">
								Apply palette
							</button>
							<button
								type="button"
								onClick={() => handleCopy(activeColor.hex)}
								className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:-translate-y-1 hover:border-slate-300 hover:bg-white"
							>
								<Copy className="h-3.5 w-3.5" />
								{copiedValue === activeColor.hex ? "Copied!" : "Copy HEX"}
							</button>
							<span className="text-[0.65rem] uppercase tracking-[0.35em] text-slate-400">
								Sync across teams instantly
							</span>
						</div>
						<div aria-live="polite" className="sr-only">
							{copiedValue ? `${copiedValue} copied to clipboard` : ""}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
export default ColorBox