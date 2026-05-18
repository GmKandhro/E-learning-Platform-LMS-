"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  BookOpen,
  Play,
  CheckCircle,
  Clock,
  Search,
  Filter,
  LayoutGrid,
  List,
  Award,
  Calendar,
  TrendingUp,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuthStore } from "@/lib/auth-store"
import { useEnrollmentStore, coursesData } from "@/lib/enrollment-store"

interface EnrolledCourse {
  id: string
  title: string
  instructor: string
  progress: number
  lessonsCompleted: number
  totalLessons: number
  lastAccessed: string
  category: string
  status: "in-progress" | "completed" | "pending"
  enrolledDate: string
  completedDate?: string
  certificateId?: string
}

export default function StudentCoursesPage() {
  const { user } = useAuthStore()
  const { getEnrollmentsByUser } = useEnrollmentStore()
  
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("recent")

  // Get user's enrollments and map them to course data
  const enrolledCourses = useMemo(() => {
    if (!user) return []
    
    const userEnrollments = getEnrollmentsByUser(user.id)
    
    return userEnrollments
      .filter(e => e.status === "active" || e.status === "completed")
      .map(enrollment => {
        const course = coursesData.find(c => c.id === enrollment.courseId)
        if (!course) return null
        
        return {
          id: course.id,
          title: course.title,
          instructor: course.instructor,
          progress: enrollment.progress,
          lessonsCompleted: Math.floor((enrollment.progress / 100) * course.lessonsCount),
          totalLessons: course.lessonsCount,
          lastAccessed: enrollment.status === "completed" ? "Completed" : "Recently",
          category: course.category,
          status: enrollment.status === "completed" ? "completed" : "in-progress" as const,
          enrolledDate: new Date(enrollment.createdAt).toISOString().split('T')[0],
          completedDate: enrollment.completedAt 
            ? new Date(enrollment.completedAt).toISOString().split('T')[0] 
            : undefined,
          certificateId: enrollment.status === "completed" 
            ? `CERT-${new Date().getFullYear()}-${enrollment.id.slice(-4)}` 
            : undefined,
        }
      })
      .filter(Boolean) as EnrolledCourse[]
  }, [user, getEnrollmentsByUser])

  // Get pending enrollments
  const pendingEnrollments = useMemo(() => {
    if (!user) return []
    
    const userEnrollments = getEnrollmentsByUser(user.id)
    
    return userEnrollments
      .filter(e => e.status === "pending")
      .map(enrollment => {
        const course = coursesData.find(c => c.id === enrollment.courseId)
        if (!course) return null
        
        return {
          id: course.id,
          title: course.title,
          instructor: course.instructor,
          category: course.category,
          enrolledDate: new Date(enrollment.createdAt).toISOString().split('T')[0],
        }
      })
      .filter(Boolean)
  }, [user, getEnrollmentsByUser])

  const inProgressCourses = enrolledCourses.filter((c) => c.status === "in-progress")
  const completedCourses = enrolledCourses.filter((c) => c.status === "completed")

  const filteredCourses = (courses: EnrolledCourse[]) => {
    return courses.filter((course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const CourseCard = ({ course }: { course: EnrolledCourse }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group"
    >
      <Link href={`/dashboard/student/courses/${course.id}/learn`}>
        <Card className="border-border hover:shadow-lg transition-all hover:border-indigo-500/50 overflow-hidden">
          {/* Course Thumbnail */}
          <div className="h-40 bg-gradient-to-br from-indigo-600 to-purple-700 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                {course.status === "completed" ? (
                  <CheckCircle className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </div>
            </div>
            <Badge
              className="absolute top-3 right-3"
              variant={course.status === "completed" ? "default" : "secondary"}
            >
              {course.status === "completed" ? "Completed" : "In Progress"}
            </Badge>
            {course.status === "in-progress" && (
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center justify-between text-white text-xs mb-1">
                  <span>
                    {course.lessonsCompleted}/{course.totalLessons} lessons
                  </span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5 bg-white/20" />
              </div>
            )}
          </div>

          {/* Course Info */}
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-indigo-500 transition-colors">
              {course.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <Badge variant="outline" className="text-xs">
                {course.category}
              </Badge>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              {course.status === "completed" ? (
                <>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Certificate Available
                  </span>
                  <Button size="sm" variant="outline" className="h-7 text-xs">
                    View
                  </Button>
                </>
              ) : (
                <>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.lastAccessed}
                  </span>
                  <Button
                    size="sm"
                    className="h-7 text-xs bg-gradient-to-r from-indigo-500 to-purple-600"
                  >
                    Continue
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )

  const CourseListItem = ({ course }: { course: EnrolledCourse }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Link href={`/dashboard/student/courses/${course.id}/learn`}>
        <Card className="border-border hover:shadow-md transition-all hover:border-indigo-500/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              {/* Thumbnail */}
              <div className="w-24 h-16 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0">
                {course.status === "completed" ? (
                  <CheckCircle className="w-6 h-6 text-white" />
                ) : (
                  <Play className="w-6 h-6 text-white ml-0.5" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-indigo-500 truncate">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{course.instructor}</p>
                  </div>
                  <Badge
                    variant={course.status === "completed" ? "default" : "secondary"}
                  >
                    {course.status === "completed" ? "Completed" : `${course.progress}%`}
                  </Badge>
                </div>
                {course.status === "in-progress" && (
                  <div className="mt-2">
                    <Progress value={course.progress} className="h-1.5" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {course.lessonsCompleted}/{course.totalLessons} lessons completed
                    </p>
                  </div>
                )}
              </div>

              {/* Action */}
              <Button
                size="sm"
                className={
                  course.status === "completed"
                    ? ""
                    : "bg-gradient-to-r from-indigo-500 to-purple-600"
                }
                variant={course.status === "completed" ? "outline" : "default"}
              >
                {course.status === "completed" ? "View Certificate" : "Continue"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )

  // Empty state when no courses
  if (enrolledCourses.length === 0 && pendingEnrollments.length === 0) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Courses</h1>
            <p className="text-muted-foreground mt-1">
              Track your learning progress and continue where you left off
            </p>
          </div>
          <Button
            className="bg-gradient-to-r from-indigo-500 to-purple-600"
            asChild
          >
            <Link href="/courses">
              <BookOpen className="w-4 h-4 mr-2" />
              Browse Courses
            </Link>
          </Button>
        </div>

        <Card className="border-border">
          <CardContent className="py-16 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No courses yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              You haven&apos;t enrolled in any courses yet. Browse our catalog to find courses that match your learning goals.
            </p>
            <Button
              className="bg-gradient-to-r from-indigo-500 to-purple-600"
              asChild
            >
              <Link href="/courses">
                <BookOpen className="w-4 h-4 mr-2" />
                Browse Courses
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Courses</h1>
          <p className="text-muted-foreground mt-1">
            Track your learning progress and continue where you left off
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-indigo-500 to-purple-600"
          asChild
        >
          <Link href="/courses">
            <BookOpen className="w-4 h-4 mr-2" />
            Browse More Courses
          </Link>
        </Button>
      </div>

      {/* Pending Enrollments Banner */}
      {pendingEnrollments.length > 0 && (
        <Card className="border-amber-500/50 bg-amber-500/5">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">
                  {pendingEnrollments.length} Enrollment{pendingEnrollments.length > 1 ? 's' : ''} Pending Approval
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Your payment is being verified. You&apos;ll get access once approved.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {pendingEnrollments.map(pe => (
                    <Badge key={pe?.id} variant="outline" className="text-xs">
                      {pe?.title}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{enrolledCourses.length}</div>
              <div className="text-xs text-muted-foreground">Total Courses</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{inProgressCourses.length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{completedCourses.length}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{completedCourses.length}</div>
              <div className="text-xs text-muted-foreground">Certificates</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search your courses..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recently Accessed</SelectItem>
              <SelectItem value="progress">Progress</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
              <SelectItem value="enrolled">Enrolled Date</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center border border-border rounded-md">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-r-none"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-l-none"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Course Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">
            All Courses ({enrolledCourses.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({inProgressCourses.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCourses.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          {filteredCourses(enrolledCourses).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-medium text-foreground">No courses found</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Try adjusting your search query
                </p>
              </CardContent>
            </Card>
          ) : viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses(enrolledCourses).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCourses(enrolledCourses).map((course) => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="in-progress">
          {filteredCourses(inProgressCourses).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-medium text-foreground">No courses in progress</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Start learning a course to see it here
                </p>
              </CardContent>
            </Card>
          ) : viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses(inProgressCourses).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCourses(inProgressCourses).map((course) => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed">
          {filteredCourses(completedCourses).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <Award className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="font-medium text-foreground">No completed courses yet</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Complete a course to earn your certificate
                </p>
              </CardContent>
            </Card>
          ) : viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses(completedCourses).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCourses(completedCourses).map((course) => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
