"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Play,
  Clock,
  Users,
  BookOpen,
  Star,
  Award,
  Globe,
  CheckCircle,
  ChevronDown,
  FileText,
  MessageCircle,
  Share2,
  Heart,
  Shield,
  Video,
  Download,
  Loader2,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { LandingNavbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { EnrollmentModal } from "@/components/enrollment/enrollment-modal"
import { useAuthStore } from "@/lib/auth-store"
import { useEnrollmentStore } from "@/lib/enrollment-store"

// Mock course data
const course = {
  id: "1",
  title: "CSS English Essay Writing Masterclass",
  slug: "css-english-essay-writing-masterclass",
  description:
    "Master the art of essay writing for CSS examination with comprehensive techniques, structured approaches, and extensive practice. This course covers all aspects of essay writing including thesis development, argumentation, and proper formatting required for competitive exams.",
  instructor: {
    name: "Prof. Ahmad Khan",
    title: "Senior English Lecturer",
    avatar: null,
    bio: "Prof. Ahmad Khan has over 15 years of experience in teaching English for competitive examinations. He has helped thousands of students successfully clear CSS and PMS examinations.",
    students: 5200,
    courses: 8,
    rating: 4.9,
  },
  price: 15000,
  originalPrice: 25000,
  rating: 4.9,
  reviewsCount: 245,
  studentsCount: 1250,
  lessonsCount: 48,
  duration: "24 hours",
  level: "Intermediate",
  category: "CSS Preparation",
  language: "Urdu/English",
  lastUpdated: "January 2024",
  featured: true,
  bestseller: true,
  includes: [
    { icon: Video, text: "24 hours on-demand video" },
    { icon: FileText, text: "15 downloadable resources" },
    { icon: Download, text: "Access on mobile and TV" },
    { icon: Award, text: "Certificate of completion" },
    { icon: MessageCircle, text: "Full lifetime access" },
    { icon: Globe, text: "Community support" },
  ],
  whatYouWillLearn: [
    "Master the fundamentals of CSS essay writing structure",
    "Develop compelling thesis statements that drive your arguments",
    "Learn techniques for effective introduction and conclusion writing",
    "Understand how to support arguments with evidence and examples",
    "Practice time management strategies for exam conditions",
    "Analyze sample essays and learn from expert feedback",
    "Build vocabulary specific to competitive examinations",
    "Develop critical thinking and analytical skills",
  ],
  requirements: [
    "Basic understanding of English grammar",
    "Willingness to practice writing regularly",
    "Access to a computer or mobile device",
    "Dedication to complete all assignments",
  ],
  modules: [
    {
      id: "m1",
      title: "Introduction to CSS Essay Writing",
      duration: "2h 30m",
      lessonsCount: 6,
      lessons: [
        { id: "l1", title: "Welcome & Course Overview", duration: "5:30", isFree: true },
        { id: "l2", title: "Understanding CSS Essay Requirements", duration: "12:45", isFree: true },
        { id: "l3", title: "Essay Types & Formats", duration: "15:20", isFree: false },
        { id: "l4", title: "Marking Criteria Breakdown", duration: "18:00", isFree: false },
        { id: "l5", title: "Common Mistakes to Avoid", duration: "14:30", isFree: false },
        { id: "l6", title: "Module Quiz", duration: "10:00", isFree: false },
      ],
    },
    {
      id: "m2",
      title: "Essay Structure & Planning",
      duration: "4h 15m",
      lessonsCount: 8,
      lessons: [
        { id: "l7", title: "Thesis Statement Crafting", duration: "18:00", isFree: false },
        { id: "l8", title: "Introduction Writing Techniques", duration: "20:15", isFree: false },
        { id: "l9", title: "Body Paragraph Structure", duration: "22:30", isFree: false },
        { id: "l10", title: "Supporting Arguments with Evidence", duration: "25:00", isFree: false },
        { id: "l11", title: "Transition & Coherence", duration: "16:45", isFree: false },
        { id: "l12", title: "Conclusion Writing", duration: "15:45", isFree: false },
        { id: "l13", title: "Outlining Practice", duration: "20:00", isFree: false },
        { id: "l14", title: "Module Quiz", duration: "15:00", isFree: false },
      ],
    },
    {
      id: "m3",
      title: "Advanced Writing Techniques",
      duration: "5h 00m",
      lessonsCount: 10,
      lessons: [
        { id: "l15", title: "Persuasive Writing", duration: "25:00", isFree: false },
        { id: "l16", title: "Critical Analysis", duration: "28:30", isFree: false },
        { id: "l17", title: "Argumentative Essays", duration: "30:00", isFree: false },
        { id: "l18", title: "Descriptive Writing", duration: "22:00", isFree: false },
        { id: "l19", title: "Narrative Techniques", duration: "24:00", isFree: false },
        { id: "l20", title: "Comparative Essays", duration: "26:00", isFree: false },
        { id: "l21", title: "Expository Writing", duration: "23:00", isFree: false },
        { id: "l22", title: "Reflective Essays", duration: "20:00", isFree: false },
        { id: "l23", title: "Mixed Format Essays", duration: "25:00", isFree: false },
        { id: "l24", title: "Module Quiz", duration: "15:00", isFree: false },
      ],
    },
  ],
  reviews: [
    {
      id: "r1",
      user: "Muhammad Ali",
      avatar: null,
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Excellent course! Prof. Ahmad Khan explains concepts clearly and provides practical examples. My essay writing has improved significantly.",
    },
    {
      id: "r2",
      user: "Fatima Zahra",
      avatar: null,
      rating: 5,
      date: "1 month ago",
      comment:
        "This course is a game-changer for CSS preparation. The structured approach to essay writing is exactly what I needed.",
    },
    {
      id: "r3",
      user: "Hassan Raza",
      avatar: null,
      rating: 4,
      date: "2 months ago",
      comment:
        "Very comprehensive course. Would recommend to anyone preparing for CSS. The practice exercises are particularly helpful.",
    },
  ],
}

export default function CourseDetailPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { isUserEnrolled, getEnrollmentStatus } = useEnrollmentStore()
  
  const [openModules, setOpenModules] = useState<string[]>(["m1"])
  const [enrollModalOpen, setEnrollModalOpen] = useState(false)
  
  const enrolled = user ? isUserEnrolled(course.id, user.id) : false
  const enrollmentStatus = user ? getEnrollmentStatus(course.id, user.id) : null

  const toggleModule = (moduleId: string) => {
    setOpenModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    )
  }

  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  )

  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-indigo-500 text-white border-0">
                {course.category}
              </Badge>
              {course.bestseller && (
                <Badge className="bg-amber-500 text-white border-0">
                  Bestseller
                </Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {course.title}
            </h1>

            <p className="text-lg text-white/80 mb-6 max-w-3xl">
              {course.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-white/70">
                  ({course.reviewsCount} reviews)
                </span>
              </span>
              <span className="flex items-center gap-1 text-white/70">
                <Users className="w-5 h-5" />
                {course.studentsCount.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1 text-white/70">
                <Globe className="w-5 h-5" />
                {course.language}
              </span>
              <span className="flex items-center gap-1 text-white/70">
                <Clock className="w-5 h-5" />
                Last updated {course.lastUpdated}
              </span>
            </div>

            {/* Instructor */}
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-indigo-500 text-white">
                  {course.instructor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Created by {course.instructor.name}</p>
                <p className="text-sm text-white/70">{course.instructor.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column - Course Content */}
            <div className="flex-1 space-y-8">
              {/* What You&apos;ll Learn */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    What You&apos;ll Learn
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-3">
                    {course.whatYouWillLearn.map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Course Content */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-500" />
                      Course Content
                    </CardTitle>
                    <div className="text-sm text-muted-foreground">
                      {course.modules.length} modules - {course.lessonsCount}{" "}
                      lessons - {course.duration} total
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {course.modules.map((module) => (
                    <Collapsible
                      key={module.id}
                      open={openModules.includes(module.id)}
                      onOpenChange={() => toggleModule(module.id)}
                    >
                      <CollapsibleTrigger className="w-full">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                          <div className="flex items-center gap-3">
                            <ChevronDown
                              className={`w-5 h-5 transition-transform ${
                                openModules.includes(module.id) ? "rotate-180" : ""
                              }`}
                            />
                            <span className="font-medium text-foreground">
                              {module.title}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {module.lessonsCount} lessons - {module.duration}
                          </span>
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="ml-8 mt-1 space-y-1">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <Play className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm text-foreground">
                                  {lesson.title}
                                </span>
                                {lesson.isFree && (
                                  <Badge
                                    variant="outline"
                                    className="text-xs text-emerald-600 border-emerald-500/30"
                                  >
                                    Preview
                                  </Badge>
                                )}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {lesson.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {course.requirements.map((req, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Instructor */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Instructor</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="bg-indigo-500 text-white text-xl">
                        {course.instructor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {course.instructor.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {course.instructor.title}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          {course.instructor.rating} Rating
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {course.instructor.students.toLocaleString()} Students
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {course.instructor.courses} Courses
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-foreground">
                        {course.instructor.bio}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      Student Reviews
                    </CardTitle>
                    <Button variant="outline" size="sm">
                      Write a Review
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Rating Summary */}
                  <div className="flex items-center gap-8 mb-6 pb-6 border-b border-border">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-foreground">
                        {course.rating}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= course.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Course Rating
                      </p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-2">
                          <Progress
                            value={stars === 5 ? 78 : stars === 4 ? 15 : 7}
                            className="h-2 flex-1"
                          />
                          <span className="text-sm text-muted-foreground w-20">
                            {stars} stars
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Review List */}
                  <div className="space-y-6">
                    {course.reviews.map((review) => (
                      <div key={review.id} className="space-y-2">
                        <div className="flex items-start gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-indigo-500/10 text-indigo-500">
                              {review.user
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-foreground">
                                {review.user}
                              </h4>
                              <span className="text-sm text-muted-foreground">
                                {review.date}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="mt-2 text-sm text-foreground">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full mt-6">
                    See All Reviews
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Pricing Card */}
            <div className="lg:w-96">
              <div className="sticky top-24">
                <Card className="border-border shadow-xl">
                  {/* Preview Image */}
                  <div className="relative h-48 bg-gradient-to-br from-indigo-600 to-purple-700">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </button>
                    </div>
                    <Badge className="absolute bottom-3 left-3 bg-black/50 text-white border-0">
                      Preview this course
                    </Badge>
                  </div>

                  <CardContent className="p-6 space-y-6">
                    {/* Price */}
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-bold text-foreground">
                        Rs. {course.price.toLocaleString()}
                      </span>
                      <span className="text-lg text-muted-foreground line-through">
                        Rs. {course.originalPrice.toLocaleString()}
                      </span>
                      <Badge className="bg-emerald-500 text-white border-0">
                        {discount}% OFF
                      </Badge>
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3">
                      {enrolled ? (
                        <Button 
                          className="w-full h-12 text-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                          onClick={() => router.push(`/dashboard/student/courses/${course.id}/learn`)}
                        >
                          <Play className="w-5 h-5 mr-2" />
                          Continue Learning
                        </Button>
                      ) : enrollmentStatus === "pending" ? (
                        <Button 
                          className="w-full h-12 text-lg bg-amber-500 hover:bg-amber-600"
                          disabled
                        >
                          <Clock className="w-5 h-5 mr-2" />
                          Pending Approval
                        </Button>
                      ) : (
                        <Button 
                          className="w-full h-12 text-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                          onClick={() => setEnrollModalOpen(true)}
                        >
                          Enroll Now
                        </Button>
                      )}
                      <div className="flex gap-3">
                        <Button variant="outline" className="flex-1">
                          <Heart className="w-4 h-4 mr-2" />
                          Wishlist
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>

                    {/* Guarantee */}
                    <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
                      <Shield className="w-4 h-4" />
                      30-Day Money-Back Guarantee
                    </div>

                    {/* Course Includes */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">
                        This course includes:
                      </h4>
                      <div className="space-y-3">
                        {course.includes.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 text-sm text-foreground"
                          >
                            <item.icon className="w-5 h-5 text-muted-foreground" />
                            {item.text}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-2">
                        Payment methods accepted:
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">JazzCash</Badge>
                        <Badge variant="outline">Easypaisa</Badge>
                        <Badge variant="outline">Bank Transfer</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Enrollment Modal */}
      <EnrollmentModal
        course={{
          id: course.id,
          title: course.title,
          slug: course.slug,
          instructor: course.instructor.name,
          price: course.price,
          originalPrice: course.originalPrice,
          category: course.category,
          level: course.level,
          duration: course.duration,
          lessonsCount: course.lessonsCount,
        }}
        open={enrollModalOpen}
        onOpenChange={setEnrollModalOpen}
      />
    </div>
  )
}
