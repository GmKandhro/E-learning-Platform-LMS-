"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Star, Clock, Users, BookOpen, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const courses = [
  {
    id: 1,
    title: "CSS English Essay Writing Masterclass",
    description: "Master the art of essay writing for CSS exams with proven techniques and strategies.",
    instructor: "Prof. Ahmad Khan",
    rating: 4.9,
    students: 2500,
    lessons: 48,
    duration: "24 hours",
    price: 15000,
    originalPrice: 25000,
    image: "/images/course-essay.jpg",
    level: "Advanced",
    featured: true,
    category: "CSS Preparation",
  },
  {
    id: 2,
    title: "PMS English Precis & Comprehension",
    description: "Develop strong precis writing and comprehension skills for PMS examinations.",
    instructor: "Dr. Sarah Ahmed",
    rating: 4.8,
    students: 1800,
    lessons: 36,
    duration: "18 hours",
    price: 12000,
    originalPrice: 20000,
    image: "/images/course-precis.jpg",
    level: "Intermediate",
    featured: true,
    category: "PMS Preparation",
  },
  {
    id: 3,
    title: "English Grammar Fundamentals",
    description: "Build a strong foundation in English grammar from basics to advanced concepts.",
    instructor: "Ms. Fatima Ali",
    rating: 4.7,
    students: 3200,
    lessons: 60,
    duration: "30 hours",
    price: 8000,
    originalPrice: 15000,
    image: "/images/course-grammar.jpg",
    level: "Beginner",
    featured: false,
    category: "Grammar",
  },
  {
    id: 4,
    title: "IELTS Preparation Complete Course",
    description: "Comprehensive IELTS preparation covering all four modules with practice tests.",
    instructor: "Mr. Hassan Raza",
    rating: 4.9,
    students: 2100,
    lessons: 72,
    duration: "36 hours",
    price: 20000,
    originalPrice: 35000,
    image: "/images/course-ielts.jpg",
    level: "All Levels",
    featured: true,
    category: "IELTS",
  },
]

export function CoursesSection() {
  return (
    <section id="courses" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-indigo-950/10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
              <BookOpen className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Popular Courses</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-foreground">Start Learning</span>{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Today
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Explore our most popular courses designed by expert instructors to help you succeed.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start lg:self-auto">
            <Link href="/courses">
              View All Courses
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/courses/${course.id}`}>
                <div className="h-full bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-500/30 hover:-translate-y-1">
                  {/* Course Image */}
                  <div className="relative h-48 bg-gradient-to-br from-indigo-600 to-purple-700 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    {course.featured && (
                      <Badge className="absolute top-4 left-4 bg-amber-500 hover:bg-amber-600 text-white">
                        Featured
                      </Badge>
                    )}
                    <Badge className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm hover:bg-black/50">
                      {course.level}
                    </Badge>
                  </div>

                  {/* Course Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {course.category}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-purple-400 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    {/* Instructor */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
                      <span className="text-sm text-muted-foreground">{course.instructor}</span>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-foreground">
                          Rs. {course.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          Rs. {course.originalPrice.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-xs text-emerald-400 font-medium">
                        {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
