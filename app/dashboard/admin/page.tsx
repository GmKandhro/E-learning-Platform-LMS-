"use client"

import { motion } from "framer-motion"
import {
  Users,
  BookOpen,
  CreditCard,
  TrendingUp,
  UserCheck,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { useEnrollmentStore, coursesData, type EnrollmentWithCourse } from "@/lib/enrollment-store"
import { useAuthStore } from "@/lib/auth-store"
import { format } from "date-fns"

// Mock data for admin dashboard
const stats = [
  {
    title: "Total Students",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Users,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Total Teachers",
    value: "48",
    change: "+2",
    changeType: "positive" as const,
    icon: UserCheck,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Active Courses",
    value: "56",
    change: "+5",
    changeType: "positive" as const,
    icon: BookOpen,
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Monthly Revenue",
    value: "Rs. 4.2M",
    change: "+18.2%",
    changeType: "positive" as const,
    icon: CreditCard,
    color: "from-amber-500 to-orange-600",
  },
]

const pendingApprovals = [
  {
    id: 1,
    name: "Muhammad Ali",
    email: "ali@example.com",
    course: "CSS English Essay Writing",
    amount: "Rs. 15,000",
    date: "2 hours ago",
  },
  {
    id: 2,
    name: "Fatima Khan",
    email: "fatima@example.com",
    course: "PMS English Precis",
    amount: "Rs. 12,000",
    date: "4 hours ago",
  },
  {
    id: 3,
    name: "Hassan Raza",
    email: "hassan@example.com",
    course: "IELTS Complete Course",
    amount: "Rs. 20,000",
    date: "6 hours ago",
  },
]

const recentEnrollments = [
  { id: 1, name: "Ahmed Zain", course: "CSS English Essay Writing", progress: 45, status: "active" },
  { id: 2, name: "Sara Ali", course: "Grammar Fundamentals", progress: 78, status: "active" },
  { id: 3, name: "Usman Shah", course: "IELTS Preparation", progress: 23, status: "active" },
  { id: 4, name: "Ayesha Noor", course: "PMS English Precis", progress: 92, status: "completing" },
]

const recentIssues = [
  { id: 1, title: "Video not loading in Lesson 5", course: "CSS Essay Writing", priority: "high", status: "open" },
  { id: 2, title: "PDF download failed", course: "Grammar Course", priority: "medium", status: "in-progress" },
  { id: 3, title: "Quiz score not saved", course: "IELTS Course", priority: "high", status: "open" },
]

export default function AdminDashboard() {
  const { user } = useAuthStore()
  const { getPendingEnrollments, getActiveEnrollments, approveEnrollment, rejectEnrollment } = useEnrollmentStore()
  
  const pendingEnrollments = getPendingEnrollments()
  const activeEnrollments = getActiveEnrollments()
  
  const handleApprove = (enrollmentId: string) => {
    if (user) {
      approveEnrollment(enrollmentId, user.id)
    }
  }
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s what&apos;s happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <TrendingUp className="w-4 h-4 mr-2" />
            View Reports
          </Button>
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
            + Add Course
          </Button>
        </div>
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
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.changeType === "positive" ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {stat.changeType === "positive" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.title}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pending Approvals */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Pending Payment Approvals
                {pendingEnrollments.length > 0 && (
                  <Badge className="bg-amber-500 text-white ml-2">{pendingEnrollments.length}</Badge>
                )}
              </CardTitle>
              <CardDescription>Students waiting for enrollment approval</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/admin/payments">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingEnrollments.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Clock className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>No pending approvals</p>
                <p className="text-sm">New enrollment requests will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingEnrollments.slice(0, 3).map((enrollment: EnrollmentWithCourse) => {
                  const course = coursesData.find(c => c.id === enrollment.courseId)
                  return (
                    <div
                      key={enrollment.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                            U
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-foreground">User #{enrollment.userId.slice(-6)}</div>
                          <div className="text-sm text-muted-foreground">{course?.title || "Unknown Course"}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">Rs. {enrollment.amountPaid.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          {format(new Date(enrollment.createdAt), "MMM d, h:mm a")}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-red-500 hover:text-red-600"
                          onClick={() => rejectEnrollment(enrollment.id)}
                        >
                          Reject
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-emerald-500 hover:bg-emerald-600"
                          onClick={() => handleApprove(enrollment.id)}
                        >
                          Approve
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Issues */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Recent Issues
            </CardTitle>
            <CardDescription>Reported problems from students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentIssues.map((issue) => (
                <div key={issue.id} className="p-3 rounded-lg bg-secondary/50">
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={issue.priority === "high" ? "destructive" : "secondary"}
                      className="text-xs"
                    >
                      {issue.priority}
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={issue.status === "open" ? "text-amber-500 border-amber-500" : "text-blue-500 border-blue-500"}
                    >
                      {issue.status}
                    </Badge>
                  </div>
                  <div className="font-medium text-sm text-foreground">{issue.title}</div>
                  <div className="text-xs text-muted-foreground mt-1">{issue.course}</div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/dashboard/admin/issues">View All Issues</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Enrollments */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Enrollments</CardTitle>
            <CardDescription>Active students and their progress</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/admin/users">View All Students</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEnrollments.map((enrollment) => (
              <div
                key={enrollment.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50"
              >
                <Avatar>
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    {enrollment.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-medium text-foreground">{enrollment.name}</div>
                    <Badge variant={enrollment.status === "completing" ? "default" : "secondary"}>
                      {enrollment.status === "completing" ? "Almost Done" : "In Progress"}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">{enrollment.course}</div>
                  <div className="flex items-center gap-3">
                    <Progress value={enrollment.progress} className="flex-1 h-2" />
                    <span className="text-sm font-medium text-foreground">{enrollment.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
