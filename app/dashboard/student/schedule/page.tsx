"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  Video,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Bell,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"

// Mock schedule data
const upcomingClasses = [
  {
    id: "1",
    title: "Essay Structure Workshop",
    course: "CSS English Essay Writing Masterclass",
    instructor: "Prof. Ahmad Khan",
    date: "Today",
    time: "3:00 PM",
    duration: "90 min",
    meetingLink: "https://zoom.us/j/123456789",
    platform: "Zoom",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Precis Writing Techniques",
    course: "PMS English Precis & Comprehension",
    instructor: "Dr. Sarah Ahmed",
    date: "Tomorrow",
    time: "5:00 PM",
    duration: "60 min",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    platform: "Google Meet",
    status: "upcoming",
  },
  {
    id: "3",
    title: "Grammar Q&A Session",
    course: "English Grammar Fundamentals",
    instructor: "Ms. Fatima Ali",
    date: "Jan 28, 2024",
    time: "4:00 PM",
    duration: "45 min",
    meetingLink: "https://zoom.us/j/987654321",
    platform: "Zoom",
    status: "upcoming",
  },
]

const pastClasses = [
  {
    id: "4",
    title: "Introduction to CSS Essays",
    course: "CSS English Essay Writing Masterclass",
    instructor: "Prof. Ahmad Khan",
    date: "Jan 20, 2024",
    time: "3:00 PM",
    duration: "90 min",
    recordingUrl: "https://zoom.us/rec/123",
    platform: "Zoom",
    status: "completed",
  },
  {
    id: "5",
    title: "Thesis Statement Crafting",
    course: "CSS English Essay Writing Masterclass",
    instructor: "Prof. Ahmad Khan",
    date: "Jan 18, 2024",
    time: "3:00 PM",
    duration: "60 min",
    recordingUrl: "https://zoom.us/rec/456",
    platform: "Zoom",
    status: "completed",
  },
]

const assignments = [
  {
    id: "a1",
    title: "Essay Assignment #3: Current Affairs",
    course: "CSS English Essay Writing Masterclass",
    dueDate: "Feb 15, 2024",
    status: "pending",
    totalMarks: 100,
  },
  {
    id: "a2",
    title: "Precis Practice #5",
    course: "PMS English Precis & Comprehension",
    dueDate: "Feb 20, 2024",
    status: "pending",
    totalMarks: 50,
  },
  {
    id: "a3",
    title: "Grammar Quiz #4",
    course: "English Grammar Fundamentals",
    dueDate: "Feb 10, 2024",
    status: "submitted",
    totalMarks: 30,
    yourMarks: 28,
  },
]

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const currentDate = new Date()

export default function StudentSchedulePage() {
  const [selectedDate, setSelectedDate] = useState(currentDate)
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const start = new Date(currentDate)
    start.setDate(currentDate.getDate() - currentDate.getDay())
    return start
  })

  const getWeekDates = () => {
    const dates = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart)
      date.setDate(currentWeekStart.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const navigateWeek = (direction: "prev" | "next") => {
    const newStart = new Date(currentWeekStart)
    newStart.setDate(currentWeekStart.getDate() + (direction === "next" ? 7 : -7))
    setCurrentWeekStart(newStart)
  }

  const handleSetReminder = (classItem: typeof upcomingClasses[0]) => {
    toast.success(`Reminder set for ${classItem.title}`)
  }

  const handleJoinClass = (link: string) => {
    window.open(link, "_blank")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Schedule</h1>
          <p className="text-muted-foreground mt-1">
            Track your classes, deadlines, and learning activities
          </p>
        </div>
      </div>

      {/* Week Calendar */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              Week View
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => navigateWeek("prev")}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium min-w-[140px] text-center">
                {currentWeekStart.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
              <Button variant="ghost" size="icon" onClick={() => navigateWeek("next")}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {getWeekDates().map((date, index) => {
              const isToday = date.toDateString() === currentDate.toDateString()
              const isSelected = date.toDateString() === selectedDate.toDateString()
              const hasEvents = upcomingClasses.some(c => c.date === "Today" && isToday)
              
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`p-2 sm:p-3 rounded-lg text-center transition-colors relative ${
                    isSelected
                      ? "bg-indigo-500 text-white"
                      : isToday
                        ? "bg-indigo-500/10 text-indigo-500"
                        : "hover:bg-secondary"
                  }`}
                >
                  <div className="text-[10px] sm:text-xs text-muted-foreground mb-1">
                    {weekDays[index]}
                  </div>
                  <div className={`text-sm sm:text-lg font-semibold ${isSelected ? "text-white" : ""}`}>
                    {date.getDate()}
                  </div>
                  {hasEvents && !isSelected && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  )}
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="classes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="classes" className="text-xs sm:text-sm">
            <Video className="w-4 h-4 mr-1.5 hidden sm:inline" />
            Live Classes
          </TabsTrigger>
          <TabsTrigger value="assignments" className="text-xs sm:text-sm">
            <BookOpen className="w-4 h-4 mr-1.5 hidden sm:inline" />
            Assignments
          </TabsTrigger>
          <TabsTrigger value="recordings" className="text-xs sm:text-sm">
            <Clock className="w-4 h-4 mr-1.5 hidden sm:inline" />
            Recordings
          </TabsTrigger>
        </TabsList>

        {/* Live Classes Tab */}
        <TabsContent value="classes" className="space-y-4">
          {upcomingClasses.length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-medium text-foreground">No upcoming classes</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Your scheduled live classes will appear here
                </p>
              </CardContent>
            </Card>
          ) : (
            upcomingClasses.map((classItem, index) => (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-border hover:border-indigo-500/30 transition-colors">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                          <Video className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{classItem.title}</h3>
                          <p className="text-sm text-muted-foreground">{classItem.course}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Avatar className="h-5 w-5">
                              <AvatarFallback className="text-[10px] bg-indigo-500 text-white">
                                {classItem.instructor.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs text-muted-foreground">{classItem.instructor}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="text-left sm:text-right">
                          <Badge variant="outline" className="mb-1">
                            {classItem.platform}
                          </Badge>
                          <div className="text-sm font-medium text-indigo-500">
                            {classItem.date} at {classItem.time}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Duration: {classItem.duration}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetReminder(classItem)}
                            className="flex-1 sm:flex-none"
                          >
                            <Bell className="w-4 h-4 mr-1.5" />
                            Remind
                          </Button>
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 flex-1 sm:flex-none"
                            onClick={() => handleJoinClass(classItem.meetingLink)}
                          >
                            <ExternalLink className="w-4 h-4 mr-1.5" />
                            Join
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </TabsContent>

        {/* Assignments Tab */}
        <TabsContent value="assignments" className="space-y-4">
          {assignments.map((assignment, index) => (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border hover:border-indigo-500/30 transition-colors">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        assignment.status === "submitted"
                          ? "bg-emerald-500/10"
                          : "bg-amber-500/10"
                      }`}>
                        <BookOpen className={`w-5 h-5 ${
                          assignment.status === "submitted"
                            ? "text-emerald-500"
                            : "text-amber-500"
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                        <p className="text-sm text-muted-foreground">{assignment.course}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <Badge variant={assignment.status === "submitted" ? "default" : "secondary"}>
                          {assignment.status === "submitted" ? "Submitted" : "Pending"}
                        </Badge>
                        <div className="text-xs text-muted-foreground mt-1">
                          Due: {assignment.dueDate}
                        </div>
                        {assignment.yourMarks !== undefined && (
                          <div className="text-sm font-medium text-emerald-500">
                            {assignment.yourMarks}/{assignment.totalMarks} marks
                          </div>
                        )}
                      </div>
                      {assignment.status === "pending" && (
                        <Button size="sm" variant="outline">
                          Submit
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        {/* Recordings Tab */}
        <TabsContent value="recordings" className="space-y-4">
          {pastClasses.map((classItem, index) => (
            <motion.div
              key={classItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border hover:border-indigo-500/30 transition-colors">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                        <Video className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{classItem.title}</h3>
                        <p className="text-sm text-muted-foreground">{classItem.course}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {classItem.date} | {classItem.duration}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(classItem.recordingUrl, "_blank")}
                    >
                      <Video className="w-4 h-4 mr-1.5" />
                      Watch Recording
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
