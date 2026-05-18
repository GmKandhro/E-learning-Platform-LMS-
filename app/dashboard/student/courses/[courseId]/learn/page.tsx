"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { useParams, useSearchParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  Play,
  CheckCircle,
  FileText,
  Download,
  MessageCircle,
  Flag,
  BookOpen,
  Clock,
  ChevronDown,
  Lock,
  X,
  Send,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { VideoPlayer } from "@/components/course/video-player"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

// Mock course data
const courseData = {
  id: "1",
  title: "CSS English Essay Writing Masterclass",
  instructor: "Prof. Ahmad Khan",
  progress: 65,
  modules: [
    {
      id: "m1",
      title: "Introduction to Essay Writing",
      lessons: [
        { id: "l1", title: "Welcome & Course Overview", duration: "5:30", completed: true, videoId: "dQw4w9WgXcQ", description: "Get introduced to the course structure and what you'll learn throughout this masterclass.", resources: [{ id: "r1", name: "Course Syllabus.pdf", size: "120 KB" }] },
        { id: "l2", title: "Understanding CSS Essay Requirements", duration: "12:45", completed: true, videoId: "dQw4w9WgXcQ", description: "Learn about the specific requirements and expectations for CSS essay examinations.", resources: [{ id: "r2", name: "CSS Essay Guidelines.pdf", size: "245 KB" }] },
        { id: "l3", title: "Essay Types & Formats", duration: "15:20", completed: true, videoId: "dQw4w9WgXcQ", description: "Explore different types of essays and their formats commonly asked in CSS exams.", resources: [] },
      ],
    },
    {
      id: "m2",
      title: "Essay Structure & Planning",
      lessons: [
        { id: "l4", title: "Thesis Statement Crafting", duration: "18:00", completed: true, videoId: "dQw4w9WgXcQ", description: "Master the art of creating compelling thesis statements that anchor your essays.", resources: [{ id: "r3", name: "Thesis Examples.pdf", size: "180 KB" }] },
        { id: "l5", title: "Introduction Writing Techniques", duration: "20:15", completed: true, videoId: "dQw4w9WgXcQ", description: "Learn proven techniques for writing engaging introductions that capture readers.", resources: [] },
        { id: "l6", title: "Body Paragraph Structure", duration: "22:30", completed: false, videoId: "dQw4w9WgXcQ", description: "Learn how to structure effective body paragraphs that support your thesis and engage your readers.", resources: [{ id: "r4", name: "Body Paragraph Template.pdf", size: "245 KB" }, { id: "r5", name: "Practice Exercises.pdf", size: "128 KB" }] },
        { id: "l7", title: "Conclusion Writing", duration: "15:45", completed: false, videoId: "dQw4w9WgXcQ", description: "Master the art of writing powerful conclusions that leave lasting impressions.", resources: [] },
      ],
    },
    {
      id: "m3",
      title: "Advanced Writing Techniques",
      lessons: [
        { id: "l8", title: "Persuasive Writing", duration: "25:00", completed: false, videoId: "dQw4w9WgXcQ", locked: false, description: "Learn advanced persuasive writing techniques to strengthen your arguments.", resources: [] },
        { id: "l9", title: "Critical Analysis", duration: "28:30", completed: false, videoId: "dQw4w9WgXcQ", locked: false, description: "Develop critical analysis skills essential for high-scoring essays.", resources: [] },
        { id: "l10", title: "Argumentative Essays", duration: "30:00", completed: false, videoId: "dQw4w9WgXcQ", locked: false, description: "Master the art of writing compelling argumentative essays.", resources: [] },
      ],
    },
  ],
}

// Flatten all lessons for navigation
const getAllLessons = () => {
  const lessons: { id: string; title: string; duration: string; completed: boolean; videoId: string; locked?: boolean; moduleId: string; moduleTitle: string; description: string; resources: { id: string; name: string; size: string }[] }[] = []
  courseData.modules.forEach(module => {
    module.lessons.forEach(lesson => {
      lessons.push({
        ...lesson,
        moduleId: module.id,
        moduleTitle: module.title,
        locked: lesson.locked || false,
        description: lesson.description || "",
        resources: lesson.resources || [],
      })
    })
  })
  return lessons
}

export default function CourseLearnPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const lessonIdParam = searchParams.get("lesson")
  const allLessons = useMemo(() => getAllLessons(), [])
  
  const [openModules, setOpenModules] = useState<string[]>(["m1", "m2", "m3"])
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [completedLessons, setCompletedLessons] = useState<string[]>(
    allLessons.filter(l => l.completed).map(l => l.id)
  )
  const [reportDialogOpen, setReportDialogOpen] = useState(false)
  const [reportType, setReportType] = useState("")
  const [reportDescription, setReportDescription] = useState("")
  
  // Find current lesson
  const currentLessonIndex = useMemo(() => {
    const index = allLessons.findIndex(l => l.id === lessonIdParam)
    return index !== -1 ? index : 0
  }, [lessonIdParam, allLessons])
  
  const currentLesson = allLessons[currentLessonIndex]
  const previousLesson = currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null
  const nextLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null

  // Ensure correct module is open when lesson changes
  useEffect(() => {
    if (currentLesson && !openModules.includes(currentLesson.moduleId)) {
      setOpenModules(prev => [...prev, currentLesson.moduleId])
    }
  }, [currentLesson, openModules])

  const toggleModule = (moduleId: string) => {
    setOpenModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    )
  }

  const totalLessons = allLessons.length
  const completedCount = completedLessons.length
  const progressPercentage = Math.round((completedCount / totalLessons) * 100)

  const navigateToLesson = (lessonId: string) => {
    const lesson = allLessons.find(l => l.id === lessonId)
    if (lesson && !lesson.locked) {
      router.push(`/dashboard/student/courses/${params.courseId}/learn?lesson=${lessonId}`)
    }
  }

  const handlePreviousLesson = () => {
    if (previousLesson && !previousLesson.locked) {
      navigateToLesson(previousLesson.id)
    }
  }

  const handleNextLesson = () => {
    if (nextLesson && !nextLesson.locked) {
      navigateToLesson(nextLesson.id)
    }
  }

  const handleMarkComplete = () => {
    if (currentLesson && !completedLessons.includes(currentLesson.id)) {
      setCompletedLessons(prev => [...prev, currentLesson.id])
      toast.success("Lesson marked as complete!")
      
      // Auto navigate to next lesson after marking complete
      if (nextLesson && !nextLesson.locked) {
        setTimeout(() => {
          navigateToLesson(nextLesson.id)
        }, 1500)
      }
    }
  }

  const handleSubmitReport = () => {
    if (!reportType || !reportDescription.trim()) {
      toast.error("Please fill in all fields")
      return
    }
    
    toast.success("Issue reported successfully! We'll look into it.")
    setReportDialogOpen(false)
    setReportType("")
    setReportDescription("")
  }

  const isLessonCompleted = (lessonId: string) => completedLessons.includes(lessonId)
  const isCurrentLesson = (lessonId: string) => currentLesson?.id === lessonId

  return (
    <div className="flex min-h-screen -m-4 md:-m-8">
      {/* Sidebar - Course Content */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 0 : 320 }}
        className="flex-shrink-0 border-r border-border bg-card overflow-hidden hidden md:block"
      >
        <div className="w-[320px] h-full flex flex-col">
          {/* Course Header */}
          <div className="p-4 border-b border-border">
            <Link 
              href="/dashboard/student/courses" 
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-3"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to My Courses
            </Link>
            <h2 className="font-semibold text-foreground line-clamp-2 text-sm">{courseData.title}</h2>
            <p className="text-xs text-muted-foreground mt-1">{courseData.instructor}</p>
            <div className="flex items-center gap-2 mt-3">
              <Progress value={progressPercentage} className="flex-1 h-2" />
              <span className="text-sm font-medium">{progressPercentage}%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {completedCount} of {totalLessons} lessons completed
            </p>
          </div>

          {/* Lessons List */}
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-2">
              {courseData.modules.map((module) => (
                <Collapsible
                  key={module.id}
                  open={openModules.includes(module.id)}
                  onOpenChange={() => toggleModule(module.id)}
                >
                  <CollapsibleTrigger className="w-full">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium text-xs text-foreground text-left">{module.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {module.lessons.filter(l => isLessonCompleted(l.id)).length}/{module.lessons.length}
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${openModules.includes(module.id) ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="mt-1 ml-2 space-y-1">
                      {module.lessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          onClick={() => !lesson.locked && navigateToLesson(lesson.id)}
                          disabled={lesson.locked}
                          className={`w-full flex items-center gap-2 p-2.5 rounded-lg transition-colors text-left ${
                            isCurrentLesson(lesson.id)
                              ? 'bg-indigo-500/10 border border-indigo-500/30' 
                              : lesson.locked 
                                ? 'opacity-50 cursor-not-allowed' 
                                : 'hover:bg-secondary/50 cursor-pointer'
                          }`}
                        >
                          {isLessonCompleted(lesson.id) ? (
                            <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          ) : lesson.locked ? (
                            <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          ) : isCurrentLesson(lesson.id) ? (
                            <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
                              <Play className="w-2.5 h-2.5 text-white ml-0.5" />
                            </div>
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-muted-foreground flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs truncate ${isCurrentLesson(lesson.id) ? 'font-medium text-indigo-500' : 'text-foreground'}`}>
                              {lesson.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />
                              {lesson.duration}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </ScrollArea>
        </div>
      </motion.aside>

      {/* Toggle Sidebar Button - Desktop */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="hidden md:flex absolute top-1/2 -translate-y-1/2 w-6 h-12 bg-card border border-border rounded-r-lg items-center justify-center hover:bg-secondary transition-colors z-10"
        style={{ left: sidebarCollapsed ? 0 : 320 }}
      >
        {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden p-4 border-b border-border bg-card">
          <Link 
            href="/dashboard/student/courses" 
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Courses
          </Link>
          <h2 className="font-semibold text-foreground text-sm line-clamp-1">{courseData.title}</h2>
          <div className="flex items-center gap-2 mt-2">
            <Progress value={progressPercentage} className="flex-1 h-1.5" />
            <span className="text-xs font-medium">{progressPercentage}%</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 md:p-8">
          {/* Video Player */}
          {currentLesson && (
            <VideoPlayer 
              videoId={currentLesson.videoId} 
              title={currentLesson.title}
              isCompleted={isLessonCompleted(currentLesson.id)}
              onComplete={handleMarkComplete}
            />
          )}

          {/* Lesson Info */}
          <div className="mt-4 md:mt-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex-1">
                <Badge variant="outline" className="mb-2 text-xs">
                  {currentLesson?.moduleTitle}
                </Badge>
                <h1 className="text-xl md:text-2xl font-bold text-foreground">{currentLesson?.title}</h1>
                <p className="text-muted-foreground mt-2 text-sm">{currentLesson?.description}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setReportDialogOpen(true)}
                  className="text-xs"
                >
                  <Flag className="w-3.5 h-3.5 mr-1.5" />
                  Report Issue
                </Button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mt-6 pt-6 border-t border-border gap-3">
              <Button 
                variant="outline" 
                disabled={!previousLesson || previousLesson.locked}
                onClick={handlePreviousLesson}
                className="w-full sm:w-auto order-2 sm:order-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                <span className="truncate">
                  {previousLesson ? previousLesson.title : "No Previous"}
                </span>
              </Button>
              
              {!isLessonCompleted(currentLesson?.id || "") && (
                <Button 
                  onClick={handleMarkComplete}
                  variant="secondary"
                  className="w-full sm:w-auto order-1 sm:order-2"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Complete
                </Button>
              )}
              
              <Button 
                className="bg-gradient-to-r from-indigo-500 to-purple-600 w-full sm:w-auto order-3"
                disabled={!nextLesson || nextLesson.locked}
                onClick={handleNextLesson}
              >
                <span className="truncate">
                  {nextLesson ? nextLesson.title : "Course Complete!"}
                </span>
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Mobile Lesson Selector */}
          <div className="md:hidden mt-6">
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Course Content
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-2">
                <div className="border border-border rounded-lg p-3 space-y-2 max-h-64 overflow-y-auto">
                  {courseData.modules.map((module) => (
                    <div key={module.id} className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground px-2">{module.title}</p>
                      {module.lessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          onClick={() => !lesson.locked && navigateToLesson(lesson.id)}
                          disabled={lesson.locked}
                          className={`w-full flex items-center gap-2 p-2 rounded-lg text-left text-xs ${
                            isCurrentLesson(lesson.id)
                              ? 'bg-indigo-500/10 text-indigo-500'
                              : lesson.locked
                                ? 'opacity-50 cursor-not-allowed'
                                : 'hover:bg-secondary/50'
                          }`}
                        >
                          {isLessonCompleted(lesson.id) ? (
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                          ) : lesson.locked ? (
                            <Lock className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* Tabs: Resources, Notes, Discussion */}
          <Tabs defaultValue="resources" className="mt-6 md:mt-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="resources" className="text-xs sm:text-sm">
                <FileText className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                Resources
              </TabsTrigger>
              <TabsTrigger value="notes" className="text-xs sm:text-sm">
                <BookOpen className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                Notes
              </TabsTrigger>
              <TabsTrigger value="discussion" className="text-xs sm:text-sm">
                <MessageCircle className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                Discussion
              </TabsTrigger>
            </TabsList>

            <TabsContent value="resources" className="mt-4">
              <div className="space-y-3">
                {currentLesson?.resources && currentLesson.resources.length > 0 ? (
                  currentLesson.resources.map((resource) => (
                    <div 
                      key={resource.id}
                      className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                          <FileText className="w-4 h-4 md:w-5 md:h-5 text-indigo-500" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{resource.name}</p>
                          <p className="text-xs text-muted-foreground">{resource.size}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="text-xs">
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        <span className="hidden sm:inline">Download</span>
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No resources for this lesson</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <div className="bg-secondary/50 rounded-lg p-4 md:p-6">
                <Textarea 
                  placeholder="Take notes here... Your notes are automatically saved."
                  className="w-full min-h-[150px] md:min-h-[200px] bg-transparent resize-none focus-visible:ring-1 text-sm"
                />
              </div>
            </TabsContent>

            <TabsContent value="discussion" className="mt-4">
              <div className="bg-secondary/50 rounded-lg p-6 md:p-8 text-center">
                <MessageCircle className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground mb-2">Discussion Forum</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  Ask questions and discuss with your classmates and instructor
                </p>
                <Button>Start a Discussion</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Report Issue Dialog */}
      <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Report an Issue
            </DialogTitle>
            <DialogDescription>
              Let us know if there&apos;s a problem with this lesson.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Issue Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video not playing</SelectItem>
                  <SelectItem value="audio">Audio issues</SelectItem>
                  <SelectItem value="content">Content error</SelectItem>
                  <SelectItem value="resources">Missing resources</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Please describe the issue in detail..."
                value={reportDescription}
                onChange={(e) => setReportDescription(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setReportDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitReport}>
              <Send className="w-4 h-4 mr-2" />
              Submit Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
