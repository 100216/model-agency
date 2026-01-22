"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { ModelFilters } from "@/components/model-filters"
import { ModelGrid } from "@/components/model-grid"
import { useModels } from "@/lib/models-context"

export default function ModellenPage() {
  const { models } = useModels()
  const [searchQuery, setSearchQuery] = useState("")
  const [genderFilter, setGenderFilter] = useState("all")
  const [lengteFilter, setLengteFilter] = useState("all")

  const filteredModels = useMemo(() => {
    return models.filter((model) => {
      const matchesSearch =
        searchQuery === "" ||
        model.studentnummer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.naam.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesGender = genderFilter === "all" || model.gender === genderFilter

      let matchesLengte = true
      if (lengteFilter !== "all") {
        if (lengteFilter === "150-160") {
          matchesLengte = model.lengte >= 150 && model.lengte < 160
        } else if (lengteFilter === "160-170") {
          matchesLengte = model.lengte >= 160 && model.lengte < 170
        } else if (lengteFilter === "170-180") {
          matchesLengte = model.lengte >= 170 && model.lengte < 180
        } else if (lengteFilter === "180-190") {
          matchesLengte = model.lengte >= 180 && model.lengte < 190
        } else if (lengteFilter === "190+") {
          matchesLengte = model.lengte >= 190
        }
      }

      return matchesSearch && matchesGender && matchesLengte
    })
  }, [models, searchQuery, genderFilter, lengteFilter])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="px-6 md:px-10 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-light text-foreground mb-2">
            Onze <span className="text-primary font-normal">Modellen</span>
          </h1>
          <p className="text-muted-foreground">
            Ontdek het talent van het Grafisch Lyceum Rotterdam
          </p>
        </div>

        <ModelFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          genderFilter={genderFilter}
          onGenderChange={setGenderFilter}
          lengteFilter={lengteFilter}
          onLengteChange={setLengteFilter}
        />

        {/* Results count */}
        <div className="mb-6 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {filteredModels.length} {filteredModels.length === 1 ? "model" : "modellen"} gevonden
          </span>
          {(searchQuery || genderFilter !== "all" || lengteFilter !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("")
                setGenderFilter("all")
                setLengteFilter("all")
              }}
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Filters wissen
            </button>
          )}
        </div>

        <ModelGrid models={filteredModels} />
      </main>
    </div>
  )
}
