"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type PhotoCarouselProps = {
  photos: string[]
  name: string
}

export function PhotoCarousel({ photos, name }: PhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative mb-4 aspect-[3/4] w-64 overflow-hidden rounded bg-muted">
        <img
          src={photos[currentIndex] || "/placeholder.svg?height=400&width=300"}
          alt={`${name} foto ${currentIndex + 1}`}
          className="h-full w-full object-cover"
        />
        {photos.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-1 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
              onClick={goToNext}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>

      {/* Thumbnail navigation */}
      {photos.length > 1 && (
        <div className="flex gap-2">
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "h-12 w-12 overflow-hidden rounded border-2 transition-colors",
                index === currentIndex ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
              )}
            >
              <img
                src={photo || "/placeholder.svg"}
                alt={`Thumbnail ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <p className="mt-2 text-center text-sm text-muted-foreground">
        {photos.length > 1 ? `Foto ${currentIndex + 1} van ${photos.length}` : "1 foto"}
      </p>
    </div>
  )
}
