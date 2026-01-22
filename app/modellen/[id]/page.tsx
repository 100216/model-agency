"use client"

import { useParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { FlowerDecoration } from "@/components/flower-decoration"
import { PhotoCarousel } from "@/components/photo-carousel"
import { useModels } from "@/lib/models-context"

export default function ModelDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { getModelById } = useModels()
  const model = getModelById(id)

  if (!model) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="flex items-center justify-center py-20">
          <p className="text-muted-foreground font-light">Model niet gevonden</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="relative px-8 py-10">
        <div className="flex flex-col gap-10 md:flex-row max-w-5xl mx-auto">
          {/* Photo carousel */}
          <div className="flex-shrink-0">
            <PhotoCarousel photos={model.fotos} name={model.naam} />
          </div>

          <div className="flex-1 space-y-5">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-light">Naam</label>
              <p className="rounded-md border border-border/60 bg-input px-4 py-3 text-foreground font-light">
                {model.naam}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-light">E-mail</label>
              <p className="rounded-md border border-border/60 bg-input px-4 py-3 text-foreground font-light">
                {model.email}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-light">Lengte</label>
              <p className="rounded-md border border-border/60 bg-input px-4 py-3 text-foreground font-light">
                {model.lengte} cm
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground font-light">Over mij</label>
              <p className="min-h-32 rounded-md border border-border/60 bg-input px-4 py-3 text-foreground font-light leading-relaxed">
                {model.overMij}
              </p>
            </div>
          </div>
        </div>

        <FlowerDecoration className="absolute bottom-6 right-6 h-44 w-32 object-contain opacity-60 pointer-events-none" />
      </main>
    </div>
  )
}
