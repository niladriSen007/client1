"use client"

import Image from "next/image";
import { useState } from "react";
import {
  Music2,
  ArrowUpRight,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Button } from "../ui/button";
import { redirect } from "next/navigation";

const images = [
  {
    id: 1,
    src: "/products/headphones.png",
    alt: "image 1",
    title: "Music Is Love",
    desc: "Clear Sound",
    summary: "Making your music experience better"
  },
  {
    id: 2,
    src: "/products/6g.png",
    alt: "image 2",
    title: "Sneaker is Life",
    desc: "Built for Comfort",
    summary: "Your feet deserve the best"
  },
  {
    id: 3,
    src: "/products/5o.png",
    alt: "image 3",
    title: "Hoodie Lover",
    desc: "Crafted for Comfort",
    summary: "Your upper body deserves the best"
  },
]

const Carousel = () => {

  const [currIndex, setCurrIndex] = useState(0);
  const currImage = images[currIndex];
  const progress = ((currIndex + 1) / images.length) * 100;

  return (
    <section className="relative w-full overflow-hidden rounded-[32px] border border-white/70 bg-gradient-to-br from-[#eef4ff] via-white to-[#f4fbff] p-10 shadow-[0_40px_80px_-40px_rgba(15,40,90,0.45)] transition-transform duration-500 ">
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute -top-16 left-10 h-40 w-40 rounded-full bg-[#d9e7ff] opacity-60 blur-3xl" />
        <span className="absolute bottom-16 right-12 h-24 w-24 rounded-full bg-[#d8ffe8] opacity-80 blur-2xl" />
        <span className="absolute -bottom-12 left-1/4 h-24 w-24 rounded-full bg-[#e5dbff] opacity-70 blur-2xl" />
      </div>

      <div className="pointer-events-none absolute top-8 right-8 z-20 hidden items-center gap-3 rounded-full border border-white/40 bg-white/70 px-5 py-2 text-xs font-semibold text-gray-700 shadow-lg backdrop-blur-lg lg:flex">
        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="uppercase tracking-[0.35em] text-gray-400">Now playing</span>
        <span className="text-sm font-bold text-gray-800">{currIndex + 1}/{images.length}</span>
      </div>

      <div className="relative z-10 flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-8 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gray-500 shadow-sm backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
            <Music2 className="h-4 w-4 text-emerald-400" />
            curated drops
          </div>

          <div className="space-y-6">
            <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl lg:text-[3.8rem]">
              <span className="inline bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                {currImage.title}
              </span>
            </h1>
            <div className="flex flex-col gap-3 text-gray-600 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-3 text-3xl font-semibold text-gray-300">
                <span className="text-6xl font-light text-gray-300">
                  {currIndex + 1 < 10 ? `0${currIndex + 1}` : currIndex + 1}
                </span>
                <span className="hidden h-px w-24 bg-gradient-to-r from-gray-300 via-gray-200 to-transparent sm:block" />
              </div>
              <div className=" space-y-1">
                <p className="text-lg font-medium text-gray-900">
                  {currImage.desc}
                </p>
                <p className="text-sm text-gray-500">{currImage.summary}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8  sm:gap-10">
            <div className="flex items-center gap-4">
              <Button onClick={()=>redirect("/products")} variant="outline" className="cursor-pointer group items-center gap-3 py-5 rounded-full bg-gradient-to-r from-emerald-300 via-lime-200 to-yellow-200 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                Shop the drop
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition group-hover:rotate-12 group-hover:bg-slate-800">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Button>
            </div>

            <div className="space-y-2 text-sm text-gray-500">
              <p className="uppercase tracking-[0.3em] text-gray-400">Follow us on:</p>
              <div className="flex items-center gap-3 text-gray-600">
                <a
                  href="#"
                  aria-label="Twitter"
                  className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Youtube"
                  className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative flex items-center justify-center">
            <span className="absolute inset-[-80px] hidden rounded-[44px] bg-white/70 blur-2xl lg:block" />
            <span className="absolute h-16 w-16 -translate-x-32 -translate-y-16 rounded-full bg-[#d8e4ff] shadow-lg" />
            <span className="absolute h-8 w-8 translate-x-24 -translate-y-24 rounded-full bg-[#0f1d3b]" />
            <span className="absolute h-6 w-6 translate-x-36 translate-y-20 rounded-full bg-[#92b3ff]" />
            <span className="absolute h-4 w-4 -translate-x-28 translate-y-24 rounded-full bg-[#c7cfe4]" />
            <div className="relative flex h-[420px] w-[420px] items-center justify-center rounded-[40%] border border-white/50 bg-gradient-to-br from-white via-[#f9fbff] to-[#eaf4ff] shadow-[0_120px_80px_-100px_rgba(10,31,68,0.45)]">
              <Image
                alt={currImage.alt}
                src={currImage.src}
                key={currImage.src}
                className="h-[320px] w-[320px] object-contain drop-shadow-[0_35px_50px_rgba(15,50,90,0.28)] rounded-3xl"
                width={500}
                height={500}
                priority
              />
              <span className="absolute bottom-16 left-6 h-3 w-3 rounded-full bg-[#001f54]" />
              <span className="absolute top-10 right-10 h-2 w-2 rounded-full bg-[#647cff]" />
              <span className="absolute bottom-10 right-16 h-4 w-4 rounded-full bg-[#111827]" />
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-4">
            <Button
              aria-label="Previous image"
              className=" cursor-pointer group flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/80 text-gray-700 shadow transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300"
              onClick={() => {
                const nextIndex =
                  (currIndex - 1 + images.length) % images.length;
                setCurrIndex(nextIndex);
              }}
            >
              <span className="text-lg transition-transform duration-300 group-hover:-translate-x-0.5">&#10094;</span>
            </Button>
            <Button
              aria-label="Next image"
              className=" cursor-pointer group flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/80 text-gray-700 shadow transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300"
              onClick={() => {
                const nextIndex = (currIndex + 1) % images.length;
                setCurrIndex(nextIndex);
              }}
            >
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-0.5">&#10095;</span>
            </Button>
          </div>

          {/* <div className="absolute bottom-0 left-1/2 flex w-full -translate-x-1/2 flex-col items-center gap-3 pb-4">
            <div className="flex items-center gap-3">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300 ${
                    index === currIndex
                      ? "w-10 bg-slate-900"
                      : "w-3 bg-white/70 hover:w-6 hover:bg-white"
                  }`}
                  onClick={() => setCurrIndex(index)}
                />
              ))}
            </div>
            <div className="relative h-1 w-48 overflow-hidden rounded-full bg-white/60">
              <span
                className="absolute inset-y-0 left-0 bg-slate-900 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div> */}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-10 bottom-0 h-1 rounded-full bg-white/40">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gray-900 via-gray-700 to-gray-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  )
}
export default Carousel