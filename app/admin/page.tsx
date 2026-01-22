"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useModels } from "@/lib/models-context"
import { Check, X, LogOut } from "lucide-react"

export default function AdminPage() {
  const router = useRouter()
  const { user, isAdmin, logout } = useAuth()
  const { pendingModels, approveModel, rejectModel, models } = useModels()

  useEffect(() => {
    if (!isAdmin) {
      router.push("/login")
    }
  }, [isAdmin, router])

  if (!isAdmin) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-card">
      <Navigation />
      <main className="px-6 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welkom, {user?.naam}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Uitloggen
          </Button>
        </div>

        {/* Pending approvals */}
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-medium text-foreground">Wachtend op goedkeuring ({pendingModels.length})</h2>

          {pendingModels.length === 0 ? (
            <p className="text-muted-foreground">Geen aanmeldingen om te beoordelen</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pendingModels.map((model) => (
                <div key={model.id} className="rounded border border-border bg-background p-4">
                  <div className="mb-4 flex gap-4">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded bg-muted">
                      <img
                        src={model.fotos[0] || "/placeholder.svg?height=96&width=96"}
                        alt={model.naam}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{model.naam}</h3>
                      <p className="text-sm text-muted-foreground">{model.studentnummer}</p>
                      <p className="text-sm text-muted-foreground">{model.email}</p>
                      <p className="text-sm text-muted-foreground">
                        {model.gender} • {model.lengte} cm
                      </p>
                    </div>
                  </div>
                  <p className="mb-4 text-sm text-foreground line-clamp-2">{model.overMij}</p>
                  <p className="mb-4 text-xs text-muted-foreground">{model.fotos.length} foto('s) geüpload</p>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => approveModel(model.id)} className="flex-1">
                      <Check className="mr-1 h-4 w-4" />
                      Goedkeuren
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => rejectModel(model.id)} className="flex-1">
                      <X className="mr-1 h-4 w-4" />
                      Afwijzen
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Approved models overview */}
        <section>
          <h2 className="mb-4 text-xl font-medium text-foreground">Goedgekeurde modellen ({models.length})</h2>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {models.map((model) => (
              <div key={model.id} className="rounded border border-border bg-background p-3">
                <div className="mb-2 aspect-square overflow-hidden rounded bg-muted">
                  <img
                    src={model.fotos[0] || "/placeholder.svg?height=200&width=200"}
                    alt={model.naam}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-foreground">{model.naam}</h3>
                <p className="text-xs text-muted-foreground">{model.studentnummer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
