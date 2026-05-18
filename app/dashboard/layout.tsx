"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuthStore, getRedirectPath } from "@/lib/auth-store"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Loader2 } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuthStore()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    if (!user) {
      router.push("/auth/login")
      return
    }

    // Check if user is accessing the correct dashboard
    const expectedPath = getRedirectPath(user.role)
    if (!pathname.startsWith(expectedPath)) {
      router.push(expectedPath)
      return
    }

    setIsChecking(false)
  }, [user, router, pathname])

  if (isChecking || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      {/* Main content area - responsive padding */}
      <main className="lg:ml-[280px] pt-16 lg:pt-0 p-4 md:p-6 lg:p-8 transition-all duration-300">
        {children}
      </main>
    </div>
  )
}
