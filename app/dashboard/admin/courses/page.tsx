"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Star,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Archive,
  Video,
  FileText,
  GripVertical,
  Youtube,
  Upload,
  Download,
  Loader2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useToast } from "@/hooks/use-toast"
import { useAdminStore, type Course, type Lesson } from "@/lib/admin-store"
import { format } from "date-fns"

export default function AdminCoursesPage() {
  const { toast } = useToast()
  const {
    courses,
    lessons,
    users,
    addCourse,
    updateCourse,
    deleteCourse,
    publishCourse,
    unpublishCourse,
    archiveCourse,
    addLesson,
    updateLesson,
    deleteLesson,
    getLessonsByCourse,
  } = useAdminStore()

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  
  // Modal states
  const [addCourseOpen, setAddCourseOpen] = useState(false)
  const [editCourseOpen, setEditCourseOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [lessonsSheetOpen, setLessonsSheetOpen] = useState(false)
  const [addLessonOpen, setAddLessonOpen] = useState(false)
  const [editLessonOpen, setEditLessonOpen] = useState(false)
  const [deleteLessonDialogOpen, setDeleteLessonDialogOpen] = useState(false)
  
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [courseLessons, setCourseLessons] = useState<Lesson[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [expandedLessons, setExpandedLessons] = useState<string[]>([])

  // Get teachers for instructor dropdown
  const teachers = users.filter(u => u.role === 'teacher')

  // Course form state
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    category: "CSS Preparation",
    instructorId: "",
    instructorName: "",
    price: 0,
    originalPrice: 0,
    level: "Intermediate" as Course['level'],
    duration: "",
    status: "draft" as Course['status'],
    featured: false,
  })

  // Lesson form state
  const [lessonForm, setLessonForm] = useState({
    title: "",
    description: "",
    youtubeUrl: "",
    duration: "",
    pdfUrl: "",
    pdfName: "",
    isPreview: false,
    order: 1,
  })

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || course.status === statusFilter
    const matchesCategory = categoryFilter === "all" || course.category === categoryFilter
    return matchesSearch && matchesStatus && matchesCategory
  })

  const stats = [
    {
      title: "Total Courses",
      value: courses.length.toString(),
      description: `${courses.filter((c) => c.status === "published").length} published`,
      icon: BookOpen,
      color: "from-indigo-500 to-purple-600",
    },
    {
      title: "Total Students",
      value: courses.reduce((acc, c) => acc + c.studentsCount, 0).toLocaleString(),
      description: "Across all courses",
      icon: Users,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Total Revenue",
      value: `Rs. ${(courses.reduce((acc, c) => acc + (c.price * c.studentsCount), 0) / 1000000).toFixed(1)}M`,
      description: "All time earnings",
      icon: Star,
      color: "from-amber-500 to-orange-600",
    },
    {
      title: "Avg. Rating",
      value: courses.filter((c) => c.rating > 0).length > 0 
        ? (courses.filter((c) => c.rating > 0).reduce((acc, c) => acc + c.rating, 0) / courses.filter((c) => c.rating > 0).length).toFixed(1)
        : "N/A",
      description: "Customer satisfaction",
      icon: Star,
      color: "from-pink-500 to-rose-600",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return (
          <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20">
            <CheckCircle className="w-3 h-3 mr-1" />
            Published
          </Badge>
        )
      case "draft":
        return (
          <Badge variant="outline" className="text-amber-600 border-amber-500/30">
            <Clock className="w-3 h-3 mr-1" />
            Draft
          </Badge>
        )
      case "archived":
        return (
          <Badge variant="secondary">
            <Archive className="w-3 h-3 mr-1" />
            Archived
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  // Course handlers
  const handleAddCourse = async () => {
    if (!courseForm.title || !courseForm.instructorId) {
      toast({
        title: "Validation Error",
        description: "Title and instructor are required.",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    const instructor = users.find(u => u.id === courseForm.instructorId)
    
    addCourse({
      title: courseForm.title,
      slug: courseForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: courseForm.description,
      category: courseForm.category,
      instructor: {
        id: courseForm.instructorId,
        name: instructor?.name || courseForm.instructorName,
      },
      price: courseForm.price,
      originalPrice: courseForm.originalPrice,
      level: courseForm.level,
      duration: courseForm.duration,
      status: courseForm.status,
      featured: courseForm.featured,
      lessonsCount: 0,
    })

    setIsLoading(false)
    setAddCourseOpen(false)
    resetCourseForm()

    toast({
      title: "Course Created",
      description: `${courseForm.title} has been created successfully.`,
    })
  }

  const handleEditCourse = async () => {
    if (!selectedCourse || !courseForm.title) {
      toast({
        title: "Validation Error",
        description: "Title is required.",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    const instructor = users.find(u => u.id === courseForm.instructorId)

    updateCourse(selectedCourse.id, {
      title: courseForm.title,
      description: courseForm.description,
      category: courseForm.category,
      instructor: {
        id: courseForm.instructorId,
        name: instructor?.name || selectedCourse.instructor.name,
      },
      price: courseForm.price,
      originalPrice: courseForm.originalPrice,
      level: courseForm.level,
      duration: courseForm.duration,
      featured: courseForm.featured,
    })

    setIsLoading(false)
    setEditCourseOpen(false)
    setSelectedCourse(null)

    toast({
      title: "Course Updated",
      description: `${courseForm.title} has been updated.`,
    })
  }

  const handleDeleteCourse = async () => {
    if (!selectedCourse) return

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    deleteCourse(selectedCourse.id)

    setIsLoading(false)
    setDeleteDialogOpen(false)
    
    toast({
      title: "Course Deleted",
      description: `${selectedCourse.title} has been deleted.`,
    })
    setSelectedCourse(null)
  }

  const handlePublishToggle = async (course: Course) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 300))

    if (course.status === 'published') {
      unpublishCourse(course.id)
      toast({ title: "Course Unpublished", description: `${course.title} is now a draft.` })
    } else {
      publishCourse(course.id)
      toast({ title: "Course Published", description: `${course.title} is now live.` })
    }

    setIsLoading(false)
  }

  const handleArchive = async (course: Course) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 300))
    archiveCourse(course.id)
    toast({ title: "Course Archived", description: `${course.title} has been archived.` })
    setIsLoading(false)
  }

  // Lesson handlers
  const openLessonsSheet = (course: Course) => {
    setSelectedCourse(course)
    setCourseLessons(getLessonsByCourse(course.id))
    setLessonsSheetOpen(true)
  }

  useEffect(() => {
    if (selectedCourse && lessonsSheetOpen) {
      setCourseLessons(getLessonsByCourse(selectedCourse.id))
    }
  }, [lessons, selectedCourse, lessonsSheetOpen, getLessonsByCourse])

  const handleAddLesson = async () => {
    if (!selectedCourse || !lessonForm.title || !lessonForm.youtubeUrl) {
      toast({
        title: "Validation Error",
        description: "Title and YouTube URL are required.",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    addLesson({
      courseId: selectedCourse.id,
      title: lessonForm.title,
      description: lessonForm.description,
      youtubeUrl: lessonForm.youtubeUrl,
      duration: lessonForm.duration,
      pdfUrl: lessonForm.pdfUrl,
      pdfName: lessonForm.pdfName,
      isPreview: lessonForm.isPreview,
      order: courseLessons.length + 1,
    })

    setIsLoading(false)
    setAddLessonOpen(false)
    resetLessonForm()

    toast({
      title: "Lesson Added",
      description: `${lessonForm.title} has been added to the course.`,
    })
  }

  const handleEditLesson = async () => {
    if (!selectedLesson || !lessonForm.title || !lessonForm.youtubeUrl) {
      toast({
        title: "Validation Error",
        description: "Title and YouTube URL are required.",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    updateLesson(selectedLesson.id, {
      title: lessonForm.title,
      description: lessonForm.description,
      youtubeUrl: lessonForm.youtubeUrl,
      duration: lessonForm.duration,
      pdfUrl: lessonForm.pdfUrl,
      pdfName: lessonForm.pdfName,
      isPreview: lessonForm.isPreview,
    })

    setIsLoading(false)
    setEditLessonOpen(false)
    setSelectedLesson(null)

    toast({
      title: "Lesson Updated",
      description: `${lessonForm.title} has been updated.`,
    })
  }

  const handleDeleteLesson = async () => {
    if (!selectedLesson) return

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    deleteLesson(selectedLesson.id)

    setIsLoading(false)
    setDeleteLessonDialogOpen(false)
    
    toast({
      title: "Lesson Deleted",
      description: `${selectedLesson.title} has been deleted.`,
    })
    setSelectedLesson(null)
  }

  // Form helpers
  const resetCourseForm = () => {
    setCourseForm({
      title: "",
      description: "",
      category: "CSS Preparation",
      instructorId: "",
      instructorName: "",
      price: 0,
      originalPrice: 0,
      level: "Intermediate",
      duration: "",
      status: "draft",
      featured: false,
    })
  }

  const resetLessonForm = () => {
    setLessonForm({
      title: "",
      description: "",
      youtubeUrl: "",
      duration: "",
      pdfUrl: "",
      pdfName: "",
      isPreview: false,
      order: 1,
    })
  }

  const openEditCourse = (course: Course) => {
    setSelectedCourse(course)
    setCourseForm({
      title: course.title,
      description: course.description,
      category: course.category,
      instructorId: course.instructor.id,
      instructorName: course.instructor.name,
      price: course.price,
      originalPrice: course.originalPrice,
      level: course.level,
      duration: course.duration,
      status: course.status,
      featured: course.featured,
    })
    setEditCourseOpen(true)
  }

  const openEditLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setLessonForm({
      title: lesson.title,
      description: lesson.description,
      youtubeUrl: lesson.youtubeUrl,
      duration: lesson.duration,
      pdfUrl: lesson.pdfUrl || "",
      pdfName: lesson.pdfName || "",
      isPreview: lesson.isPreview,
      order: lesson.order,
    })
    setEditLessonOpen(true)
  }

  // Extract YouTube video ID
  const getYoutubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
    return match ? match[1] : null
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Course Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage all courses, instructors, and content
          </p>
        </div>
        <Button 
          className="bg-gradient-to-r from-indigo-500 to-purple-600"
          onClick={() => {
            resetCourseForm()
            setAddCourseOpen(true)
          }}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Course
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.title}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="CSS Preparation">CSS Preparation</SelectItem>
                  <SelectItem value="PMS Preparation">PMS Preparation</SelectItem>
                  <SelectItem value="IELTS/TOEFL">IELTS/TOEFL</SelectItem>
                  <SelectItem value="Grammar">Grammar</SelectItem>
                  <SelectItem value="Business English">Business English</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Table */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>All Courses ({filteredCourses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Instructor</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-center">Students</TableHead>
                <TableHead className="text-center">Lessons</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground line-clamp-1 max-w-[200px]">
                          {course.title}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {course.duration}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-indigo-500/10 text-indigo-500 text-xs">
                          {course.instructor.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{course.instructor.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {course.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="font-medium">{course.studentsCount.toLocaleString()}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-indigo-500 hover:text-indigo-600"
                      onClick={() => openLessonsSheet(course)}
                    >
                      <Video className="w-4 h-4 mr-1" />
                      {course.lessonsCount}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">Rs. {course.price.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>{getStatusBadge(course.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openLessonsSheet(course)}>
                          <Video className="w-4 h-4 mr-2" />
                          Manage Lessons
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditCourse(course)}>
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit Course
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {course.status === "published" ? (
                          <DropdownMenuItem onClick={() => handlePublishToggle(course)}>
                            <XCircle className="w-4 h-4 mr-2" />
                            Unpublish
                          </DropdownMenuItem>
                        ) : course.status === "draft" ? (
                          <DropdownMenuItem onClick={() => handlePublishToggle(course)}>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Publish
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onClick={() => handlePublishToggle(course)}>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Restore
                          </DropdownMenuItem>
                        )}
                        {course.status !== 'archived' && (
                          <DropdownMenuItem onClick={() => handleArchive(course)}>
                            <Archive className="w-4 h-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => {
                            setSelectedCourse(course)
                            setDeleteDialogOpen(true)
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No courses found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Course Dialog */}
      <Dialog open={addCourseOpen} onOpenChange={setAddCourseOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Course</DialogTitle>
            <DialogDescription>Create a new course. You can add lessons after creating the course.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                placeholder="Enter course title"
                value={courseForm.title}
                onChange={(e) => setCourseForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter course description"
                rows={3}
                value={courseForm.description}
                onChange={(e) => setCourseForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor *</Label>
                <Select
                  value={courseForm.instructorId}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, instructorId: v }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select instructor" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map(teacher => (
                      <SelectItem key={teacher.id} value={teacher.id}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={courseForm.category}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, category: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CSS Preparation">CSS Preparation</SelectItem>
                    <SelectItem value="PMS Preparation">PMS Preparation</SelectItem>
                    <SelectItem value="IELTS/TOEFL">IELTS/TOEFL</SelectItem>
                    <SelectItem value="Grammar">Grammar</SelectItem>
                    <SelectItem value="Business English">Business English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price (Rs.)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="15000"
                  value={courseForm.price || ""}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="originalPrice">Original Price (Rs.)</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  placeholder="25000"
                  value={courseForm.originalPrice || ""}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, originalPrice: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  placeholder="24 hours"
                  value={courseForm.duration}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="level">Level</Label>
                <Select
                  value={courseForm.level}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, level: v as Course['level'] }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                    <SelectItem value="All Levels">All Levels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={courseForm.status}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, status: v as Course['status'] }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="featured"
                checked={courseForm.featured}
                onCheckedChange={(v) => setCourseForm(prev => ({ ...prev, featured: v }))}
              />
              <Label htmlFor="featured">Featured Course</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddCourseOpen(false)}>Cancel</Button>
            <Button onClick={handleAddCourse} disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Create Course
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Course Dialog */}
      <Dialog open={editCourseOpen} onOpenChange={setEditCourseOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Course</DialogTitle>
            <DialogDescription>Update course information.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Course Title *</Label>
              <Input
                id="edit-title"
                value={courseForm.title}
                onChange={(e) => setCourseForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                rows={3}
                value={courseForm.description}
                onChange={(e) => setCourseForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Instructor</Label>
                <Select
                  value={courseForm.instructorId}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, instructorId: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map(teacher => (
                      <SelectItem key={teacher.id} value={teacher.id}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={courseForm.category}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, category: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CSS Preparation">CSS Preparation</SelectItem>
                    <SelectItem value="PMS Preparation">PMS Preparation</SelectItem>
                    <SelectItem value="IELTS/TOEFL">IELTS/TOEFL</SelectItem>
                    <SelectItem value="Grammar">Grammar</SelectItem>
                    <SelectItem value="Business English">Business English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Price (Rs.)</Label>
                <Input
                  type="number"
                  value={courseForm.price || ""}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Original Price (Rs.)</Label>
                <Input
                  type="number"
                  value={courseForm.originalPrice || ""}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, originalPrice: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  value={courseForm.duration}
                  onChange={(e) => setCourseForm(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Level</Label>
                <Select
                  value={courseForm.level}
                  onValueChange={(v) => setCourseForm(prev => ({ ...prev, level: v as Course['level'] }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                    <SelectItem value="All Levels">All Levels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={courseForm.featured}
                onCheckedChange={(v) => setCourseForm(prev => ({ ...prev, featured: v }))}
              />
              <Label>Featured Course</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditCourseOpen(false)}>Cancel</Button>
            <Button onClick={handleEditCourse} disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Course Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Course</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{selectedCourse?.title}&quot;? This action cannot be undone
              and will remove all associated lessons and student enrollments.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteCourse} className="bg-red-500 hover:bg-red-600">
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Lessons Management Sheet */}
      <Sheet open={lessonsSheetOpen} onOpenChange={setLessonsSheetOpen}>
        <SheetContent className="sm:max-w-2xl w-full">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Video className="w-5 h-5" />
              Manage Lessons
            </SheetTitle>
            <SheetDescription>
              {selectedCourse?.title} - {courseLessons.length} lessons
            </SheetDescription>
          </SheetHeader>
          
          <div className="mt-6 space-y-4">
            <Button 
              onClick={() => {
                resetLessonForm()
                setAddLessonOpen(true)
              }}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Lesson
            </Button>

            <ScrollArea className="h-[calc(100vh-250px)]">
              <div className="space-y-3 pr-4">
                {courseLessons.length === 0 ? (
                  <div className="text-center py-12">
                    <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">No lessons yet</h3>
                    <p className="text-sm text-muted-foreground">Add your first lesson to get started</p>
                  </div>
                ) : (
                  courseLessons.map((lesson, index) => (
                    <Collapsible
                      key={lesson.id}
                      open={expandedLessons.includes(lesson.id)}
                      onOpenChange={(open) => {
                        if (open) {
                          setExpandedLessons([...expandedLessons, lesson.id])
                        } else {
                          setExpandedLessons(expandedLessons.filter(id => id !== lesson.id))
                        }
                      }}
                    >
                      <Card className="border-border">
                        <CollapsibleTrigger asChild>
                          <CardHeader className="p-4 cursor-pointer hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <GripVertical className="w-4 h-4" />
                                <span className="font-medium text-sm">{index + 1}</span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm truncate">{lesson.title}</div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Clock className="w-3 h-3" />
                                  {lesson.duration}
                                  {lesson.isPreview && (
                                    <Badge variant="outline" className="text-xs h-5">Preview</Badge>
                                  )}
                                  {lesson.pdfUrl && (
                                    <Badge variant="outline" className="text-xs h-5">
                                      <FileText className="w-3 h-3 mr-1" />
                                      PDF
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    openEditLesson(lesson)
                                  }}
                                >
                                  <Pencil className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-500 hover:text-red-600"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedLesson(lesson)
                                    setDeleteLessonDialogOpen(true)
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                                {expandedLessons.includes(lesson.id) ? (
                                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                                ) : (
                                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                )}
                              </div>
                            </div>
                          </CardHeader>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <CardContent className="p-4 pt-0 border-t">
                            <div className="space-y-3">
                              <p className="text-sm text-muted-foreground">{lesson.description}</p>
                              <div className="flex items-center gap-2 text-sm">
                                <Youtube className="w-4 h-4 text-red-500" />
                                <a 
                                  href={lesson.youtubeUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-indigo-500 hover:underline flex items-center gap-1"
                                >
                                  {lesson.youtubeUrl.substring(0, 50)}...
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                              {getYoutubeId(lesson.youtubeUrl) && (
                                <div className="aspect-video rounded-lg overflow-hidden bg-black/10">
                                  <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${getYoutubeId(lesson.youtubeUrl)}`}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="border-0"
                                  />
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </CollapsibleContent>
                      </Card>
                    </Collapsible>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>

      {/* Add Lesson Dialog */}
      <Dialog open={addLessonOpen} onOpenChange={setAddLessonOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add New Lesson</DialogTitle>
            <DialogDescription>Add a lesson with YouTube video and optional PDF.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Lesson Title *</Label>
              <Input
                placeholder="Enter lesson title"
                value={lessonForm.title}
                onChange={(e) => setLessonForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Enter lesson description"
                rows={2}
                value={lessonForm.description}
                onChange={(e) => setLessonForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Youtube className="w-4 h-4 text-red-500" />
                YouTube URL (Unlisted Video) *
              </Label>
              <Input
                placeholder="https://www.youtube.com/watch?v=..."
                value={lessonForm.youtubeUrl}
                onChange={(e) => setLessonForm(prev => ({ ...prev, youtubeUrl: e.target.value }))}
              />
              <p className="text-xs text-muted-foreground">
                Use unlisted YouTube videos so only enrolled students can access them
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  placeholder="25 min"
                  value={lessonForm.duration}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>PDF URL (Optional)</Label>
                <Input
                  placeholder="/resources/file.pdf"
                  value={lessonForm.pdfUrl}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, pdfUrl: e.target.value }))}
                />
              </div>
            </div>
            {lessonForm.pdfUrl && (
              <div className="space-y-2">
                <Label>PDF Display Name</Label>
                <Input
                  placeholder="Lesson Notes.pdf"
                  value={lessonForm.pdfName}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, pdfName: e.target.value }))}
                />
              </div>
            )}
            <div className="flex items-center gap-2">
              <Switch
                checked={lessonForm.isPreview}
                onCheckedChange={(v) => setLessonForm(prev => ({ ...prev, isPreview: v }))}
              />
              <Label>Free Preview Lesson</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddLessonOpen(false)}>Cancel</Button>
            <Button onClick={handleAddLesson} disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Add Lesson
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Lesson Dialog */}
      <Dialog open={editLessonOpen} onOpenChange={setEditLessonOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Lesson</DialogTitle>
            <DialogDescription>Update lesson information.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Lesson Title *</Label>
              <Input
                value={lessonForm.title}
                onChange={(e) => setLessonForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                rows={2}
                value={lessonForm.description}
                onChange={(e) => setLessonForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Youtube className="w-4 h-4 text-red-500" />
                YouTube URL *
              </Label>
              <Input
                value={lessonForm.youtubeUrl}
                onChange={(e) => setLessonForm(prev => ({ ...prev, youtubeUrl: e.target.value }))}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  value={lessonForm.duration}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>PDF URL</Label>
                <Input
                  value={lessonForm.pdfUrl}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, pdfUrl: e.target.value }))}
                />
              </div>
            </div>
            {lessonForm.pdfUrl && (
              <div className="space-y-2">
                <Label>PDF Display Name</Label>
                <Input
                  value={lessonForm.pdfName}
                  onChange={(e) => setLessonForm(prev => ({ ...prev, pdfName: e.target.value }))}
                />
              </div>
            )}
            <div className="flex items-center gap-2">
              <Switch
                checked={lessonForm.isPreview}
                onCheckedChange={(v) => setLessonForm(prev => ({ ...prev, isPreview: v }))}
              />
              <Label>Free Preview Lesson</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditLessonOpen(false)}>Cancel</Button>
            <Button onClick={handleEditLesson} disabled={isLoading}>
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Lesson Dialog */}
      <AlertDialog open={deleteLessonDialogOpen} onOpenChange={setDeleteLessonDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Lesson</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{selectedLesson?.title}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteLesson} className="bg-red-500 hover:bg-red-600">
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
