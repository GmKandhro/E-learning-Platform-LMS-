"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Users, Video, Copy, ExternalLink, Edit, Trash2, Play, UserCheck, MessageSquare, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useTeacherStore } from "@/lib/teacher-store"
import { toast } from "sonner"

interface Attendee {
  id: string
  name: string
  avatar: string
  joinedAt: string
  leftAt?: string
  duration: string
  status: "present" | "left" | "absent"
}

const mockAttendees: Attendee[] = [
  { id: "1", name: "Ahmed Hassan", avatar: "", joinedAt: "10:00 AM", duration: "45 min", status: "present" },
  { id: "2", name: "Sara Ali", avatar: "", joinedAt: "10:02 AM", leftAt: "10:30 AM", duration: "28 min", status: "left" },
  { id: "3", name: "Omar Khan", avatar: "", joinedAt: "10:05 AM", duration: "40 min", status: "present" },
  { id: "4", name: "Fatima Zahra", avatar: "", joinedAt: "10:01 AM", duration: "44 min", status: "present" },
  { id: "5", name: "Yusuf Ahmed", avatar: "", joinedAt: "-", duration: "-", status: "absent" },
]

export default function LiveClassDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { liveClasses, deleteLiveClass } = useTeacherStore()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const liveClass = liveClasses.find(c => c.id === params.classId) || {
    id: params.classId as string,
    title: "Introduction to React Hooks",
    courseName: "Web Development Masterclass",
    courseId: "course-1",
    date: "2024-01-25",
    time: "10:00 AM",
    duration: "1 hour",
    status: "scheduled" as const,
    platform: "Zoom" as const,
    meetingLink: "https://zoom.us/j/123456789",
    meetingId: "123-456-789",
    passcode: "abc123",
    description: "In this live session, we'll cover React Hooks including useState, useEffect, and custom hooks.",
    maxParticipants: 50,
    registeredCount: 32
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(liveClass.meetingLink || "")
    toast.success("Meeting link copied to clipboard!")
  }

  const handleDelete = () => {
    deleteLiveClass(liveClass.id)
    router.push("/dashboard/teacher/live-classes")
    toast.success("Live class deleted successfully")
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "live":
        return <Badge className="bg-red-500 text-white animate-pulse">LIVE NOW</Badge>
      case "scheduled":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">Scheduled</Badge>
      case "completed":
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Completed</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return null
    }
  }

  const getPlatformIcon = (platform: string) => {
    return <Video className="h-5 w-5" />
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex items-start gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="shrink-0"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  {liveClass.title}
                </h1>
                {getStatusBadge(liveClass.status)}
              </div>
              <p className="text-muted-foreground">{liveClass.courseName}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:justify-end">
            {liveClass.status === "scheduled" && (
              <>
                <Button className="flex-1 sm:flex-none" onClick={() => window.open(liveClass.meetingLink, "_blank")}>
                  <Play className="h-4 w-4 mr-2" />
                  Start Class
                </Button>
                <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => router.push(`/dashboard/teacher/live-classes/${liveClass.id}/edit`)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </>
            )}
            {liveClass.status === "live" && (
              <Button onClick={() => window.open(liveClass.meetingLink, "_blank")}>
                <Video className="h-4 w-4 mr-2" />
                Join Class
              </Button>
            )}
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="text-destructive hover:bg-destructive/10">
                  <Trash2 className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Delete</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete Live Class</DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground">
                  Are you sure you want to delete this live class? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" onClick={handleDelete}>
                    Delete
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium text-sm truncate">{liveClass.date}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className="font-medium text-sm truncate">{liveClass.time}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Registered</p>
                  <p className="font-medium text-sm">{liveClass.registeredCount || 0}/{liveClass.maxParticipants || 50}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  {getPlatformIcon(liveClass.platform)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Platform</p>
                  <p className="font-medium text-sm">{liveClass.platform}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="details" className="space-y-4">
          <TabsList className="w-full sm:w-auto grid grid-cols-3 sm:flex">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="attendees">Attendees</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="details">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Meeting Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Meeting Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground text-sm">Meeting Link</Label>
                    <div className="flex gap-2">
                      <Input value={liveClass.meetingLink} readOnly className="flex-1" />
                      <Button variant="outline" size="icon" onClick={handleCopyLink}>
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => window.open(liveClass.meetingLink, "_blank")}>
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {liveClass.meetingId && (
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-sm">Meeting ID</Label>
                      <div className="flex gap-2">
                        <Input value={liveClass.meetingId} readOnly className="flex-1" />
                        <Button variant="outline" size="icon" onClick={() => {
                          navigator.clipboard.writeText(liveClass.meetingId || "")
                          toast.success("Meeting ID copied!")
                        }}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {liveClass.passcode && (
                    <div className="space-y-2">
                      <Label className="text-muted-foreground text-sm">Passcode</Label>
                      <div className="flex gap-2">
                        <Input value={liveClass.passcode} readOnly className="flex-1" />
                        <Button variant="outline" size="icon" onClick={() => {
                          navigator.clipboard.writeText(liveClass.passcode || "")
                          toast.success("Passcode copied!")
                        }}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {liveClass.description || "No description provided."}
                  </p>

                  <div className="mt-6 pt-6 border-t space-y-3">
                    <h4 className="font-medium">Quick Actions</h4>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Send Reminder
                      </Button>
                      <Button variant="outline" size="sm">
                        <UserCheck className="h-4 w-4 mr-2" />
                        View Registrations
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendees">
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <CardTitle className="text-lg">Attendance ({mockAttendees.filter(a => a.status !== "absent").length}/{mockAttendees.length})</CardTitle>
                <Button variant="outline" size="sm">
                  Export Attendance
                </Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b text-sm text-muted-foreground">
                        <th className="text-left py-3 px-2">Student</th>
                        <th className="text-left py-3 px-2 hidden sm:table-cell">Joined At</th>
                        <th className="text-left py-3 px-2 hidden md:table-cell">Duration</th>
                        <th className="text-left py-3 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockAttendees.map((attendee) => (
                        <tr key={attendee.id} className="border-b last:border-0">
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={attendee.avatar} />
                                <AvatarFallback className="text-xs">
                                  {attendee.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                <p className="font-medium text-sm truncate">{attendee.name}</p>
                                <p className="text-xs text-muted-foreground sm:hidden">
                                  {attendee.joinedAt}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-2 hidden sm:table-cell text-sm">{attendee.joinedAt}</td>
                          <td className="py-3 px-2 hidden md:table-cell text-sm">{attendee.duration}</td>
                          <td className="py-3 px-2">
                            <Badge
                              variant={attendee.status === "present" ? "default" : attendee.status === "left" ? "secondary" : "destructive"}
                              className="text-xs"
                            >
                              {attendee.status === "present" ? "Present" : attendee.status === "left" ? "Left" : "Absent"}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Class Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Maximum Participants</Label>
                    <Input type="number" value={liveClass.maxParticipants || 50} readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label>Duration</Label>
                    <Input value={liveClass.duration} readOnly />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Recording</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Auto-record enabled</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t flex flex-wrap gap-2">
                  <Button variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    Advanced Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
