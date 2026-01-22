"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

type ModelFiltersProps = {
  searchQuery: string
  onSearchChange: (value: string) => void
  genderFilter: string
  onGenderChange: (value: string) => void
  lengteFilter: string
  onLengteChange: (value: string) => void
}

export function ModelFilters({
  searchQuery,
  onSearchChange,
  genderFilter,
  onGenderChange,
  lengteFilter,
  onLengteChange,
}: ModelFiltersProps) {
  return (
    <div className="mb-10 p-6 rounded-2xl bg-card/50 border border-border/30 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <h2 className="text-lg font-medium text-foreground mb-1">Zoek modellen</h2>
          <p className="text-sm text-muted-foreground">Filter op naam, gender of lengte</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Zoek op naam..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-52 pl-9 bg-background text-sm font-normal placeholder:text-muted-foreground/60 border-border/50 rounded-full focus:border-primary focus:ring-primary/20"
            />
          </div>
          <Select value={genderFilter} onValueChange={onGenderChange}>
            <SelectTrigger className="w-32 bg-background text-sm font-normal border-border/50 rounded-full">
              <SelectValue placeholder="Gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Alle genders</SelectItem>
              <SelectItem value="man">Man</SelectItem>
              <SelectItem value="vrouw">Vrouw</SelectItem>
              <SelectItem value="anders">Anders</SelectItem>
            </SelectContent>
          </Select>
          <Select value={lengteFilter} onValueChange={onLengteChange}>
            <SelectTrigger className="w-36 bg-background text-sm font-normal border-border/50 rounded-full">
              <SelectValue placeholder="Lengte" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Alle lengtes</SelectItem>
              <SelectItem value="150-160">150-160 cm</SelectItem>
              <SelectItem value="160-170">160-170 cm</SelectItem>
              <SelectItem value="170-180">170-180 cm</SelectItem>
              <SelectItem value="180-190">180-190 cm</SelectItem>
              <SelectItem value="190+">190+ cm</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
