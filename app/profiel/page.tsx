import { Navigation } from "@/components/navigation"
import { ProfileContent } from "@/components/profile-content"

export default function ProfielPage() {
  return (
    <div className="min-h-screen bg-card">
      <Navigation />
      <main className="px-6 py-8">
        <ProfileContent />
      </main>
    </div>
  )
}
