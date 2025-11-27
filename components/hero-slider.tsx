"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { sliderImages } from "@/lib/mock-data"

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
  }

  return (
    <div className="relative h-[20vh] w-full overflow-hidden rounded-xl lg:h-[25vh] lg:rounded-2xl">
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {sliderImages.map((image, index) => (
          <div key={index} className="h-full w-full flex-shrink-0">
            <img src={image || "/placeholder.svg"} alt={`Slide ${index + 1}`} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/50 p-1.5 text-foreground backdrop-blur-sm transition-colors hover:bg-background/70 lg:left-4 lg:p-2"
      >
        <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/50 p-1.5 text-foreground backdrop-blur-sm transition-colors hover:bg-background/70 lg:right-4 lg:p-2"
      >
        <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5" />
      </button>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 lg:bottom-4 lg:gap-2">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 w-1.5 rounded-full transition-all lg:h-2 lg:w-2 ${
              currentSlide === index ? "w-5 bg-primary lg:w-6" : "bg-foreground/50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
