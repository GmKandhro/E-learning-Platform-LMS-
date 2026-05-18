"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  BookOpen,
  DollarSign,
  FileText,
  Video,
  Plus,
  Trash2,
  GripVertical,
  CheckCircle,
  Save,
  Eye,
  Youtube,
  Tag,
  X,
  Loader2,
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
import { Progress } from "@/components/ui/progress"
import { useTeacherStore, type CourseLesson } from "@/lib/teacher-store"
import { toast } from "sonner"

const steps = [
  { id: 1, title: "Basic Info", icon: BookOpen },
  { id: 2, title: "Curriculum", icon: FileText },
  { id: 3, title: "Pricing", icon: DollarSign },
  { id: 4, title: "Preview", icon: Eye },
]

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

export default function CreateCoursePage() {
  const router = useRouter()
  const { addCourse } = useTeacherStore()
  
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  
  const [courseData, setCourseData] = useState({
    title: "",
    shortDescription: "",
    description: "",
    category: "",
    level: "" as "beginner" | "intermediate" | "advanced" | "all" | "",
    youtubePromoUrl: "",
    tags: [] as string[],
    price: "",
    originalPrice: "",
  })
  
  const [tagInput, setTagInput] = useState("")
  const [lessons, setLessons] = useState<Omit<CourseLesson, 'id' | 'order'>[]>([
    { title: "Welcome to the Course", description: "", youtubeUrl: "", duration: "", isFree: true, resources: [] },
  ])

  const isStep1Valid = courseData.title && courseData.shortDescription && courseData.description && courseData.category && courseData.level
  const isStep2Valid = lessons.length > 0 && lessons.every(l => l.title)
  const isStep3Valid = courseData.price && Number(courseData.price) > 0
  
  const progress = (currentStep / steps.length) * 100

  const addTag = () => {
    if (tagInput.trim() && !courseData.tags.includes(tagInput.trim())) {
      setCourseData({ ...courseData, tags: [...courseData.tags, tagInput.trim()] })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => {
    setCourseData({ ...courseData, tags: courseData.tags.filter(t => t !== tag) })
  }

  const addLesson = () => {
    setLessons([...lessons, { title: "", description: "", youtubeUrl: "", duration: "", isFree: false, resources: [] }])
  }

  const updateLesson = (index: number, updates: Partial<Omit<CourseLesson, 'id' | 'order'>>) => {
    setLessons(lessons.map((l, i) => i === index ? { ...l, ...updates } : l))
  }

  const removeLesson = (index: number) => {
    if (lessons.length > 1) {
      setLessons(lessons.filter((_, i) => i !== index))
    }
  }

  const handleSaveDraft = () => {
    if (!courseData.title) {
      toast.error("Please enter a course title to save draft")
      return
    }
    
    setIsLoading(true)
    setTimeout(() => {
      const formattedLessons: CourseLesson[] = lessons.map((l, index) => ({
        ...l,
        id: `lesson-${index}`,
        order: index + 1,
      }))
      
      addCourse({
        ...courseData,
        level: (courseData.level || 'beginner') as "beginner" | "intermediate" | "advanced" | "all",
        price: Number(courseData.price) || 0,
        originalPrice: courseData.originalPrice ? Number(courseData.originalPrice) : undefined,
        lessons: formattedLessons,
        status: 'draft',
      })
      
      setIsLoading(false)
      toast.success("Draft saved successfully!")
      router.push("/dashboard/teacher/courses")
    }, 1000)
  }

  const handlePublish = () => {
    if (!isStep1Valid) {
      toast.error("Please complete all required fields in Basic Info")
      setCurrentStep(1)
      return
    }
    if (!isStep2Valid) {
      toast.error("Please add at least one lesson with a title")
      setCurrentStep(2)
      return
    }
    if (!isStep3Valid) {
      toast.error("Please set a valid price for your course")
      setCurrentStep(3)
      return
    }
    
    setIsLoading(true)
    setTimeout(() => {
      const formattedLessons: CourseLesson[] = lessons.map((l, index) => ({
        ...l,
        id: `lesson-${index}`,
        order: index + 1,
      }))
      
      addCourse({
        ...courseData,
        level: courseData.level as "beginner" | "intermediate" | "advanced" | "all",
        price: Number(courseData.price),
        originalPrice: courseData.originalPrice ? Number(courseData.originalPrice) : undefined,
        lessons: formattedLessons,
        status: 'published',
      })
      
      setIsLoading(false)
      toast.success("Course published successfully!")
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
            <Link href="/dashboard/teacher/courses">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Create New Course</h1>
            <p className="text-sm text-muted-foreground">Fill in the details to create your course</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <Button variant="outline" onClick={handleSaveDraft} disabled={isLoading} className="flex-1 sm:flex-none text-sm">
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            <span className="hidden sm:inline">Save</span> Draft
          </Button>
          <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 flex-1 sm:flex-none text-sm" onClick={handlePublish} disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
            Publish
          </Button>
        </div>
      </div>

      {/* Progress Steps */}
      <Card className="border-border">
        <CardContent className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 overflow-x-auto pb-2 scrollbar-hide">
            {steps.map((step, index) => (
              <div key={step.id} className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}>
                <button
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex items-center gap-1 sm:gap-2 whitespace-nowrap ${currentStep >= step.id ? "text-indigo-500" : "text-muted-foreground"}`}
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm ${currentStep >= step.id ? "bg-indigo-500 text-white" : "bg-secondary text-muted-foreground"}`}>
                    {currentStep > step.id ? <CheckCircle className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
                  </div>
                  <span className="hidden md:block font-medium text-sm">{step.title}</span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 sm:mx-4 rounded-full min-w-[16px] ${currentStep > step.id ? "bg-indigo-500" : "bg-secondary"}`} />
                )}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-1" />
        </CardContent>
      </Card>

      {/* Step Content */}
      <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Provide the essential details about your course</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input id="title" placeholder="e.g., CSS English Essay Writing Masterclass" value={courseData.title} onChange={(e) => setCourseData({ ...courseData, title: e.target.value })} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shortDescription">Short Description *</Label>
                <Textarea id="shortDescription" placeholder="Brief overview of your course (max 160 characters)" className="resize-none" maxLength={160} value={courseData.shortDescription} onChange={(e) => setCourseData({ ...courseData, shortDescription: e.target.value })} />
                <p className="text-xs text-muted-foreground text-right">{courseData.shortDescription.length}/160</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Full Description *</Label>
                <Textarea id="description" placeholder="Detailed description of what students will learn" className="resize-none min-h-[120px]" value={courseData.description} onChange={(e) => setCourseData({ ...courseData, description: e.target.value })} />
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
                <Label htmlFor="youtubePromo" className="flex items-center gap-2">
                  <Youtube className="w-4 h-4 text-red-500" />
                  Promotional YouTube Video URL (Optional)
                </Label>
                <Input id="youtubePromo" placeholder="https://www.youtube.com/watch?v=..." value={courseData.youtubePromoUrl} onChange={(e) => setCourseData({ ...courseData, youtubePromoUrl: e.target.value })} />
                {promoVideoId && (
                  <div className="mt-3 rounded-lg overflow-hidden aspect-video bg-black max-w-lg">
                    <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${promoVideoId}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Tag className="w-4 h-4" />Tags (Optional)</Label>
                <div className="flex gap-2">
                  <Input placeholder="Add a tag and press Enter" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} className="flex-1" />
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
        )}

        {/* Step 2: Curriculum */}
        {currentStep === 2 && (
          <Card className="border-border">
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <CardTitle>Course Curriculum</CardTitle>
                  <CardDescription>Add lessons with YouTube videos</CardDescription>
                </div>
                <Badge variant="secondary">{lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {lessons.map((lesson, index) => (
                <Card key={index} className="border-border">
                  <CardHeader className="p-4 pb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <GripVertical className="w-5 h-5 text-muted-foreground cursor-move hidden sm:block" />
                      <Badge variant="outline" className="text-xs">Lesson {index + 1}</Badge>
                      <div className="flex-1" />
                      <div className="flex items-center gap-2">
                        <Switch checked={lesson.isFree} onCheckedChange={(checked) => updateLesson(index, { isFree: checked })} />
                        <Label className="text-xs whitespace-nowrap">Free Preview</Label>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => removeLesson(index)} disabled={lessons.length === 1}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-2 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm">Lesson Title *</Label>
                        <Input value={lesson.title} onChange={(e) => updateLesson(index, { title: e.target.value })} placeholder="e.g., Introduction to Essay Writing" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">Duration</Label>
                        <Input value={lesson.duration} onChange={(e) => updateLesson(index, { duration: e.target.value })} placeholder="e.g., 15:30" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">Description</Label>
                      <Textarea value={lesson.description} onChange={(e) => updateLesson(index, { description: e.target.value })} placeholder="Brief description of this lesson" className="resize-none min-h-[60px]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-sm"><Youtube className="w-4 h-4 text-red-500" />YouTube Video URL</Label>
                      <Input value={lesson.youtubeUrl} onChange={(e) => updateLesson(index, { youtubeUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." />
                      {getYouTubeVideoId(lesson.youtubeUrl) && (
                        <div className="mt-2 rounded-lg overflow-hidden aspect-video bg-black max-w-sm">
                          <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${getYouTubeVideoId(lesson.youtubeUrl)}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              <Button variant="outline" onClick={addLesson} className="w-full"><Plus className="w-4 h-4 mr-2" />Add Lesson</Button>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Pricing */}
        {currentStep === 3 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Set the price for your course</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <Label htmlFor="price">Sale Price (PKR) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rs.</span>
                    <Input id="price" type="number" placeholder="15000" className="pl-10" value={courseData.price} onChange={(e) => setCourseData({ ...courseData, price: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="originalPrice">Original Price (for discount)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Rs.</span>
                    <Input id="originalPrice" type="number" placeholder="25000" className="pl-10" value={courseData.originalPrice} onChange={(e) => setCourseData({ ...courseData, originalPrice: e.target.value })} />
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
                  <span className="text-2xl sm:text-3xl font-bold text-foreground">Rs. {Number(courseData.price || 0).toLocaleString()}</span>
                  {courseData.originalPrice && Number(courseData.originalPrice) > Number(courseData.price) && (
                    <span className="text-base sm:text-lg text-muted-foreground line-through">Rs. {Number(courseData.originalPrice).toLocaleString()}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Preview */}
        {currentStep === 4 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Course Preview</CardTitle>
              <CardDescription>Review your course before publishing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 sm:p-6 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                  {promoVideoId ? (
                    <div className="w-full lg:w-64 aspect-video rounded-lg overflow-hidden bg-black flex-shrink-0">
                      <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${promoVideoId}`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                    </div>
                  ) : (
                    <div className="w-full lg:w-64 aspect-video rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-white/50" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="secondary">{categories.find(c => c.value === courseData.category)?.label || 'Uncategorized'}</Badge>
                      <Badge variant="outline">{levels.find(l => l.value === courseData.level)?.label || 'All Levels'}</Badge>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2 break-words">{courseData.title || 'Untitled Course'}</h2>
                    <p className="text-muted-foreground text-sm sm:text-base mb-4 line-clamp-2">{courseData.shortDescription || 'No description provided'}</p>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-xl sm:text-2xl font-bold text-foreground">Rs. {Number(courseData.price || 0).toLocaleString()}</span>
                      {courseData.originalPrice && Number(courseData.originalPrice) > Number(courseData.price) && (
                        <span className="text-muted-foreground line-through">Rs. {Number(courseData.originalPrice).toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {courseData.tags.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2 text-sm">Tags</h4>
                  <div className="flex flex-wrap gap-2">{courseData.tags.map(tag => (<Badge key={tag} variant="secondary">{tag}</Badge>))}</div>
                </div>
              )}

              <div>
                <h4 className="font-medium mb-2 text-sm">Curriculum ({lessons.length} lessons)</h4>
                <div className="space-y-2">
                  {lessons.map((lesson, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs sm:text-sm font-medium text-indigo-500 flex-shrink-0">{index + 1}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{lesson.title || 'Untitled Lesson'}</div>
                        {lesson.duration && <div className="text-xs text-muted-foreground">{lesson.duration}</div>}
                      </div>
                      {lesson.isFree && <Badge variant="secondary" className="text-xs flex-shrink-0">Free</Badge>}
                      {lesson.youtubeUrl && <Video className="w-4 h-4 text-red-500 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg border border-border">
                <h4 className="font-medium mb-3 text-sm">Publishing Checklist</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${isStep1Valid ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                    <span className={`text-sm ${isStep1Valid ? 'text-foreground' : 'text-muted-foreground'}`}>Basic information complete</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${isStep2Valid ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                    <span className={`text-sm ${isStep2Valid ? 'text-foreground' : 'text-muted-foreground'}`}>At least one lesson added</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${isStep3Valid ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                    <span className={`text-sm ${isStep3Valid ? 'text-foreground' : 'text-muted-foreground'}`}>Price configured</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex justify-between gap-4">
        <Button variant="outline" onClick={() => setCurrentStep(Math.max(1, currentStep - 1))} disabled={currentStep === 1} className="flex-1 sm:flex-none">
          <ArrowLeft className="w-4 h-4 mr-2" />Previous
        </Button>
        {currentStep < 4 ? (
          <Button onClick={() => setCurrentStep(Math.min(4, currentStep + 1))} className="bg-gradient-to-r from-indigo-500 to-purple-600 flex-1 sm:flex-none">
            Next<ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
          </Button>
        ) : (
          <Button onClick={handlePublish} disabled={isLoading} className="bg-gradient-to-r from-emerald-500 to-teal-600 flex-1 sm:flex-none">
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}Publish Course
          </Button>
        )}
      </div>
    </div>
  )
}
