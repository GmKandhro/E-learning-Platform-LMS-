"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  BookOpen,
  Award,
  Clock,
  Play,
  Calendar,
  TrendingUp,
  Star,
  CheckCircle,
  ArrowRight,
  Video,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

// Mock data for student dashboard
const stats = [
  {
    title: "Enrolled Courses",
    value: "4",
    description: "2 in progress",
    icon: BookOpen,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Completed Courses",
    value: "2",
    description: "100% completion",
    icon: CheckCircle,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Certificates Earned",
    value: "2",
    description: "View certificates",
    icon: Award,
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Total Watch Time",
    value: "48h",
    description: "This month",
    icon: Clock,
    color: "from-amber-500 to-orange-600",
  },
]

const enrolledCourses = [
  {
    id: 1,
    title: "CSS English Essay Writing Masterclass",
    instructor: "Prof. Ahmad Khan",
    progress: 65,
    lessonsCompleted: 31,
    totalLessons: 48,
    thumbnail: null,
    nextLesson: "Essay Structure - Part 2",
    lastAccessed: "2 hours ago",
  },
  {
    id: 2,
    title: "PMS English Precis & Comprehension",
    instructor: "Dr. Sarah Ahmed",
    progress: 42,
    lessonsCompleted: 15,
    totalLessons: 36,
    thumbnail: null,
    nextLesson: "Comprehension Techniques",
    lastAccessed: "1 day ago",
  },
  {
    id: 3,
    title: "English Grammar Fundamentals",
    instructor: "Ms. Fatima Ali",
    progress: 100,
    lessonsCompleted: 60,
    totalLessons: 60,
    thumbnail: null,
    nextLesson: null,
    lastAccessed: "Completed",
    completed: true,
  },
]

const upcomingClasses = [
  {
    id: 1,
    title: "Essay Structure Workshop",
    course: "CSS English Essay Writing",
    instructor: "Prof. Ahmad Khan",
    time: "Today, 3:00 PM",
    duration: "90 min",
  },
  {
    id: 2,
    title: "Precis Writing Techniques",
    course: "PMS English Precis",
    instructor: "Dr. Sarah Ahmed",
    time: "Tomorrow, 5:00 PM",
    duration: "60 min",
  },
]

const recommendedCourses = [
  {
    id: 4,
    title: "IELTS Preparation Complete Course",
    instructor: "Mr. Hassan Raza",
    rating: 4.9,
    students: 2100,
    price: 20000,
    originalPrice: 35000,
  },
  {
    id: 5,
    title: "Advanced Essay Techniques",
    instructor: "Prof. Ahmad Khan",
    rating: 4.8,
    students: 850,
    price: 12000,
    originalPrice: 18000,
  },
]

const recentActivity = [
  { id: 1, action: "Completed lesson", item: "Essay Introduction Tips", time: "2 hours ago", icon: CheckCircle },
  { id: 2, action: "Started quiz", item: "Grammar Quiz #5", time: "Yesterday", icon: Play },
  { id: 3, action: "Earned certificate", item: "Grammar Fundamentals", time: "3 days ago", icon: Award },
  { id: 4, action: "Joined live class", item: "Essay Workshop", time: "1 week ago", icon: Video },
]

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Ali Hassan! Continue your learning journey.</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700" asChild>
          <Link href="/courses">
            Browse More Courses
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.title}</div>
                    <div className="text-xs text-muted-foreground">{stat.description}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Continue Learning Section */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              Continue Learning
            </CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/student/courses">View All My Courses</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.filter(c => !c.completed).map((course) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group"
              >
                <Link href={`/dashboard/student/courses/${course.id}/learn`}>
                  <div className="bg-secondary/50 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:bg-secondary">
                    {/* Course Thumbnail */}
                    <div className="h-32 bg-gradient-to-br from-indigo-600 to-purple-700 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 text-white ml-1" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="flex items-center justify-between text-white text-xs">
                          <span>{course.lessonsCompleted}/{course.totalLessons} lessons</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-1.5 mt-1 bg-white/20" />
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="p-4">
                      <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-indigo-500 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                        <span className="text-xs text-muted-foreground">
                          Next: {course.nextLesson}
                        </span>
                        <ArrowRight className="w-4 h-4 text-indigo-500" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Live Classes */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-500" />
              Upcoming Live Classes
            </CardTitle>
            <CardDescription>Don&apos;t miss your scheduled sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((classItem) => (
                <div
                  key={classItem.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                      <Video className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{classItem.title}</div>
                      <div className="text-sm text-muted-foreground">{classItem.course}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-[10px] bg-indigo-500 text-white">
                            {classItem.instructor.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-muted-foreground">{classItem.instructor}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-2">
                      {classItem.duration}
                    </Badge>
                    <div className="text-sm font-medium text-indigo-500">{classItem.time}</div>
                    <Button size="sm" className="mt-2 bg-gradient-to-r from-indigo-500 to-purple-600">
                      Set Reminder
                    </Button>
                  </div>
                </div>
              ))}
              {upcomingClasses.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No upcoming classes scheduled
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your learning timeline</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                    <activity.icon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <div className="text-sm text-foreground">{activity.action}</div>
                    <div className="text-xs text-muted-foreground">{activity.item}</div>
                    <div className="text-xs text-muted-foreground mt-1">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Courses */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recommended For You</CardTitle>
            <CardDescription>Based on your learning history</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/courses">Browse All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {recommendedCourses.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground group-hover:text-indigo-500 transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        {course.rating}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {course.students.toLocaleString()} students
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-foreground">
                      Rs. {course.price.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground line-through">
                      Rs. {course.originalPrice.toLocaleString()}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
