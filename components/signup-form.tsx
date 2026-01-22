"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useModels } from "@/lib/models-context"
import { Upload, X, User, Mail, Lock, Ruler, ImagePlus, ArrowRight } from "lucide-react"

export function SignupForm() {
  const router = useRouter()
  const { addPendingModel } = useModels()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    naam: "",
    email: "",
    password: "",
    studentnummer: "",
    overMij: "",
    lengte: "",
    gender: "" as "man" | "vrouw" | "anders" | "",
  })

  const [photos, setPhotos] = useState<string[]>([])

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
    setPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (photos.length === 0) {
      alert("Upload minimaal 1 foto")
      return
    }

    if (!formData.gender) {
      alert("Selecteer je gender")
      return
    }

    addPendingModel({
      naam: formData.naam,
      email: formData.email,
      password: formData.password,
      studentnummer: formData.studentnummer,
      overMij: formData.overMij,
      lengte: Number.parseInt(formData.lengte) || 170,
      gender: formData.gender,
      fotos: photos.length > 0 ? photos : ["/placeholder.svg?height=400&width=300"],
    })

    alert(
      "Je aanmelding is verzonden en wacht op goedkeuring van een docent. Na goedkeuring kun je inloggen met je email en wachtwoord.",
    )
    router.push("/")
  }

  return (
    <div className="w-full max-w-lg">
      <div className="mb-8">
        <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mb-4">
          <User className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-3xl font-light text-foreground mb-2">Word model</h1>
        <p className="text-muted-foreground">Vul het formulier in en word onderdeel van ons modellenbureau</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="naam" className="text-sm font-medium text-foreground">
              Naam
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="naam"
                type="text"
                value={formData.naam}
                onChange={(e) => setFormData({ ...formData, naam: e.target.value })}
                className="pl-10 bg-background border-border/50 rounded-xl"
                placeholder="Je volledige naam"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="studentnummer" className="text-sm font-medium text-foreground">
              Studentnummer
            </Label>
            <Input
              id="studentnummer"
              type="text"
              value={formData.studentnummer}
              onChange={(e) => setFormData({ ...formData, studentnummer: e.target.value })}
              className="bg-background border-border/50 rounded-xl"
              placeholder="bijv. 12345678"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="pl-10 bg-background border-border/50 rounded-xl"
              placeholder="naam@voorbeeld.nl"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-foreground">
            Wachtwoord
          </Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="pl-10 bg-background border-border/50 rounded-xl"
              placeholder="Minimaal 6 karakters"
              required
              minLength={6}
            />
          </div>
          <p className="text-xs text-muted-foreground">Dit gebruik je om later in te loggen.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="gender" className="text-sm font-medium text-foreground">
              Gender
            </Label>
            <Select
              value={formData.gender}
              onValueChange={(value: "man" | "vrouw" | "anders") => setFormData({ ...formData, gender: value })}
            >
              <SelectTrigger className="bg-background border-border/50 rounded-xl">
                <SelectValue placeholder="Selecteer gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="man">Man</SelectItem>
                <SelectItem value="vrouw">Vrouw</SelectItem>
                <SelectItem value="anders">Anders</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lengte" className="text-sm font-medium text-foreground">
              Lengte (cm)
            </Label>
            <div className="relative">
              <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="lengte"
                type="number"
                value={formData.lengte}
                onChange={(e) => setFormData({ ...formData, lengte: e.target.value })}
                className="pl-10 bg-background border-border/50 rounded-xl"
                placeholder="bijv. 175"
                required
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="overMij" className="text-sm font-medium text-foreground">
            Over mij
          </Label>
          <Textarea
            id="overMij"
            value={formData.overMij}
            onChange={(e) => setFormData({ ...formData, overMij: e.target.value })}
            className="min-h-24 bg-background border-border/50 rounded-xl resize-none"
            placeholder="Vertel iets over jezelf, je ervaring en interesses..."
            required
          />
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">{"Foto's uploaden"}</Label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
          />
          
          {photos.length === 0 ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-border/50 rounded-xl p-8 flex flex-col items-center gap-3 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
            >
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ImagePlus className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">Klik om foto's te uploaden</p>
                <p className="text-xs text-muted-foreground mt-1">Minimaal 1 foto verplicht</p>
              </div>
            </button>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                {photos.map((photo, index) => (
                  <div key={index} className="relative aspect-square rounded-xl overflow-hidden shadow-sm group">
                    <img
                      src={photo || "/placeholder.svg"}
                      alt={`Upload ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all duration-200" />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-2 right-2 rounded-full bg-destructive p-1.5 text-destructive-foreground shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-border/50 flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                >
                  <Upload className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
            </div>
          )}
        </div>

        <Button type="submit" className="w-full rounded-xl bg-primary hover:bg-primary/90 gap-2 py-6">
          Aanmelden
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}
