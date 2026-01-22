"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Model } from "@/lib/models-data"
import { ArrowRight } from "lucide-react"

type ModelGridProps = {
  models: Model[]
}

export function ModelGrid({ models }: ModelGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {models.map((model) => (
        <Link
          key={model.id}
          href={`/modellen/${model.id}`}
          className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-border/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 hover:-translate-y-1"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
            <img
              src={model.fotos[0] || "/placeholder.svg?height=400&width=300"}
              alt={model.naam}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <Button
                size="sm"
                className="w-full bg-primary/90 hover:bg-primary text-primary-foreground rounded-full gap-2"
              >
                Bekijk profiel
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="p-4 flex flex-col gap-1">
            <p className="text-base font-medium text-foreground">{model.naam}</p>
            <p className="text-sm text-muted-foreground">{model.lengte} cm</p>
          </div>
        </Link>
      ))}
      {models.length === 0 && (
        <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <span className="text-2xl text-muted-foreground">?</span>
          </div>
          <p className="text-muted-foreground">Geen modellen gevonden</p>
          <p className="text-sm text-muted-foreground/70 mt-1">Probeer andere filters</p>
        </div>
      )}
    </div>
  )
}
