"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Calendar,
  Clock,
  Video,
  Users,
  Loader2,
  ExternalLink,
  Youtube,
  MonitorPlay,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useTeacherStore } from "@/lib/teacher-store"
import { toast } from "sonner"

const platforms = [
  { value: "zoom", label: "Zoom", icon: Video },
  { value: "google-meet", label: "Google Meet", icon: Video },
  { value: "youtube-live", label: "YouTube Live", icon: Youtube },
  { value: "teams", label: "Microsoft Teams", icon: MonitorPlay },
  { value: "other", label: "Other Platform", icon: ExternalLink },
]

const durations = [
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "1 hour" },
  { value: "90", label: "1.5 hours" },
  { value: "120", label: "2 hours" },
  { value: "180", label: "3 hours" },
]

export default function ScheduleClassPage() {
  const router = useRouter()
  const { courses, addLiveClass } = useTeacherStore()
  const [isLoading, setIsLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "none",
    date: "",
    time: "",
    duration: "60",
    platform: "zoom",
    meetingLink: "",
    maxParticipants: "100",
    isRecorded: true,
    isFree: false,
    price: "",
  })

  const publishedCourses = courses.filter(c => c.status === 'published')

  const handleSubmit = () => {
    if (!formData.title) {
      toast.error("Please enter a class title")
      return
    }
    if (!formData.date || !formData.time) {
      toast.error("Please select date and time")
      return
    }
    if (!formData.meetingLink) {
      toast.error("Please enter a meeting link")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const scheduledAt = new Date(`${formData.date}T${formData.time}`)
      
      addLiveClass({
        title: formData.title,
        description: formData.description,
        courseId: formData.courseId === 'none' ? undefined : formData.courseId,
        scheduledAt: scheduledAt.toISOString(),
        duration: Number(formData.duration),
        platform: formData.platform,
        meetingLink: formData.meetingLink,
        maxParticipants: Number(formData.maxParticipants),
        isRecorded: formData.isRecorded,
        isFree: formData.isFree,
        price: formData.isFree ? undefined : Number(formData.price) || undefined,
      })

      setIsLoading(false)
      toast.success("Live class scheduled successfully!")
      router.push("/dashboard/teacher/live-classes")
    }, 1000)
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/teacher/live-classes">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Schedule Live Class</h1>
          <p className="text-sm text-muted-foreground">Create a new live session for your students</p>
        </div>
      </div>

      {/* Form */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Class Details</CardTitle>
          <CardDescription>Provide the basic information about your live class</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Class Title *</Label>
            <Input
              id="title"
              placeholder="e.g., CSS Essay Writing Workshop - Live Session"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what students will learn in this live session"
              className="resize-none min-h-[100px]"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Link to Course (Optional)</Label>
            <Select value={formData.courseId} onValueChange={(value) => setFormData({ ...formData, courseId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a course (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No course linked</SelectItem>
                {publishedCourses.map(course => (
                  <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Link this class to a course for enrolled students</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Schedule & Duration</CardTitle>
          <CardDescription>Set when your live class will take place</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />Date *
              </Label>
              <Input
                id="date"
                type="date"
                min={today}
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />Time *
              </Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Duration</Label>
            <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {durations.map(d => (
                  <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.date && formData.time && (
            <div className="p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <div className="flex items-center gap-2 text-indigo-500">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">
                  {new Date(`${formData.date}T${formData.time}`).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Meeting Platform</CardTitle>
          <CardDescription>Configure your meeting platform settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Platform</Label>
            <Select value={formData.platform} onValueChange={(value) => setFormData({ ...formData, platform: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {platforms.map(p => (
                  <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="meetingLink" className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />Meeting Link *
            </Label>
            <Input
              id="meetingLink"
              placeholder="https://zoom.us/j/..."
              value={formData.meetingLink}
              onChange={(e) => setFormData({ ...formData, meetingLink: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">Paste your meeting link from {platforms.find(p => p.value === formData.platform)?.label || 'your platform'}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="maxParticipants" className="flex items-center gap-2">
              <Users className="w-4 h-4" />Max Participants
            </Label>
            <Input
              id="maxParticipants"
              type="number"
              min="1"
              max="1000"
              value={formData.maxParticipants}
              onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
            <div>
              <Label>Record Session</Label>
              <p className="text-xs text-muted-foreground">Save the recording for students who miss the live class</p>
            </div>
            <Switch
              checked={formData.isRecorded}
              onCheckedChange={(checked) => setFormData({ ...formData, isRecorded: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
          <CardDescription>Set pricing for this live class</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
            <div>
              <Label>Free Class</Label>
              <p className="text-xs text-muted-foreground">Make this class free for all students</p>
            </div>
            <Switch
              checked={formData.isFree}
              onCheckedChange={(checked) => setFormData({ ...formData, isFree: checked })}
            />
          </div>

          {!formData.isFree && (
            <div className="space-y-2">
              <Label htmlFor="price">Price (PKR)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rs.</span>
                <Input
                  id="price"
                  type="number"
                  placeholder="500"
                  className="pl-10"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button variant="outline" asChild className="flex-1 sm:flex-none">
          <Link href="/dashboard/teacher/live-classes">Cancel</Link>
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 sm:flex-none bg-gradient-to-r from-indigo-500 to-purple-600"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />Scheduling...
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4 mr-2" />Schedule Class
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
