"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Users,
  BookOpen,
  Wallet,
  Star,
  Video,
  FileText,
  Calendar,
  Play,
  Clock,
  ArrowUpRight,
  Plus,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useTeacherStore } from "@/lib/teacher-store"

export default function TeacherDashboard() {
  const { courses, liveClasses, students, assignments, earnings } = useTeacherStore()

  const stats = [
    {
      title: "Total Students",
      value: students.length.toString(),
      change: "+24",
      changeLabel: "this month",
      icon: Users,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Active Courses",
      value: courses.filter(c => c.status === "published").length.toString(),
      change: "+1",
      changeLabel: "new course",
      icon: BookOpen,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Total Earnings",
      value: `Rs. ${(earnings.totalEarnings / 1000).toFixed(0)}K`,
      change: "+18.5%",
      changeLabel: "vs last month",
      icon: Wallet,
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Average Rating",
      value: "4.9",
      change: "98%",
      changeLabel: "positive reviews",
      icon: Star,
      color: "from-amber-500 to-orange-600",
    },
  ]

  const upcomingClasses = liveClasses.filter(c => c.status === "scheduled").slice(0, 3)
  const recentStudents = students.slice(0, 4)
  const pendingAssignments = assignments.filter(a => a.status === "published").slice(0, 2)

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Teacher Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Prof. Ahmad Khan!</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <Button variant="outline" asChild className="justify-center">
            <Link href="/dashboard/teacher/live-classes/schedule">
              <Video className="w-4 h-4 mr-2" />
              <span className="sm:inline">Start Live Class</span>
            </Link>
          </Button>
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 justify-center" asChild>
            <Link href="/dashboard/teacher/courses/create">
              <Plus className="w-4 h-4 mr-2" />
              Create Course
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border hover:shadow-lg transition-shadow h-full">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center gap-1 text-xs md:text-sm text-emerald-500">
                      <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4" />
                      {stat.change}
                    </div>
                    <div className="text-[10px] md:text-xs text-muted-foreground">{stat.changeLabel}</div>
                  </div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.title}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* My Courses */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg md:text-xl">My Courses</CardTitle>
              <CardDescription>Manage and monitor your courses</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/teacher/courses">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 md:space-y-4">
              {courses.slice(0, 3).map((course) => (
                <Link
                  key={course.id}
                  href={`/dashboard/teacher/courses/${course.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors gap-3"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-foreground text-sm md:text-base truncate">{course.title}</div>
                      <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-1 text-xs md:text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {course.enrolledStudents} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Play className="w-3 h-3" />
                          {course.lessons?.length || 0} lessons
                        </span>
                        {course.rating > 0 && (
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {course.rating}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                    <Badge variant={course.status === "published" ? "default" : "secondary"}>
                      {course.status}
                    </Badge>
                    <div className="text-sm font-medium text-foreground">Rs. {(course.price * (course.enrolledStudents || 0)).toLocaleString()}</div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="w-5 h-5 text-indigo-500" />
              Upcoming Classes
            </CardTitle>
            <CardDescription>Your scheduled live sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 md:space-y-4">
              {upcomingClasses.length > 0 ? (
                upcomingClasses.map((classItem) => (
                  <Link 
                    key={classItem.id} 
                    href={`/dashboard/teacher/live-classes/${classItem.id}`}
                    className="block p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground truncate pr-2">{classItem.title}</span>
                      <Badge variant="outline" className="text-xs shrink-0">
                        {classItem.duration}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">{classItem.courseName}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-indigo-400">
                        <Clock className="w-3 h-3" />
                        {classItem.date} {classItem.time}
                      </span>
                      <span className="text-muted-foreground">
                        {classItem.registeredCount || 0} registered
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <Calendar className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No upcoming classes</p>
                </div>
              )}
            </div>
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/dashboard/teacher/live-classes/schedule">
                <Video className="w-4 h-4 mr-2" />
                Schedule New Class
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Recent Students */}
        <Card className="border-border">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">Recent Student Activity</CardTitle>
              <CardDescription>Students actively learning</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/teacher/students">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center gap-3 md:gap-4"
                >
                  <Avatar className="h-9 w-9 md:h-10 md:w-10">
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs md:text-sm">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-foreground text-sm truncate">{student.name}</div>
                      <span className="text-xs text-muted-foreground ml-2 shrink-0">{student.lastActive}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mb-1 truncate">{student.enrolledCourse}</div>
                    <div className="flex items-center gap-2">
                      <Progress value={student.progress} className="flex-1 h-1.5" />
                      <span className="text-xs text-muted-foreground">{student.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Assignments */}
        <Card className="border-border">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5 text-purple-500" />
                Pending Assignments
              </CardTitle>
              <CardDescription>Submissions awaiting review</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/teacher/assignments">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 md:space-y-4">
              {pendingAssignments.length > 0 ? (
                pendingAssignments.map((assignment) => (
                  <Link
                    key={assignment.id}
                    href={`/dashboard/teacher/assignments/${assignment.id}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors gap-2"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-foreground text-sm truncate">{assignment.title}</div>
                      <div className="text-xs md:text-sm text-muted-foreground">{assignment.courseName}</div>
                    </div>
                    <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1">
                      <Badge variant="outline" className="text-xs">
                        {assignment.submissions}/{assignment.totalStudents} submitted
                      </Badge>
                      <div className="text-xs text-amber-500">Due: {assignment.dueDate}</div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <FileText className="w-10 h-10 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No pending assignments</p>
                </div>
              )}
            </div>
            <Button className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-600" asChild>
              <Link href="/dashboard/teacher/assignments/create">
                <FileText className="w-4 h-4 mr-2" />
                Create Assignment
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
