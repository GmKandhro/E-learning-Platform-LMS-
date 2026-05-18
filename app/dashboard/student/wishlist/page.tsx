"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Heart,
  BookOpen,
  Star,
  Users,
  Clock,
  Trash2,
  ShoppingCart,
  Search,
  Filter,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"

// Mock wishlist data
const initialWishlistItems = [
  {
    id: "1",
    title: "IELTS Complete Preparation Course",
    instructor: "Mr. Hassan Raza",
    price: 20000,
    originalPrice: 30000,
    rating: 4.9,
    students: 2100,
    duration: "40 hours",
    lessonsCount: 80,
    category: "IELTS",
    level: "All Levels",
    addedAt: "2024-01-15",
  },
  {
    id: "2",
    title: "Advanced Essay Techniques for CSS",
    instructor: "Prof. Ahmad Khan",
    price: 12000,
    originalPrice: 18000,
    rating: 4.8,
    students: 850,
    duration: "18 hours",
    lessonsCount: 36,
    category: "CSS Preparation",
    level: "Advanced",
    addedAt: "2024-01-18",
  },
  {
    id: "3",
    title: "Spoken English Mastery",
    instructor: "Dr. Amina Shah",
    price: 15000,
    originalPrice: 22000,
    rating: 4.7,
    students: 1650,
    duration: "25 hours",
    lessonsCount: 50,
    category: "Spoken English",
    level: "Intermediate",
    addedAt: "2024-01-20",
  },
  {
    id: "4",
    title: "Business English Communication",
    instructor: "Ms. Sana Malik",
    price: 18000,
    originalPrice: 28000,
    rating: 4.6,
    students: 980,
    duration: "30 hours",
    lessonsCount: 45,
    category: "Business English",
    level: "Intermediate",
    addedAt: "2024-01-22",
  },
]

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState(initialWishlistItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [itemToRemove, setItemToRemove] = useState<string | null>(null)

  const filteredItems = wishlistItems
    .filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "recent":
        default:
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      }
    })

  const handleRemoveItem = (id: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id))
    setItemToRemove(null)
    toast.success("Course removed from wishlist")
  }

  const handleEnroll = (course: typeof initialWishlistItems[0]) => {
    toast.success(`Redirecting to enroll in ${course.title}`)
    // In a real app, this would redirect to enrollment/checkout
  }

  const totalSavings = wishlistItems.reduce(
    (acc, item) => acc + (item.originalPrice - item.price),
    0
  )

  const totalPrice = wishlistItems.reduce((acc, item) => acc + item.price, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground mt-1">
            {wishlistItems.length} course{wishlistItems.length !== 1 ? "s" : ""} saved for later
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
          asChild
        >
          <Link href="/courses">
            <BookOpen className="w-4 h-4 mr-2" />
            Browse Courses
          </Link>
        </Button>
      </div>

      {/* Summary Card */}
      {wishlistItems.length > 0 && (
        <Card className="border-border bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-indigo-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Wishlist Value</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-foreground">
                      Rs. {totalPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-emerald-500">
                      Save Rs. {totalSavings.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full md:w-auto"
                disabled={wishlistItems.length === 0}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Enroll in All
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search wishlist..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recently Added</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Wishlist Items */}
      {filteredItems.length === 0 ? (
        <Card className="border-border">
          <CardContent className="py-16 text-center">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {wishlistItems.length === 0 ? "Your wishlist is empty" : "No courses found"}
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              {wishlistItems.length === 0
                ? "Save courses you're interested in by clicking the heart icon on any course."
                : "Try adjusting your search query."}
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
      ) : (
        <div className="grid gap-4">
          {filteredItems.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-border hover:border-indigo-500/30 transition-colors">
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Course Thumbnail */}
                    <Link
                      href={`/courses/${course.id}`}
                      className="w-full md:w-48 aspect-video md:aspect-[4/3] rounded-lg bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity"
                    >
                      <BookOpen className="w-10 h-10 text-white/50" />
                    </Link>

                    {/* Course Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <Badge variant="outline" className="text-xs">
                              {course.category}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {course.level}
                            </Badge>
                          </div>
                          <Link
                            href={`/courses/${course.id}`}
                            className="hover:text-indigo-500 transition-colors"
                          >
                            <h3 className="font-semibold text-lg text-foreground line-clamp-2">
                              {course.title}
                            </h3>
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            {course.instructor}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-red-500 flex-shrink-0"
                          onClick={() => setItemToRemove(course.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Stats */}
                      <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          {course.rating}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {course.students.toLocaleString()} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {course.lessonsCount} lessons
                        </span>
                      </div>

                      {/* Price and CTA */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 pt-4 border-t border-border gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-foreground">
                            Rs. {course.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-muted-foreground line-through">
                            Rs. {course.originalPrice.toLocaleString()}
                          </span>
                          <Badge variant="secondary" className="text-xs text-emerald-500 bg-emerald-500/10">
                            {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <Button
                            variant="outline"
                            className="flex-1 sm:flex-none"
                            asChild
                          >
                            <Link href={`/courses/${course.id}`}>
                              View Details
                            </Link>
                          </Button>
                          <Button
                            className="flex-1 sm:flex-none bg-gradient-to-r from-indigo-500 to-purple-600"
                            onClick={() => handleEnroll(course)}
                          >
                            Enroll Now
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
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

      {/* Remove Confirmation Dialog */}
      <AlertDialog open={!!itemToRemove} onOpenChange={() => setItemToRemove(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove from Wishlist?</AlertDialogTitle>
            <AlertDialogDescription>
              This course will be removed from your wishlist. You can add it back anytime.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => itemToRemove && handleRemoveItem(itemToRemove)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
