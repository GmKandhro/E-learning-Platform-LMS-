"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Users,
  Mail,
  BookOpen,
  Clock,
  MoreVertical,
  Eye,
  MessageSquare,
  Download,
  TrendingUp,
  Award,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTeacherStore } from "@/lib/teacher-store"
import { toast } from "sonner"

export default function StudentsPage() {
  const { students, courses } = useTeacherStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [courseFilter, setCourseFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          student.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCourse = courseFilter === "all" || student.enrolledCourse.toLowerCase().includes(courseFilter.toLowerCase())
    const matchesStatus = statusFilter === "all" || student.status === statusFilter
    return matchesSearch && matchesCourse && matchesStatus
  })

  const totalStudents = students.length
  const activeStudents = students.filter(s => s.status === 'active').length
  const avgProgress = students.length > 0 
    ? Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)
    : 0
  const avgCompletionRate = students.length > 0
    ? Math.round(students.reduce((acc, s) => acc + (s.completedLessons / Math.max(s.totalLessons, 1)), 0) / students.length * 100)
    : 0

  const handleExportCSV = () => {
    toast.success("Student data exported to CSV")
  }

  const handleSendMessage = (studentName: string) => {
    toast.success(`Message dialog opened for ${studentName}`)
  }

  const handleSendEmail = (email: string) => {
    window.open(`mailto:${email}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Students</h1>
          <p className="text-muted-foreground">Track and manage your enrolled students</p>
        </div>
        <Button variant="outline" onClick={handleExportCSV}>
          <Download className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Export CSV</span>
          <span className="sm:hidden">Export</span>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-indigo-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{totalStudents}</div>
                <div className="text-xs text-muted-foreground truncate">Total Students</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{activeStudents}</div>
                <div className="text-xs text-muted-foreground truncate">Active This Week</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-amber-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{avgProgress}%</div>
                <div className="text-xs text-muted-foreground truncate">Avg. Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-3 md:p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-purple-500" />
              </div>
              <div className="min-w-0">
                <div className="text-xl md:text-2xl font-bold">{avgCompletionRate}%</div>
                <div className="text-xs text-muted-foreground truncate">Completion Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={courseFilter} onValueChange={setCourseFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <BookOpen className="w-4 h-4 mr-2" />
            <SelectValue placeholder="All Courses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Courses</SelectItem>
            {courses.map(course => (
              <SelectItem key={course.id} value={course.title}>{course.title}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[140px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Student List */}
      {filteredStudents.length === 0 ? (
        <Card className="border-border">
          <CardContent className="p-8 md:p-12 flex flex-col items-center justify-center text-center">
            <Users className="w-12 h-12 md:w-16 md:h-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No students found</h3>
            <p className="text-muted-foreground">
              {searchQuery || courseFilter !== "all" || statusFilter !== "all"
                ? "Try adjusting your filters"
                : "Your students will appear here once they enroll"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredStudents.map((student, index) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border hover:border-indigo-500/30 transition-colors">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Avatar & Info */}
                    <div className="flex items-start gap-3 md:gap-4 flex-1">
                      <Avatar className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                        <AvatarImage src={student.avatar} alt={student.name} />
                        <AvatarFallback className="bg-indigo-500/20 text-indigo-500 text-sm">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-base md:text-lg text-foreground truncate">
                            {student.name}
                          </span>
                          <Badge 
                            variant={student.status === 'active' ? 'default' : 'secondary'} 
                            className="text-xs"
                          >
                            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{student.email}</p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap text-xs md:text-sm">
                          <Badge variant="outline" className="text-xs truncate max-w-[200px]">
                            {student.enrolledCourse}
                          </Badge>
                          <span className="text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {student.lastActive}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress & Actions */}
                    <div className="flex flex-row sm:flex-col md:flex-row items-center sm:items-end md:items-center gap-4">
                      <div className="flex-1 sm:w-32 md:w-40">
                        <div className="flex items-center justify-between text-xs md:text-sm mb-1">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{student.progress}%</span>
                        </div>
                        <Progress value={student.progress} className="h-2" />
                        <div className="text-[10px] md:text-xs text-muted-foreground mt-1">
                          {student.completedLessons}/{student.totalLessons} lessons
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="flex-shrink-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleSendMessage(student.name)}>
                            <MessageSquare className="w-4 h-4 mr-2" />Send Message
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleSendEmail(student.email)}>
                            <Mail className="w-4 h-4 mr-2" />Send Email
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
