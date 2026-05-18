"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  FileText,
  Video,
  Calendar,
  Award,
  Wallet,
  AlertCircle,
  Heart,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuthStore } from "@/lib/auth-store"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import type { UserRole } from "@/lib/types"

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number
  roles: UserRole[]
}

const navItems: NavItem[] = [
  // Admin Items
  { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard, roles: ["admin"] },
  { label: "Users", href: "/dashboard/admin/users", icon: Users, roles: ["admin"] },
  { label: "Courses", href: "/dashboard/admin/courses", icon: BookOpen, roles: ["admin"] },
  { label: "Payments", href: "/dashboard/admin/payments", icon: CreditCard, badge: 5, roles: ["admin"] },
  { label: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3, roles: ["admin"] },
  { label: "Issues", href: "/dashboard/admin/issues", icon: AlertCircle, badge: 3, roles: ["admin"] },
  
  // Teacher Items
  { label: "Dashboard", href: "/dashboard/teacher", icon: LayoutDashboard, roles: ["teacher"] },
  { label: "My Courses", href: "/dashboard/teacher/courses", icon: BookOpen, roles: ["teacher"] },
  { label: "Students", href: "/dashboard/teacher/students", icon: Users, roles: ["teacher"] },
  { label: "Live Classes", href: "/dashboard/teacher/live-classes", icon: Video, roles: ["teacher"] },
  { label: "Assignments", href: "/dashboard/teacher/assignments", icon: FileText, roles: ["teacher"] },
  // { label: "Earnings", href: "/dashboard/teacher/earnings", icon: Wallet, roles: ["teacher"] },
  
  // Student Items
  { label: "Dashboard", href: "/dashboard/student", icon: LayoutDashboard, roles: ["student"] },
  { label: "My Courses", href: "/dashboard/student/courses", icon: BookOpen, roles: ["student"] },
  { label: "Browse Courses", href: "/courses", icon: BookOpen, roles: ["student"] },
  { label: "Schedule", href: "/dashboard/student/schedule", icon: Calendar, roles: ["student"] },
  { label: "Certificates", href: "/dashboard/student/certificates", icon: Award, roles: ["student"] },
  { label: "Wishlist", href: "/dashboard/student/wishlist", icon: Heart, roles: ["student"] },
]

const bottomNavItems: NavItem[] = [
  // { label: "Settings", href: "/dashboard/settings", icon: Settings, roles: ["admin", "teacher", "student"] },
  // { label: "Help", href: "/dashboard/help", icon: HelpCircle, roles: ["admin", "teacher", "student"] },
]

function SidebarContent({ 
  isCollapsed, 
  onCollapse, 
  onNavigate 
}: { 
  isCollapsed: boolean
  onCollapse?: () => void
  onNavigate?: () => void 
}) {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()

  if (!user) return null

  const filteredNavItems = navItems.filter((item) => item.roles.includes(user.role))
  const filteredBottomNavItems = bottomNavItems.filter((item) => item.roles.includes(user.role))

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "admin": return "Administrator"
      case "teacher": return "Instructor"
      case "student": return "Student"
    }
  }

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-foreground">CSPs Rising</span>
                <span className="text-[10px] text-muted-foreground">English Academy</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {onCollapse && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onCollapse}
            className="h-8 w-8 hidden lg:flex"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>

      {/* User Info */}
      <div className={cn(
        "p-4 border-b border-border",
        isCollapsed && "flex justify-center"
      )}>
        <div className={cn(
          "flex items-center gap-3",
          isCollapsed && "flex-col gap-2"
        )}>
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
              {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground">{getRoleLabel(user.role)}</p>
            </div>
          )}
          {!isCollapsed && (
            <Button variant="ghost" size="icon" className="h-8 w-8 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {filteredNavItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative",
                isActive
                  ? "bg-indigo-500/10 text-indigo-500"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                isCollapsed && "justify-center"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="text-sm font-medium">{item.label}</span>
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto h-5 px-1.5 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
              {isCollapsed && item.badge && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-4 border-t border-border space-y-1">
        {filteredBottomNavItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                isActive
                  ? "bg-indigo-500/10 text-indigo-500"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                isCollapsed && "justify-center"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          )
        })}
        <button
          onClick={() => {
            logout()
            window.location.href = "/"
          }}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-red-500 hover:bg-red-500/10",
            isCollapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </>
  )
}

export function DashboardSidebar() {
  const { user } = useAuthStore()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  if (!user) return null

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-4 left-4 z-50 lg:hidden">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="bg-background">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-[280px]">
            <div className="flex flex-col h-full">
              <SidebarContent 
                isCollapsed={false} 
                onNavigate={() => setIsMobileOpen(false)} 
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 80 : 280 }}
        className="fixed left-0 top-0 bottom-0 z-40 hidden lg:flex flex-col bg-card border-r border-border"
      >
        <SidebarContent 
          isCollapsed={isCollapsed} 
          onCollapse={() => setIsCollapsed(!isCollapsed)} 
        />
      </motion.aside>
    </>
  )
}

// Export the sidebar width for the layout
export function useSidebarWidth() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return isMobile ? 0 : isCollapsed ? 80 : 280
}
