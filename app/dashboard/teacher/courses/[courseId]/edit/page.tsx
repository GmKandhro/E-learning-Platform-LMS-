"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  BookOpen,
  Plus,
  Trash2,
  GripVertical,
  CheckCircle,
  Save,
  Youtube,
  Tag,
  X,
  Loader2,
  Video,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTeacherStore, type CourseLesson, type TeacherCourse } from "@/lib/teacher-store"
import { toast } from "sonner"

const categories = [
  { value: "css", label: "CSS Preparation" },
  { value: "pms", label: "PMS Preparation" },
  { value: "ielts", label: "IELTS/TOEFL" },
  { value: "grammar", label: "Grammar" },
  { value: "speaking", label: "Speaking" },
  { value: "business", label: "Business English" },
]

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
  { value: "all", label: "All Levels" },
]

function getYouTubeVideoId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

export default function EditCoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params)
  const router = useRouter()
  const { courses, updateCourse, publishCourse, addLesson, updateLesson, deleteLesson } = useTeacherStore()
  
  const originalCourse = courses.find(c => c.id === courseId)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("details")
  
  const [courseData, setCourseData] = useState({
    title: "",
    shortDescription: "",
    description: "",
    category: "",
    level: "" as "beginner" | "intermediate" | "advanced" | "all",
    youtubePromoUrl: "",
    tags: [] as string[],
    price: "",
    originalPrice: "",
  })
  
  const [tagInput, setTagInput] = useState("")
  const [lessons, setLessons] = useState<CourseLesson[]>([])

  useEffect(() => {
    if (originalCourse) {
      setCourseData({
        title: originalCourse.title,
        shortDescription: originalCourse.shortDescription,
        description: originalCourse.description,
        category: originalCourse.category,
        level: originalCourse.level,
        youtubePromoUrl: originalCourse.youtubePromoUrl,
        tags: originalCourse.tags,
        price: String(originalCourse.price),
        originalPrice: originalCourse.originalPrice ? String(originalCourse.originalPrice) : "",
      })
      setLessons([...originalCourse.lessons])
    }
  }, [originalCourse])

  if (!originalCourse) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <BookOpen className="w-16 h-16 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Course Not Found</h2>
        <p className="text-muted-foreground">The course you&apos;re looking for doesn&apos;t exist.</p>
        <Button asChild><Link href="/dashboard/teacher/courses">Back to Courses</Link></Button>
      </div>
    )
  }

  const addTag = () => {
    if (tagInput.trim() && !courseData.tags.includes(tagInput.trim())) {
      setCourseData({ ...courseData, tags: [...courseData.tags, tagInput.trim()] })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => {
    setCourseData({ ...courseData, tags: courseData.tags.filter(t => t !== tag) })
  }

  const handleAddLesson = () => {
    const newLesson: CourseLesson = {
      id: `lesson-${Date.now()}`,
      title: "",
      description: "",
      youtubeUrl: "",
      duration: "",
      order: lessons.length + 1,
      isFree: false,
      resources: [],
    }
    setLessons([...lessons, newLesson])
  }

  const handleUpdateLesson = (index: number, updates: Partial<CourseLesson>) => {
    setLessons(lessons.map((l, i) => i === index ? { ...l, ...updates } : l))
  }

  const handleRemoveLesson = (index: number) => {
    if (lessons.length > 1) {
      setLessons(lessons.filter((_, i) => i !== index).map((l, i) => ({ ...l, order: i + 1 })))
    }
  }

  const handleSave = () => {
    if (!courseData.title) {
      toast.error("Please enter a course title")
      return
    }
    
    setIsLoading(true)
    setTimeout(() => {
      updateCourse(courseId, {
        ...courseData,
        price: Number(courseData.price) || 0,
        originalPrice: courseData.originalPrice ? Number(courseData.originalPrice) : undefined,
        lessons: lessons,
      })
      setIsLoading(false)
      toast.success("Course updated successfully!")
    }, 1000)
  }

  const handlePublish = () => {
    if (!courseData.title || !courseData.description || !courseData.price) {
      toast.error("Please complete all required fields")
      return
    }
    
    setIsLoading(true)
    setTimeout(() => {
      updateCourse(courseId, {
        ...courseData,
        price: Number(courseData.price),
        originalPrice: courseData.originalPrice ? Number(courseData.originalPrice) : undefined,
        lessons: lessons,
        status: 'published',
      })
      setIsLoading(false)
      toast.success("Course published!")
      router.push("/dashboard/teacher/courses")
    }, 1500)
  }

  const promoVideoId = getYouTubeVideoId(courseData.youtubePromoUrl)

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/dashboard/teacher/courses/${courseId}`}>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Edit Course</h1>
            <p className="text-sm text-muted-foreground line-clamp-1">{originalCourse.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" onClick={handleSave} disabled={isLoading} className="flex-1 sm:flex-none">
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save
          </Button>
          {originalCourse.status === 'draft' && (
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 flex-1 sm:flex-none" onClick={handlePublish} disabled={isLoading}>
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
              Publish
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
        </TabsList>

        {/* Details Tab */}
        <TabsContent value="details" className="space-y-6 mt-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Course Information</CardTitle>
              <CardDescription>Update the basic details of your course</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input id="title" placeholder="e.g., CSS English Essay Writing Masterclass" value={courseData.title} onChange={(e) => setCourseData({ ...courseData, title: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shortDescription">Short Description *</Label>
                <Textarea id="shortDescription" placeholder="Brief overview (max 160 characters)" className="resize-none" maxLength={160} value={courseData.shortDescription} onChange={(e) => setCourseData({ ...courseData, shortDescription: e.target.value })} />
                <p className="text-xs text-muted-foreground text-right">{courseData.shortDescription.length}/160</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Full Description *</Label>
                <Textarea id="description" placeholder="Detailed description" className="resize-none min-h-[120px]" value={courseData.description} onChange={(e) => setCourseData({ ...courseData, description: e.target.value })} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select value={courseData.category} onValueChange={(value) => setCourseData({ ...courseData, category: value })}>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (<SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Level *</Label>
                  <Select value={courseData.level} onValueChange={(value) => setCourseData({ ...courseData, level: value as "beginner" | "intermediate" | "advanced" | "all" })}>
                    <SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger>
                    <SelectContent>
                      {levels.map(level => (<SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Youtube className="w-4 h-4 text-red-500" />Promotional YouTube Video</Label>
                <Input placeholder="https://www.youtube.com/watch?v=..." value={courseData.youtubePromoUrl} onChange={(e) => setCourseData({ ...courseData, youtubePromoUrl: e.target.value })} />
                {promoVideoId && (
                  <div className="mt-3 rounded-lg overflow-hidden aspect-video bg-black max-w-lg">
                    <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${promoVideoId}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Tag className="w-4 h-4" />Tags</Label>
                <div className="flex gap-2">
                  <Input placeholder="Add a tag" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} className="flex-1" />
                  <Button type="button" variant="outline" onClick={addTag}>Add</Button>
                </div>
                {courseData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {courseData.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="gap-1">
                        {tag}
                        <button onClick={() => removeTag(tag)} className="ml-1 hover:text-destructive"><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Curriculum Tab */}
        <TabsContent value="curriculum" className="space-y-6 mt-6">
          <Card className="border-border">
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <CardTitle>Course Lessons</CardTitle>
                  <CardDescription>Manage your course content</CardDescription>
                </div>
                <Badge variant="secondary">{lessons.length} lessons</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {lessons.map((lesson, index) => (
                <Card key={lesson.id} className="border-border">
                  <CardHeader className="p-4 pb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <GripVertical className="w-5 h-5 text-muted-foreground cursor-move hidden sm:block" />
                      <Badge variant="outline" className="text-xs">Lesson {index + 1}</Badge>
                      <div className="flex-1" />
                      <div className="flex items-center gap-2">
                        <Switch checked={lesson.isFree} onCheckedChange={(checked) => handleUpdateLesson(index, { isFree: checked })} />
                        <Label className="text-xs">Free</Label>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => handleRemoveLesson(index)} disabled={lessons.length === 1}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-2 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm">Title *</Label>
                        <Input value={lesson.title} onChange={(e) => handleUpdateLesson(index, { title: e.target.value })} placeholder="Lesson title" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">Duration</Label>
                        <Input value={lesson.duration} onChange={(e) => handleUpdateLesson(index, { duration: e.target.value })} placeholder="e.g., 15:30" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">Description</Label>
                      <Textarea value={lesson.description} onChange={(e) => handleUpdateLesson(index, { description: e.target.value })} placeholder="Lesson description" className="resize-none min-h-[60px]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-sm"><Youtube className="w-4 h-4 text-red-500" />YouTube URL</Label>
                      <Input value={lesson.youtubeUrl} onChange={(e) => handleUpdateLesson(index, { youtubeUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
                      {getYouTubeVideoId(lesson.youtubeUrl) && (
                        <div className="mt-2 rounded-lg overflow-hidden aspect-video bg-black max-w-xs">
                          <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${getYouTubeVideoId(lesson.youtubeUrl)}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" onClick={handleAddLesson} className="w-full"><Plus className="w-4 h-4 mr-2" />Add Lesson</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pricing Tab */}
        <TabsContent value="pricing" className="space-y-6 mt-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Set your course price</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sale Price (PKR) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rs.</span>
                    <Input type="number" placeholder="15000" className="pl-10" value={courseData.price} onChange={(e) => setCourseData({ ...courseData, price: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Original Price (optional)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rs.</span>
                    <Input type="number" placeholder="25000" className="pl-10" value={courseData.originalPrice} onChange={(e) => setCourseData({ ...courseData, originalPrice: e.target.value })} />
                  </div>
                </div>
              </div>

              {courseData.price && courseData.originalPrice && Number(courseData.originalPrice) > Number(courseData.price) && (
                <Card className="border-emerald-500/30 bg-emerald-500/5">
                  <CardContent className="p-4 flex items-center justify-between">
                    <span className="text-muted-foreground">Discount</span>
                    <Badge className="bg-emerald-500 text-white border-0">{Math.round(((Number(courseData.originalPrice) - Number(courseData.price)) / Number(courseData.originalPrice)) * 100)}% OFF</Badge>
                  </CardContent>
                </Card>
              )}

              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <h4 className="font-medium mb-2 text-sm">Price Preview</h4>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-bold">Rs. {Number(courseData.price || 0).toLocaleString()}</span>
                  {courseData.originalPrice && Number(courseData.originalPrice) > Number(courseData.price) && (
                    <span className="text-lg text-muted-foreground line-through">Rs. {Number(courseData.originalPrice).toLocaleString()}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
