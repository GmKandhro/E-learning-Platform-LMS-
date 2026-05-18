"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Star,
  Clock,
  Users,
  BookOpen,
  Play,
  ChevronDown,
  SlidersHorizontal,
  LayoutGrid,
  List,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { LandingNavbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

// Mock course data
const allCourses = [
  {
    id: "1",
    title: "CSS English Essay Writing Masterclass",
    slug: "css-english-essay-writing-masterclass",
    instructor: "Prof. Ahmad Khan",
    instructorAvatar: null,
    description: "Master the art of essay writing for CSS examination with comprehensive techniques and practice.",
    price: 15000,
    originalPrice: 25000,
    rating: 4.9,
    reviewsCount: 245,
    studentsCount: 1250,
    lessonsCount: 48,
    duration: "24 hours",
    level: "Intermediate",
    category: "CSS Preparation",
    featured: true,
    bestseller: true,
    thumbnail: null,
  },
  {
    id: "2",
    title: "PMS English Precis & Comprehension",
    slug: "pms-english-precis-comprehension",
    instructor: "Dr. Sarah Ahmed",
    instructorAvatar: null,
    description: "Develop strong precis writing and comprehension skills essential for PMS examination success.",
    price: 12000,
    originalPrice: 20000,
    rating: 4.8,
    reviewsCount: 189,
    studentsCount: 890,
    lessonsCount: 36,
    duration: "18 hours",
    level: "Intermediate",
    category: "PMS Preparation",
    featured: true,
    bestseller: false,
    thumbnail: null,
  },
  {
    id: "3",
    title: "English Grammar Fundamentals",
    slug: "english-grammar-fundamentals",
    instructor: "Ms. Fatima Ali",
    instructorAvatar: null,
    description: "Build a strong foundation in English grammar with comprehensive lessons and exercises.",
    price: 8000,
    originalPrice: 12000,
    rating: 4.9,
    reviewsCount: 412,
    studentsCount: 2100,
    lessonsCount: 60,
    duration: "30 hours",
    level: "Beginner",
    category: "Grammar",
    featured: false,
    bestseller: true,
    thumbnail: null,
  },
  {
    id: "4",
    title: "IELTS Preparation Complete Course",
    slug: "ielts-preparation-complete-course",
    instructor: "Mr. Hassan Raza",
    instructorAvatar: null,
    description: "Comprehensive IELTS preparation covering all four modules with mock tests and feedback.",
    price: 20000,
    originalPrice: 35000,
    rating: 4.9,
    reviewsCount: 567,
    studentsCount: 3200,
    lessonsCount: 80,
    duration: "40 hours",
    level: "All Levels",
    category: "IELTS/TOEFL",
    featured: true,
    bestseller: true,
    thumbnail: null,
  },
  {
    id: "5",
    title: "Spoken English for Professionals",
    slug: "spoken-english-for-professionals",
    instructor: "Ms. Ayesha Khan",
    instructorAvatar: null,
    description: "Enhance your spoken English skills for professional settings and business communication.",
    price: 10000,
    originalPrice: 15000,
    rating: 4.7,
    reviewsCount: 234,
    studentsCount: 1450,
    lessonsCount: 40,
    duration: "20 hours",
    level: "Intermediate",
    category: "Speaking",
    featured: false,
    bestseller: false,
    thumbnail: null,
  },
  {
    id: "6",
    title: "Advanced Essay Techniques for CSS",
    slug: "advanced-essay-techniques-css",
    instructor: "Prof. Ahmad Khan",
    instructorAvatar: null,
    description: "Take your essay writing to the next level with advanced techniques and strategies.",
    price: 18000,
    originalPrice: 28000,
    rating: 4.8,
    reviewsCount: 156,
    studentsCount: 680,
    lessonsCount: 32,
    duration: "16 hours",
    level: "Advanced",
    category: "CSS Preparation",
    featured: false,
    bestseller: false,
    thumbnail: null,
  },
  {
    id: "7",
    title: "Business English Communication",
    slug: "business-english-communication",
    instructor: "Dr. Usman Ali",
    instructorAvatar: null,
    description: "Master business English for emails, meetings, presentations, and negotiations.",
    price: 14000,
    originalPrice: 22000,
    rating: 4.6,
    reviewsCount: 178,
    studentsCount: 920,
    lessonsCount: 45,
    duration: "22 hours",
    level: "Intermediate",
    category: "Business English",
    featured: false,
    bestseller: false,
    thumbnail: null,
  },
  {
    id: "8",
    title: "English Vocabulary Builder",
    slug: "english-vocabulary-builder",
    instructor: "Ms. Fatima Ali",
    instructorAvatar: null,
    description: "Expand your vocabulary with systematic learning and retention techniques.",
    price: 6000,
    originalPrice: 10000,
    rating: 4.8,
    reviewsCount: 289,
    studentsCount: 1800,
    lessonsCount: 50,
    duration: "25 hours",
    level: "Beginner",
    category: "Vocabulary",
    featured: false,
    bestseller: false,
    thumbnail: null,
  },
]

const categories = [
  { id: "all", name: "All Categories", count: allCourses.length },
  { id: "css", name: "CSS Preparation", count: 2 },
  { id: "pms", name: "PMS Preparation", count: 1 },
  { id: "ielts", name: "IELTS/TOEFL", count: 1 },
  { id: "grammar", name: "Grammar", count: 1 },
  { id: "speaking", name: "Speaking", count: 1 },
  { id: "business", name: "Business English", count: 1 },
  { id: "vocabulary", name: "Vocabulary", count: 1 },
]

const levels = ["Beginner", "Intermediate", "Advanced", "All Levels"]

export default function CourseCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 35000])
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [openFilters, setOpenFilters] = useState({
    category: true,
    level: true,
    price: true,
  })

  // Filter courses
  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "all" ||
      course.category.toLowerCase().includes(selectedCategory.toLowerCase())
    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(course.level)
    const matchesPrice =
      course.price >= priceRange[0] && course.price <= priceRange[1]

    return matchesSearch && matchesCategory && matchesLevel && matchesPrice
  })

  // Sort courses
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.studentsCount - a.studentsCount
      case "rating":
        return b.rating - a.rating
      case "newest":
        return 0 // Would use createdAt in real implementation
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      default:
        return 0
    }
  })

  const toggleLevel = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    )
  }

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <Collapsible
        open={openFilters.category}
        onOpenChange={(open) =>
          setOpenFilters((prev) => ({ ...prev, category: open }))
        }
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h3 className="font-semibold text-foreground">Category</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              openFilters.category ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-3 space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category.id
                  ? "bg-indigo-500/10 text-indigo-600"
                  : "hover:bg-secondary text-muted-foreground"
              }`}
            >
              <span>{category.name}</span>
              <span className="text-xs">({category.count})</span>
            </button>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Level Filter */}
      <Collapsible
        open={openFilters.level}
        onOpenChange={(open) =>
          setOpenFilters((prev) => ({ ...prev, level: open }))
        }
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h3 className="font-semibold text-foreground">Level</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              openFilters.level ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-3 space-y-3">
          {levels.map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={level}
                checked={selectedLevels.includes(level)}
                onCheckedChange={() => toggleLevel(level)}
              />
              <Label htmlFor={level} className="text-sm cursor-pointer">
                {level}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Price Filter */}
      <Collapsible
        open={openFilters.price}
        onOpenChange={(open) =>
          setOpenFilters((prev) => ({ ...prev, price: open }))
        }
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full">
          <h3 className="font-semibold text-foreground">Price Range</h3>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              openFilters.price ? "rotate-180" : ""
            }`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-3 space-y-4">
          <Slider
            value={priceRange}
            min={0}
            max={35000}
            step={1000}
            onValueChange={setPriceRange}
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Rs. {priceRange[0].toLocaleString()}</span>
            <span>Rs. {priceRange[1].toLocaleString()}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Reset Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCategory("all")
          setSelectedLevels([])
          setPriceRange([0, 35000])
        }}
      >
        Reset Filters
      </Button>
    </div>
  )

  const CourseCard = ({ course }: { course: (typeof allCourses)[0] }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group"
    >
      <Link href={`/courses/${course.slug}`}>
        <Card className="border-border hover:shadow-xl transition-all duration-300 hover:border-indigo-500/50 overflow-hidden h-full">
          {/* Thumbnail */}
          <div className="relative h-44 bg-gradient-to-br from-indigo-600 to-purple-700">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-white ml-1" />
              </div>
            </div>
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {course.bestseller && (
                <Badge className="bg-amber-500 text-white border-0">
                  Bestseller
                </Badge>
              )}
              {course.featured && (
                <Badge className="bg-indigo-500 text-white border-0">
                  Featured
                </Badge>
              )}
            </div>
            {/* Discount */}
            {course.originalPrice > course.price && (
              <Badge className="absolute top-3 right-3 bg-emerald-500 text-white border-0">
                {Math.round(
                  ((course.originalPrice - course.price) / course.originalPrice) *
                    100
                )}
                % OFF
              </Badge>
            )}
          </div>

          {/* Content */}
          <CardContent className="p-4">
            <Badge variant="outline" className="mb-2 text-xs">
              {course.category}
            </Badge>
            <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-indigo-500 transition-colors min-h-[48px]">
              {course.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {course.instructor}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {course.rating}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {course.studentsCount.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {course.duration}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <div>
                <span className="text-lg font-bold text-foreground">
                  Rs. {course.price.toLocaleString()}
                </span>
                {course.originalPrice > course.price && (
                  <span className="text-sm text-muted-foreground line-through ml-2">
                    Rs. {course.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <Badge variant="secondary" className="text-xs">
                {course.level}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )

  const CourseListItem = ({ course }: { course: (typeof allCourses)[0] }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Link href={`/courses/${course.slug}`}>
        <Card className="border-border hover:shadow-lg transition-all hover:border-indigo-500/50">
          <CardContent className="p-4">
            <div className="flex gap-4">
              {/* Thumbnail */}
              <div className="w-48 h-28 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0 relative">
                <Play className="w-8 h-8 text-white ml-0.5" />
                {course.bestseller && (
                  <Badge className="absolute top-2 left-2 bg-amber-500 text-white border-0 text-xs">
                    Bestseller
                  </Badge>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge variant="outline" className="mb-1 text-xs">
                      {course.category}
                    </Badge>
                    <h3 className="font-semibold text-foreground group-hover:text-indigo-500">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {course.description}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {course.instructor}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xl font-bold text-foreground">
                      Rs. {course.price.toLocaleString()}
                    </div>
                    {course.originalPrice > course.price && (
                      <div className="text-sm text-muted-foreground line-through">
                        Rs. {course.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {course.rating} ({course.reviewsCount} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.studentsCount.toLocaleString()} students
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {course.lessonsCount} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <Badge variant="secondary">{course.level}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our Courses
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Discover comprehensive English courses designed for CSS, PMS, IELTS,
              and professional development
            </p>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for courses, topics, or instructors..."
                className="pl-12 h-14 text-lg bg-white border-0 shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <h2 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </h2>
                <FilterSidebar />
              </div>
            </aside>

            {/* Course Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <p className="text-muted-foreground">
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                      {sortedCourses.length}
                    </span>{" "}
                    courses
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {/* Mobile Filter Button */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden">
                        <SlidersHorizontal className="w-4 h-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterSidebar />
                      </div>
                    </SheetContent>
                  </Sheet>

                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-44">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Toggle */}
                  <div className="hidden sm:flex items-center border border-border rounded-md">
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

              {/* Course Grid/List */}
              {sortedCourses.length > 0 ? (
                viewMode === "grid" ? (
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {sortedCourses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sortedCourses.map((course) => (
                      <CourseListItem key={course.id} course={course} />
                    ))}
                  </div>
                )
              ) : (
                <Card className="border-border">
                  <CardContent className="p-12 text-center">
                    <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      No Courses Found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Try adjusting your filters or search query
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchQuery("")
                        setSelectedCategory("all")
                        setSelectedLevels([])
                        setPriceRange([0, 35000])
                      }}
                    >
                      Clear All Filters
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
