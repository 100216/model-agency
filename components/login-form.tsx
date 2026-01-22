"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { useModels } from "@/lib/models-context"
import { Lock, Mail, ArrowRight } from "lucide-react"

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const { models } = useModels()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = login(email, password, models)
    if (success) {
      if (email === "docent@glr.nl") {
        router.push("/admin")
      } else {
        router.push("/profiel")
      }
    } else {
      setError("Ongeldige inloggegevens of account nog niet goedgekeurd")
    }
  }

  return (
    <div className="w-full max-w-sm">
      <div className="text-center mb-8">
        <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-light text-foreground mb-2">Welkom terug</h1>
        <p className="text-sm text-muted-foreground">Log in op je account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm p-8">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-foreground">
            E-mail
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 bg-background border-border/50 rounded-xl focus:border-primary focus:ring-primary/20"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 bg-background border-border/50 rounded-xl focus:border-primary focus:ring-primary/20"
              placeholder="Je wachtwoord"
              required
            />
          </div>
        </div>
        {error && (
          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}
        <Button type="submit" className="w-full rounded-xl bg-primary hover:bg-primary/90 gap-2">
          Inloggen
          <ArrowRight className="h-4 w-4" />
        </Button>
        <div className="pt-4 border-t border-border/30">
          <p className="text-xs text-muted-foreground text-center">
            Test account: <span className="font-medium">docent@glr.nl</span> / <span className="font-medium">fotografie2024</span>
          </p>
        </div>
      </form>
    </div>
  )
}
