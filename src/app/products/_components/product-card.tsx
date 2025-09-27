"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, ChevronDown, Heart, ShoppingCart } from "lucide-react"

import { cn } from "@/lib/utils"
import type { ProductType } from "../_types"

const ProductCard = ({ product }: { product: ProductType }) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  })
  const [isFavorite, setIsFavorite] = useState(false)

  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color"
    value: string
  }) => {
    setProductTypes((prev) => ({
      ...prev,
      [type]: value,
    }))
  }

  /* const ratingScore = useMemo(() => {
    const base = product.name.length % 4
    return (4.5 + base * 0.1).toFixed(1)
  }, [product.name.length])

  const reviewCount = useMemo(() => 180 + (product.shortDescription.length % 4) * 24, [
    product.shortDescription.length,
  ]) */

  const imageVariants = useMemo(() => Object.values(product.images), [product.images])
  const currentImage = useMemo(() => {
    return (
      product.images[productTypes.color] ??
      product.images[product.colors[0]] ??
      imageVariants[0]
    )
  }, [imageVariants, product.colors, product.images, productTypes.color])

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[24px] border border-slate-200/70 bg-white shadow-[0_25px_70px_-50px_rgba(15,23,42,0.55)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_90px_-55px_rgba(15,23,42,0.65)]">
      <div className="relative aspect-[4/5]">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/0 via-slate-900/20 to-slate-900/40 opacity-0 transition group-hover:opacity-100" />
        {currentImage && (
          <Image
            src={currentImage}
            alt={product.name}
            fill
            priority={false}
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-80" />
        {/* <div className="absolute left-3 top-3 flex flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/70 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-slate-900 shadow">
            <Sparkles className="h-3 w-3" />
            New drop
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/80 px-3 py-1 text-[0.6rem] font-semibold text-slate-900 shadow">
            <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
            {ratingScore} · {reviewCount}+ reviews
          </span>
        </div> */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setIsFavorite((prev) => !prev)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/20 text-white shadow transition backdrop-blur",
              isFavorite ? "bg-rose-500/80 text-white border-rose-400/60" : "hover:bg-white/40",
            )}
            aria-label={isFavorite ? "Remove from wishlist" : "Save to wishlist"}
          >
            <Heart className={cn("h-4 w-4", isFavorite ? "fill-white" : "text-black")} />
          </button>
          {/* <Link
            href={`/products/${product.id}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/20 text-white shadow transition backdrop-blur hover:bg-white/40"
            aria-label="Quick view"
          >
            <Eye className="h-4 w-4" />
          </Link> */}
        </div>
      </div>

      <div className="relative flex flex-col gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">{product.name?.slice(0, 15)}...</h3>
            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-slate-600">
              {productTypes.size.toUpperCase()}
            </span>
          </div>
          <p className="line-clamp-2 text-xs text-slate-500">{product.shortDescription?.slice(0, 60)}...</p>
        </div>

        <div className="grid gap-4 rounded-[20px] border border-slate-100 bg-slate-50/70 px-6 py-2">
          <div className="flex flex-col gap-2 text-xs md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
              <span>Size</span>
            </div>
            <div className="relative w-full md:w-[140px]">
              <select
                value={productTypes.size}
                onChange={(event) =>
                  handleProductType({ type: "size", value: event.target.value })
                }
                name="size"
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm font-medium text-slate-700 transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                {product.sizes.map((size) => (
                  <option key={size} value={size} className="text-slate-700 rounded-xl cursor-pointer">
                    {size.toUpperCase()}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
              Color
            </span>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const isActive = productTypes.color === color
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleProductType({ type: "color", value: color })}
                    className={cn(
                      "relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 transition",
                      isActive ? "scale-105 border-slate-900 shadow-md" : "hover:scale-105",
                    )}
                    style={{ background: color }}
                    aria-label={`Select color ${color}`}
                  >
                    {isActive && (
                      <span className="absolute -bottom-1.5 flex items-center gap-1 rounded-full bg-slate-900 px-1.5 py-0.5 text-[0.55rem] font-semibold text-white">
                        <Check className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:justify-between">
          <div className="flex items-baseline gap-2">
            <p className="text-xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
         
          </div>
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-1 hover:bg-slate-800"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to cart
            </button>
            <Link
              href={`/products/${product.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-slate-300 hover:text-slate-900"
            >
              Explore details
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard