import { Navigation } from "@/components/navigation"
import { FlowerDecoration } from "@/components/flower-decoration"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="relative flex min-h-[calc(100vh-73px)] items-center justify-center px-6">
        <div className="flex items-center gap-10">
          <FlowerDecoration className="hidden h-44 w-36 object-contain md:block" />
          <LoginForm />
        </div>
      </main>
    </div>
  )
}
