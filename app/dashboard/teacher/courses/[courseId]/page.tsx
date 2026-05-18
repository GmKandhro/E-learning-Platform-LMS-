"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  BookOpen,
  Users,
  Star,
  Play,
  Clock,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  BarChart,
  Youtube,
  Video,
  DollarSign,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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

function getYouTubeVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

export default function CourseDetailsPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const router = useRouter()
  const { courses, deleteCourse, publishCourse, unpublishCourse } = useTeacherStore()
  const [course, setCourse] = useState(courses.find(c => c.id === courseId))

  useEffect(() => {
    setCourse(courses.find(c => c.id === courseId))
  }, [courses, courseId])

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <BookOpen className="w-16 h-16 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Course Not Found</h2>
        <p className="text-muted-foreground">The course you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild>
          <Link href="/dashboard/teacher/courses">Back to Courses</Link>
        </Button>
      </div>
    )
  }

  const handleDelete = () => {
    deleteCourse(courseId)
    toast.success("Course deleted successfully")
    router.push("/dashboard/teacher/courses")
  }

  const handleTogglePublish = () => {
    if (course.status === 'published') {
      unpublishCourse(courseId)
      toast.success("Course unpublished")
    } else {
      publishCourse(courseId)
      toast.success("Course published")
    }
  }

  const promoVideoId = getYouTubeVideoId(course.youtubePromoUrl)

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/teacher/courses">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground line-clamp-1">{course.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={course.status === 'published' ? 'default' : 'secondary'}>
                {course.status === 'published' ? 'Published' : 'Draft'}
              </Badge>
              <span className="text-sm text-muted-foreground">{course.category}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" onClick={handleTogglePublish} className="flex-1 sm:flex-none">
            {course.status === 'published' ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {course.status === 'published' ? 'Unpublish' : 'Publish'}
          </Button>
          <Button variant="outline" size="sm" asChild className="flex-1 sm:flex-none">
            <Link href={`/dashboard/teacher/courses/${courseId}/edit`}>
              <Edit className="w-4 h-4 mr-2" />Edit
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm"><Trash2 className="w-4 h-4" /></Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Course?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the course and all its content.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{course.students.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Students</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <Star className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{course.rating > 0 ? course.rating : '-'}</div>
                <div className="text-xs text-muted-foreground">{course.reviewsCount} reviews</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">Rs. {(course.revenue / 1000).toFixed(0)}K</div>
                <div className="text-xs text-muted-foreground">Revenue</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Play className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{course.lessons.length}</div>
                <div className="text-xs text-muted-foreground">Lessons</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Course Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Promo Video */}
          {promoVideoId && (
            <Card className="border-border overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${promoVideoId}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </Card>
          )}

          {/* Description */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">About this Course</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">{course.description}</p>
              {course.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {course.tags.map(tag => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Lessons */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg">Course Content</CardTitle>
              <CardDescription>{course.lessons.length} lessons</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {course.lessons.map((lesson, index) => (
                <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-medium text-indigo-500">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{lesson.title}</div>
                    {lesson.description && <div className="text-xs text-muted-foreground truncate">{lesson.description}</div>}
                  </div>
                  <div className="flex items-center gap-2">
                    {lesson.duration && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />{lesson.duration}
                      </span>
                    )}
                    {lesson.isFree && <Badge variant="secondary" className="text-xs">Free</Badge>}
                    {lesson.youtubeUrl && <Youtube className="w-4 h-4 text-red-500" />}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price Card */}
          <Card className="border-border sticky top-6">
            <CardContent className="p-6">
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold">Rs. {course.price.toLocaleString()}</span>
                {course.originalPrice && course.originalPrice > course.price && (
                  <span className="text-lg text-muted-foreground line-through">Rs. {course.originalPrice.toLocaleString()}</span>
                )}
              </div>
              {course.originalPrice && course.originalPrice > course.price && (
                <Badge className="bg-emerald-500 text-white border-0 mb-4">
                  {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                </Badge>
              )}
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Level</span>
                  <span className="font-medium capitalize">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium">{course.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lessons</span>
                  <span className="font-medium">{course.lessons.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="font-medium">{new Date(course.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600" asChild>
                  <Link href={`/dashboard/teacher/courses/${courseId}/edit`}>
                    <Edit className="w-4 h-4 mr-2" />Edit Course
                  </Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/courses/${courseId}`}>
                    <Eye className="w-4 h-4 mr-2" />Preview as Student
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
