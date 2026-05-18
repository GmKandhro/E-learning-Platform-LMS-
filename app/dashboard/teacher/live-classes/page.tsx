"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Plus,
  Search,
  Filter,
  Video,
  Users,
  Calendar,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Play,
  Copy,
  ExternalLink,
  Eye,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTeacherStore, type LiveClass } from "@/lib/teacher-store"
import { toast } from "sonner"

export default function LiveClassesPage() {
  const router = useRouter()
  const { liveClasses, deleteLiveClass } = useTeacherStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [classToDelete, setClassToDelete] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("upcoming")

  const now = new Date()
  
  const upcomingClasses = liveClasses.filter(c => c.status === 'scheduled' || c.status === 'live')
  const pastClasses = liveClasses.filter(c => c.status === 'completed' || c.status === 'cancelled')

  const getFilteredClasses = (classes: LiveClass[]) => {
    return classes.filter(liveClass => {
      const matchesSearch = liveClass.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            liveClass.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            liveClass.courseName.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || liveClass.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }

  const displayClasses = activeTab === "upcoming" 
    ? getFilteredClasses(upcomingClasses) 
    : getFilteredClasses(pastClasses)

  const handleDelete = () => {
    if (classToDelete) {
      deleteLiveClass(classToDelete)
      toast.success("Live class deleted")
      setClassToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleCopyMeetingLink = (link: string) => {
    navigator.clipboard.writeText(link)
    toast.success("Meeting link copied to clipboard")
  }

  const totalClasses = liveClasses.length
  const scheduledCount = liveClasses.filter(c => c.status === 'scheduled').length
  const completedCount = liveClasses.filter(c => c.status === 'completed').length
  const totalAttendees = liveClasses.reduce((acc, c) => acc + (c.attendees || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Live Classes</h1>
          <p className="text-muted-foreground">Schedule and manage your live sessions</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 w-full sm:w-auto" asChild>
          <Link href="/dashboard/teacher/live-classes/schedule">
            <Plus className="w-4 h-4 mr-2" />Schedule Class
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                <Video className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{totalClasses}</div>
                <div className="text-xs text-muted-foreground truncate">Total Classes</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{scheduledCount}</div>
                <div className="text-xs text-muted-foreground truncate">Scheduled</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <Play className="w-5 h-5 text-blue-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{completedCount}</div>
                <div className="text-xs text-muted-foreground truncate">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-amber-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{totalAttendees}</div>
                <div className="text-xs text-muted-foreground truncate">Total Attendees</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex">
          <TabsTrigger value="upcoming" className="text-sm">Upcoming ({upcomingClasses.length})</TabsTrigger>
          <TabsTrigger value="past" className="text-sm">Past ({pastClasses.length})</TabsTrigger>
        </TabsList>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="live">Live Now</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="upcoming" className="mt-4">
          {displayClasses.length === 0 ? (
            <Card className="border-border">
              <CardContent className="p-8 md:p-12 flex flex-col items-center justify-center text-center">
                <Video className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming classes</h3>
                <p className="text-muted-foreground mb-4">Schedule your first live class</p>
                <Button asChild>
                  <Link href="/dashboard/teacher/live-classes/schedule">
                    <Plus className="w-4 h-4 mr-2" />Schedule Class
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {displayClasses.map((liveClass, index) => (
                <LiveClassCard
                  key={liveClass.id}
                  liveClass={liveClass}
                  index={index}
                  onCopyLink={handleCopyMeetingLink}
                  onDelete={(id) => {
                    setClassToDelete(id)
                    setDeleteDialogOpen(true)
                  }}
                  onViewDetails={(id) => router.push(`/dashboard/teacher/live-classes/${id}`)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-4">
          {displayClasses.length === 0 ? (
            <Card className="border-border">
              <CardContent className="p-8 md:p-12 flex flex-col items-center justify-center text-center">
                <Video className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No past classes</h3>
                <p className="text-muted-foreground">Your completed classes will appear here</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {displayClasses.map((liveClass, index) => (
                <LiveClassCard
                  key={liveClass.id}
                  liveClass={liveClass}
                  index={index}
                  onCopyLink={handleCopyMeetingLink}
                  onDelete={(id) => {
                    setClassToDelete(id)
                    setDeleteDialogOpen(true)
                  }}
                  onViewDetails={(id) => router.push(`/dashboard/teacher/live-classes/${id}`)}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Live Class?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the live class.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

interface LiveClassCardProps {
  liveClass: LiveClass
  index: number
  onCopyLink: (link: string) => void
  onDelete: (id: string) => void
  onViewDetails: (id: string) => void
}

function LiveClassCard({ liveClass, index, onCopyLink, onDelete, onViewDetails }: LiveClassCardProps) {
  const isUpcoming = liveClass.status === 'scheduled' || liveClass.status === 'live'
  
  const statusColors: Record<string, string> = {
    scheduled: "bg-blue-500/20 text-blue-500",
    live: "bg-red-500/20 text-red-500 animate-pulse",
    completed: "bg-emerald-500/20 text-emerald-500",
    cancelled: "bg-gray-500/20 text-gray-500",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="border-border hover:border-indigo-500/30 transition-colors">
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Date/Time Block */}
            <div className="flex md:flex-col items-center md:items-center gap-3 md:gap-1 p-3 rounded-lg bg-indigo-500/10 text-center md:w-28 shrink-0">
              <div className="text-lg md:text-2xl font-bold text-indigo-500">{liveClass.date}</div>
              <div className="text-xs md:text-sm font-medium">{liveClass.time}</div>
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge className={`${statusColors[liveClass.status]} border-0 text-xs`}>
                      {liveClass.status === 'live' ? 'Live Now' : liveClass.status.charAt(0).toUpperCase() + liveClass.status.slice(1)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">{liveClass.platform}</Badge>
                  </div>
                  <h3 className="font-semibold text-base md:text-lg line-clamp-1">{liveClass.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 mt-0.5">{liveClass.courseName}</p>
                  <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 mt-1 hidden sm:block">{liveClass.description}</p>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(liveClass.id)}>
                      <Eye className="w-4 h-4 mr-2" />View Details
                    </DropdownMenuItem>
                    {isUpcoming && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/teacher/live-classes/${liveClass.id}/edit`}>
                            <Edit className="w-4 h-4 mr-2" />Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onCopyLink(liveClass.meetingLink)}>
                          <Copy className="w-4 h-4 mr-2" />Copy Link
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a href={liveClass.meetingLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />Start Class
                          </a>
                        </DropdownMenuItem>
                      </>
                    )}
                    {liveClass.recordingUrl && (
                      <DropdownMenuItem asChild>
                        <a href={liveClass.recordingUrl} target="_blank" rel="noopener noreferrer">
                          <Play className="w-4 h-4 mr-2" />View Recording
                        </a>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => onDelete(liveClass.id)}>
                      <Trash2 className="w-4 h-4 mr-2" />Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-3 md:gap-6 mt-3 md:mt-4 flex-wrap text-xs md:text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span>{liveClass.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  <span>{liveClass.registeredCount}/{liveClass.maxParticipants} registered</span>
                </div>
                {liveClass.status === 'completed' && liveClass.attendees > 0 && (
                  <div className="flex items-center gap-1.5 text-emerald-500">
                    <Users className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>{liveClass.attendees} attended</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
