"use client"

import { motion } from "framer-motion"
import {
  Users,
  BookOpen,
  CreditCard,
  TrendingUp,
  TrendingDown,
  UserCheck,
  UserPlus,
  GraduationCap,
  DollarSign,
  Activity,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAdminStore } from "@/lib/admin-store"
import { useEnrollmentStore } from "@/lib/enrollment-store"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"

// Mock data for charts
const enrollmentData = [
  { month: "Jan", enrollments: 45, revenue: 675000 },
  { month: "Feb", enrollments: 52, revenue: 780000 },
  { month: "Mar", enrollments: 61, revenue: 915000 },
  { month: "Apr", enrollments: 58, revenue: 870000 },
  { month: "May", enrollments: 73, revenue: 1095000 },
  { month: "Jun", enrollments: 85, revenue: 1275000 },
]

const coursePopularityData = [
  { name: "CSS Essay Writing", students: 1250, color: "#6366f1" },
  { name: "IELTS Prep", students: 3200, color: "#8b5cf6" },
  { name: "Grammar", students: 2100, color: "#a855f7" },
  { name: "PMS English", students: 890, color: "#d946ef" },
]

const userGrowthData = [
  { month: "Jan", students: 2100, teachers: 42 },
  { month: "Feb", students: 2280, teachers: 44 },
  { month: "Mar", students: 2450, teachers: 45 },
  { month: "Apr", students: 2620, teachers: 46 },
  { month: "May", students: 2780, teachers: 47 },
  { month: "Jun", students: 2847, teachers: 48 },
]

const categoryDistribution = [
  { name: "CSS Preparation", value: 35, color: "#6366f1" },
  { name: "PMS Preparation", value: 20, color: "#8b5cf6" },
  { name: "IELTS/TOEFL", value: 25, color: "#a855f7" },
  { name: "Grammar", value: 15, color: "#d946ef" },
  { name: "Business English", value: 5, color: "#ec4899" },
]

const recentActivityData = [
  { time: "2 min ago", action: "New enrollment", user: "Muhammad Ali", course: "CSS Essay Writing" },
  { time: "15 min ago", action: "Course completed", user: "Fatima Khan", course: "Grammar Fundamentals" },
  { time: "1 hour ago", action: "New user signup", user: "Hassan Raza", course: null },
  { time: "2 hours ago", action: "Payment received", user: "Sara Ahmed", course: "IELTS Prep" },
  { time: "3 hours ago", action: "Issue resolved", user: "Admin", course: "PMS English" },
]

export default function AnalyticsPage() {
  const { getAnalytics, courses, users, issues } = useAdminStore()
  const { getPendingEnrollments, getActiveEnrollments } = useEnrollmentStore()
  
  const analytics = getAnalytics()
  const pendingEnrollments = getPendingEnrollments()
  const activeEnrollments = getActiveEnrollments()

  const stats = [
    {
      title: "Total Users",
      value: analytics.totalUsers.toLocaleString(),
      change: "+12%",
      changeType: "positive",
      icon: Users,
      color: "from-blue-500 to-indigo-600",
      description: `${analytics.totalStudents} students, ${analytics.totalTeachers} teachers`,
    },
    {
      title: "Total Enrollments",
      value: analytics.totalStudentsEnrolled.toLocaleString(),
      change: "+18%",
      changeType: "positive",
      icon: UserCheck,
      color: "from-emerald-500 to-teal-600",
      description: `${pendingEnrollments.length} pending approval`,
    },
    {
      title: "Active Courses",
      value: analytics.publishedCourses.toString(),
      change: "+3",
      changeType: "positive",
      icon: BookOpen,
      color: "from-purple-500 to-pink-600",
      description: `${analytics.draftCourses} in draft`,
    },
    {
      title: "Total Revenue",
      value: `Rs. ${(analytics.totalRevenue / 1000000).toFixed(1)}M`,
      change: "+23%",
      changeType: "positive",
      icon: DollarSign,
      color: "from-amber-500 to-orange-600",
      description: "All time earnings",
    },
  ]

  const performanceMetrics = [
    { label: "Completion Rate", value: 72, target: 80 },
    { label: "User Satisfaction", value: 94, target: 90 },
    { label: "Course Quality", value: 88, target: 85 },
    { label: "Support Response", value: 96, target: 95 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of platform performance and key metrics
        </p>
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
                <div className="text-xs text-muted-foreground mt-1">{stat.description}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Enrollment Trends */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Enrollment Trends
            </CardTitle>
            <CardDescription>Monthly enrollments and revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                enrollments: { label: "Enrollments", color: "#6366f1" },
                revenue: { label: "Revenue", color: "#8b5cf6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={enrollmentData}>
                  <defs>
                    <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="enrollments"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorEnrollments)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-indigo-500" />
              User Growth
            </CardTitle>
            <CardDescription>Students and teachers over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                students: { label: "Students", color: "#6366f1" },
                teachers: { label: "Teachers", color: "#10b981" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="students"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={{ fill: "#6366f1", strokeWidth: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="teachers"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: "#10b981", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Second Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course Popularity */}
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-500" />
              Course Popularity
            </CardTitle>
            <CardDescription>Students enrolled per course</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                students: { label: "Students", color: "#8b5cf6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={coursePopularityData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-muted-foreground" />
                  <YAxis dataKey="name" type="category" width={120} className="text-muted-foreground text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="students" radius={[0, 4, 4, 0]}>
                    {coursePopularityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-pink-500" />
              Categories
            </CardTitle>
            <CardDescription>Course distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "Percentage" },
              }}
              className="h-[200px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2">
              {categoryDistribution.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-muted-foreground">{cat.name}</span>
                  </div>
                  <span className="font-medium">{cat.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance & Activity Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              Performance Metrics
            </CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {performanceMetrics.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{metric.value}%</span>
                    {metric.value >= metric.target ? (
                      <Badge variant="outline" className="text-emerald-500 border-emerald-500/30 text-xs">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        On Target
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-amber-500 border-amber-500/30 text-xs">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Below Target
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="relative">
                  <Progress value={metric.value} className="h-2" />
                  <div 
                    className="absolute top-0 h-2 w-0.5 bg-foreground/50"
                    style={{ left: `${metric.target}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Current: {metric.value}%</span>
                  <span>Target: {metric.target}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest platform activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivityData.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.action === "New enrollment" ? "bg-emerald-500" :
                    activity.action === "Course completed" ? "bg-blue-500" :
                    activity.action === "New user signup" ? "bg-purple-500" :
                    activity.action === "Payment received" ? "bg-amber-500" :
                    "bg-indigo-500"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm">{activity.action}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {activity.user}
                      {activity.course && (
                        <span className="text-indigo-500"> - {activity.course}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-indigo-500">{analytics.pendingUsers}</div>
            <div className="text-sm text-muted-foreground">Pending Users</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-amber-500">{analytics.openIssues}</div>
            <div className="text-sm text-muted-foreground">Open Issues</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-emerald-500">{analytics.resolvedIssues}</div>
            <div className="text-sm text-muted-foreground">Resolved Issues</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-purple-500">{pendingEnrollments.length}</div>
            <div className="text-sm text-muted-foreground">Pending Enrollments</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
