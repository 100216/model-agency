import { Navigation } from "@/components/navigation"
import { FlowerDecoration } from "@/components/flower-decoration"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="relative flex min-h-[calc(100vh-73px)] items-center justify-center overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 pointer-events-none" />
        
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-40 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 text-center px-6">
          <div className="mb-4 inline-block">
            <span className="text-sm font-medium tracking-[0.3em] uppercase text-primary/80">Welkom bij</span>
          </div>
          <h1 className="mb-6 text-6xl md:text-7xl font-extralight tracking-tight text-foreground">
            GLR <span className="text-primary">Modellen</span>bureau
          </h1>
          <p className="mb-12 text-lg text-muted-foreground font-light max-w-md mx-auto leading-relaxed">
            Modellenbureau voor en door studenten van het Grafisch Lyceum Rotterdam
          </p>
          <div className="flex gap-5 justify-center flex-wrap">
            <Link href="/modellen">
              <Button
                variant="outline"
                size="lg"
                className="px-10 py-6 text-base font-normal border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 bg-transparent rounded-full transition-all duration-300"
              >
                Bekijk Modellen
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" className="px-10 py-6 text-base font-normal bg-primary hover:bg-primary/90 rounded-full shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30">
                Aanmelden als model
              </Button>
            </Link>
          </div>
        </div>

        <FlowerDecoration className="absolute bottom-0 left-0 h-96 w-80 object-contain pointer-events-none opacity-90" />
        <FlowerDecoration className="absolute -bottom-10 right-0 h-72 w-64 object-contain pointer-events-none opacity-60 scale-x-[-1]" />
      </main>
    </div>
  )
}
