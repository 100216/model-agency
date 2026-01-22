import { Navigation } from "@/components/navigation"
import { SignupForm } from "@/components/signup-form"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-card">
      <Navigation />
      <main className="flex min-h-[calc(100vh-57px)] items-center justify-center px-6 py-12">
        <SignupForm />
      </main>
    </div>
  )
}
