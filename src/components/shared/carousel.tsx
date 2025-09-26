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
    <section className="relative w-full overflow-hidden rounded-[32px] bg-gradient-to-br from-[#f4f8fd] via-[#f8fbf3] to-[#f0f7ff] p-10 shadow-xl transition-transform duration-500 hover:scale-[1.01]">
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute -top-10 left-10 h-32 w-32 rounded-full bg-[#d9e7ff] opacity-60 blur-3xl" />
        <span className="absolute bottom-16 right-12 h-24 w-24 rounded-full bg-[#d8ffe8] opacity-80 blur-2xl" />
        <span className="absolute -bottom-10 left-1/4 h-20 w-20 rounded-full bg-[#e5dbff] opacity-70 blur-2xl" />
      </div>

    {/*   <div className="pointer-events-none absolute top-10 right-8 z-20 flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-gray-700 shadow-lg backdrop-blur-lg lg:top-12 lg:right-12">
        <span className="inline-flex h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
        <span className="uppercase tracking-[0.35em] text-gray-400">Now playing</span>
        <span className="text-sm font-bold text-gray-800">{currIndex + 1}/{images.length}</span>
      </div> */}

      <div className="relative z-10 flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-8 text-left">
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-transparent bg-white/70 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
            <Music2 className="h-4 w-4 text-green-500" />
            Music is Classic
          </div> */}

          <div className="space-y-6">
            <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl lg:text-[4rem]">
              {currImage.title}
            </h1>
            <div className="flex flex-col gap-4 text-gray-600 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-3 text-3xl font-semibold text-gray-300">
                <span className="text-6xl font-light text-gray-300">
                  {currIndex + 1 < 10 ? `0${currIndex + 1}` : currIndex + 1}
                </span>
                <span className="hidden h-px w-24 bg-gradient-to-r from-gray-300 via-gray-200 to-transparent sm:block" />
              </div>
              <div className="max-w-sm space-y-1">
                <p className="text-lg font-medium text-gray-800">
                  {currImage.desc}
                </p>
                <p className="text-sm text-gray-500">{currImage.summary}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <button className="group w-48 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-lime-300 via-lime-200 to-yellow-200  pl-4  py-1 text-sm font-bold text-gray-900 shadow-lg transition-all duration-300 hover:translate-y-[-2px] hover:shadow-xl">
              View All Products
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition group-hover:rotate-12 group-hover:bg-gray-800">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <div className="space-y-2 text-sm text-gray-500">
              <p className="uppercase tracking-[0.3em] text-gray-400">Follow us on:</p>
              <div className="flex items-center gap-3 text-gray-600">
                <a href="#" aria-label="Twitter" className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" aria-label="Youtube" className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">
                  <Youtube className="h-4 w-4" />
                </a>
                <a href="#" aria-label="Instagram" className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#" aria-label="LinkedIn" className="rounded-full bg-white/80 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300">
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
            <div className="relative flex h-[420px] w-[420px] items-center justify-center rounded-[50%] bg-gradient-to-br from-white via-[#f9fbff] to-[#eaf4ff] shadow-2xl ">
              <Image
                alt={currImage.alt}
                src={currImage.src}
                key={currImage.src}
                className="h-[320px] w-[320px] object-contain drop-shadow-[0_25px_40px_rgba(15,50,90,0.25)] rounded-md"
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
            <button
              aria-label="Previous image"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/80 text-gray-700 shadow transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300"
              onClick={() => {
                const nextIndex =
                  (currIndex - 1 + images.length) % images.length;
                setCurrIndex(nextIndex);
              }}
            >
              <span className="text-lg transition-transform duration-300 group-hover:-translate-x-0.5">&#10094;</span>
            </button>
            <button
              aria-label="Next image"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/80 text-gray-700 shadow transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300"
              onClick={() => {
                const nextIndex = (currIndex + 1) % images.length;
                setCurrIndex(nextIndex);
              }}
            >
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-0.5">&#10095;</span>
            </button>
          </div>

          <div className="absolute bottom-0 left-1/2 flex w-full -translate-x-1/2 flex-col items-center gap-3 pb-4">
            {/* <div className="flex items-center gap-2">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-300 ${
                    index === currIndex
                      ? "w-8 bg-gray-900"
                      : "w-2.5 bg-white/60 hover:w-6 hover:bg-white"
                  }`}
                  onClick={() => setCurrIndex(index)}
                />
              ))}
            </div> */}
            {/* <div className="relative h-1 w-40 overflow-hidden rounded-full bg-white/50">
              <span
                className="absolute inset-y-0 left-0 bg-gray-900 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div> */}
          </div>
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