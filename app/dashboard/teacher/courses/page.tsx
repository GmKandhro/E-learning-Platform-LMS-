"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Plus,
  Search,
  Filter,
  BookOpen,
  Users,
  Star,
  MoreVertical,
  Edit,
  Eye,
  Trash2,
  EyeOff,
  BarChart,
  Video,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useTeacherStore } from "@/lib/teacher-store"
import { toast } from "sonner"

export default function TeacherCoursesPage() {
  const { courses, deleteCourse, publishCourse, unpublishCourse } = useTeacherStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [courseToDelete, setCourseToDelete] = useState<string | null>(null)

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || course.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleDelete = () => {
    if (courseToDelete) {
      deleteCourse(courseToDelete)
      toast.success("Course deleted successfully")
      setCourseToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleTogglePublish = (courseId: string, currentStatus: string) => {
    if (currentStatus === 'published') {
      unpublishCourse(courseId)
      toast.success("Course unpublished")
    } else {
      publishCourse(courseId)
      toast.success("Course published")
    }
  }

  const publishedCount = courses.filter(c => c.status === 'published').length
  const draftCount = courses.filter(c => c.status === 'draft').length
  const totalStudents = courses.reduce((acc, c) => acc + (c.enrolledStudents || 0), 0)
  const totalRevenue = courses.reduce((acc, c) => acc + c.revenue, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Courses</h1>
          <p className="text-muted-foreground">Manage your courses and content</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-purple-600" asChild>
          <Link href="/dashboard/teacher/courses/create">
            <Plus className="w-4 h-4 mr-2" />Create Course
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{courses.length}</div>
                <div className="text-xs text-muted-foreground">Total Courses</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Eye className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{publishedCount}</div>
                <div className="text-xs text-muted-foreground">Published</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{totalStudents.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Students</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <BarChart className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">Rs. {(totalRevenue / 1000).toFixed(0)}K</div>
                <div className="text-xs text-muted-foreground">Revenue</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Course List */}
      {filteredCourses.length === 0 ? (
        <Card className="border-border">
          <CardContent className="p-12 flex flex-col items-center justify-center text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || statusFilter !== "all" 
                ? "Try adjusting your search or filters" 
                : "Create your first course to start teaching"}
            </p>
            <Button asChild>
              <Link href="/dashboard/teacher/courses/create">
                <Plus className="w-4 h-4 mr-2" />Create Course
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border hover:border-indigo-500/30 transition-colors">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Thumbnail */}
                    <Link 
                      href={`/dashboard/teacher/courses/${course.id}`}
                      className="w-full sm:w-40 aspect-video rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity"
                    >
                      <BookOpen className="w-10 h-10 text-white/50" />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <Badge variant={course.status === 'published' ? 'default' : 'secondary'} className="text-xs">
                              {course.status === 'published' ? 'Published' : 'Draft'}
                            </Badge>
                            <Badge variant="outline" className="text-xs">{course.category}</Badge>
                          </div>
                          <Link href={`/dashboard/teacher/courses/${course.id}`} className="hover:text-indigo-500 transition-colors">
                            <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                          </Link>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{course.shortDescription}</p>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="flex-shrink-0">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/teacher/courses/${course.id}`}>
                                <Eye className="w-4 h-4 mr-2" />View Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/dashboard/teacher/courses/${course.id}/edit`}>
                                <Edit className="w-4 h-4 mr-2" />Edit Course
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTogglePublish(course.id, course.status)}>
                              {course.status === 'published' ? (
                                <><EyeOff className="w-4 h-4 mr-2" />Unpublish</>
                              ) : (
                                <><Eye className="w-4 h-4 mr-2" />Publish</>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setCourseToDelete(course.id)
                                setDeleteDialogOpen(true)
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 sm:gap-6 mt-4 flex-wrap text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span>{course.enrolledStudents || 0} students</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Video className="w-4 h-4" />
                          <span>{course.lessons.length} lessons</span>
                        </div>
                        {course.rating > 0 && (
                          <div className="flex items-center gap-1.5 text-amber-500">
                            <Star className="w-4 h-4 fill-current" />
                            <span>{course.rating}</span>
                          </div>
                        )}
                        <div className="ml-auto font-semibold">
                          Rs. {course.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Course?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the course and all its content.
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
