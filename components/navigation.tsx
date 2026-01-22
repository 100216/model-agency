"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"

export function Navigation() {
  const pathname = usePathname()
  const { user, isAdmin, isModel } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/modellen", label: "Modellen" },
    { href: "/signup", label: "Aanmelden" },
  ]

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-border/30 bg-card/80 backdrop-blur-md px-6 md:px-10 py-4">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
          <span className="text-primary font-semibold text-sm">G</span>
        </div>
        <span className="text-lg font-light tracking-wide text-foreground hidden sm:block">GLR</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-12">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-base font-normal tracking-wide transition-all duration-200 hover:text-primary relative py-1",
              pathname === item.href
                ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                : "text-foreground/70",
            )}
          >
            {item.label}
          </Link>
        ))}
        {isAdmin && (
          <Link
            href="/admin"
            className={cn(
              "text-base font-normal tracking-wide transition-all duration-200 hover:text-primary relative py-1",
              pathname === "/admin"
                ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                : "text-foreground/70",
            )}
          >
            Admin
          </Link>
        )}
        {isModel && (
          <Link
            href="/profiel"
            className={cn(
              "text-base font-normal tracking-wide transition-all duration-200 hover:text-primary relative py-1",
              pathname === "/profiel"
                ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                : "text-foreground/70",
            )}
          >
            Profiel
          </Link>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {user ? (
          <Link
            href={isAdmin ? "/admin" : "/profiel"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary text-sm font-semibold hover:bg-primary/30 transition-all duration-200 ring-2 ring-primary/10"
          >
            {user.naam.charAt(0).toUpperCase()}
          </Link>
        ) : (
          <Link
            href="/login"
            className="text-foreground/70 hover:text-primary text-sm font-medium transition-all duration-200 px-4 py-2 rounded-full hover:bg-primary/10"
          >
            Login
          </Link>
        )}
        
        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground/70 hover:text-foreground hover:bg-secondary/80 transition-all duration-200"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-card/95 backdrop-blur-md border-b border-border/30 md:hidden">
          <div className="flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-base font-normal py-3 px-4 rounded-lg transition-all duration-200",
                  pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/5",
                )}
              >
                {item.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-base font-normal py-3 px-4 rounded-lg transition-all duration-200",
                  pathname === "/admin"
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/5",
                )}
              >
                Admin
              </Link>
            )}
            {isModel && (
              <Link
                href="/profiel"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-base font-normal py-3 px-4 rounded-lg transition-all duration-200",
                  pathname === "/profiel"
                    ? "text-primary bg-primary/10"
                    : "text-foreground/70 hover:text-primary hover:bg-primary/5",
                )}
              >
                Profiel
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
