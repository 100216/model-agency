"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/lib/auth-context"
import { useModels } from "@/lib/models-context"
import { X, LogOut, Plus } from "lucide-react"

export function ProfileContent() {
  const router = useRouter()
  const { user, logout, isModel } = useAuth()
  const { models, updateModel } = useModels()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    naam: "",
    email: "",
    overMij: "",
    lengte: 0,
  })
  const [photos, setPhotos] = useState<string[]>([])

  // Load model data when component mounts or user changes
  useEffect(() => {
    if (!user || !isModel) {
      router.push("/login")
      return
    }

    const currentModel = models.find((m) => m.id === user.modelId)
    if (currentModel) {
      setFormData({
        naam: currentModel.naam,
        email: currentModel.email,
        overMij: currentModel.overMij,
        lengte: currentModel.lengte,
      })
      setPhotos(currentModel.fotos)
    }
  }, [user, isModel, models, router])

  if (!user || !isModel) {
    return null
  }

  const currentModel = models.find((m) => m.id === user.modelId)
  if (!currentModel) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Model niet gevonden</p>
      </div>
    )
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          setPhotos((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const removePhoto = (index: number) => {
    if (photos.length > 1) {
      setPhotos((prev) => prev.filter((_, i) => i !== index))
    } else {
      alert("Je moet minimaal 1 foto hebben")
    }
  }

  const handleSave = () => {
    if (user.modelId) {
      updateModel(user.modelId, {
        naam: formData.naam,
        email: formData.email,
        overMij: formData.overMij,
        lengte: formData.lengte,
        fotos: photos,
      })
      setIsEditing(false)
      alert("Profiel opgeslagen!")
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light text-foreground">Mijn Profiel</h1>
          <p className="text-muted-foreground font-light">Welkom, {currentModel.naam}</p>
        </div>
        <Button variant="outline" onClick={handleLogout} className="font-light bg-transparent">
          <LogOut className="mr-2 h-4 w-4" />
          Uitloggen
        </Button>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Photos Grid */}
        <div className="space-y-4">
          <Label className="text-sm font-light text-foreground">Mijn foto's</Label>
          <div className="grid grid-cols-2 gap-4">
            {photos.map((foto, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="mb-2 aspect-square w-32 overflow-hidden rounded bg-muted relative group">
                  <img
                    src={foto || "/placeholder.svg"}
                    alt={`Foto ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {isEditing && (
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-1 right-1 rounded-full bg-destructive p-1.5 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Add photo button when editing */}
            {isEditing && (
              <div className="flex flex-col items-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mb-2 aspect-square w-32 overflow-hidden rounded border-2 border-dashed border-border hover:border-accent flex items-center justify-center bg-muted/50 transition-colors"
                >
                  <Plus className="h-8 w-8 text-muted-foreground" />
                </button>
                <span className="text-xs text-muted-foreground">Toevoegen</span>
              </div>
            )}
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-light text-muted-foreground">Naam</Label>
            {isEditing ? (
              <Input
                value={formData.naam}
                onChange={(e) => setFormData({ ...formData, naam: e.target.value })}
                className="bg-input border-border/60 font-light"
              />
            ) : (
              <p className="rounded border border-border bg-input px-3 py-2 text-foreground font-light">
                {formData.naam}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-light text-muted-foreground">E-mail</Label>
            {isEditing ? (
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-input border-border/60 font-light"
              />
            ) : (
              <p className="rounded border border-border bg-input px-3 py-2 text-foreground font-light">
                {formData.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-light text-muted-foreground">Lengte (cm)</Label>
            {isEditing ? (
              <Input
                type="number"
                value={formData.lengte}
                onChange={(e) => setFormData({ ...formData, lengte: Number.parseInt(e.target.value) || 0 })}
                className="bg-input border-border/60 font-light"
              />
            ) : (
              <p className="rounded border border-border bg-input px-3 py-2 text-foreground font-light">
                {formData.lengte} cm
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-light text-muted-foreground">Over mij</Label>
            {isEditing ? (
              <Textarea
                value={formData.overMij}
                onChange={(e) => setFormData({ ...formData, overMij: e.target.value })}
                className="min-h-32 bg-input border-border/60 font-light"
              />
            ) : (
              <p className="min-h-32 rounded border border-border bg-input px-3 py-2 text-foreground font-light">
                {formData.overMij}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            {isEditing ? (
              <>
                <Button onClick={handleSave} className="font-light">
                  Opslaan
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false)
                    // Reset form data to current model data
                    setFormData({
                      naam: currentModel.naam,
                      email: currentModel.email,
                      overMij: currentModel.overMij,
                      lengte: currentModel.lengte,
                    })
                    setPhotos(currentModel.fotos)
                  }}
                  className="font-light"
                >
                  Annuleren
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => setIsEditing(true)} className="font-light">
                Profiel bewerken
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
