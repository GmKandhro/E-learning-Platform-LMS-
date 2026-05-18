// User Roles
export type UserRole = 'admin' | 'teacher' | 'student'

// User Status
export type UserStatus = 'active' | 'pending' | 'suspended'

// User Type
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  status: UserStatus
  avatar?: string
  phone?: string
  createdAt: Date
  updatedAt: Date
}

// Course Types
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced' | 'all-levels'
export type CourseStatus = 'draft' | 'published' | 'archived'

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  shortDescription?: string
  thumbnail?: string
  price: number
  originalPrice?: number
  level: CourseLevel
  status: CourseStatus
  categoryId: string
  teacherId: string
  duration: string
  lessonsCount: number
  studentsCount: number
  rating: number
  reviewsCount: number
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  coursesCount: number
}

export interface Module {
  id: string
  courseId: string
  title: string
  description?: string
  order: number
  lessonsCount: number
}

export interface Lesson {
  id: string
  moduleId: string
  courseId: string
  title: string
  description?: string
  videoUrl?: string
  duration?: string
  pdfUrl?: string
  order: number
  isFree: boolean
}

// Enrollment Types
export type EnrollmentStatus = 'pending' | 'active' | 'completed' | 'rejected'

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  status: EnrollmentStatus
  progress: number
  paymentReceiptUrl?: string
  paymentMethod?: 'jazzcash' | 'easypaisa' | 'bank'
  amountPaid: number
  approvedAt?: Date
  approvedBy?: string
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Progress Tracking
export interface LessonProgress {
  id: string
  userId: string
  lessonId: string
  courseId: string
  completed: boolean
  completedAt?: Date
  watchTime: number
}

// Quiz Types
export interface Quiz {
  id: string
  lessonId?: string
  courseId: string
  title: string
  description?: string
  passingScore: number
  timeLimit?: number
  questionsCount: number
}

export interface QuizQuestion {
  id: string
  quizId: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  order: number
}

export interface QuizAttempt {
  id: string
  userId: string
  quizId: string
  score: number
  passed: boolean
  answers: Record<string, number>
  startedAt: Date
  completedAt: Date
}

// Certificate
export interface Certificate {
  id: string
  userId: string
  courseId: string
  certificateNumber: string
  issueDate: Date
  pdfUrl?: string
}

// Live Class
export interface LiveClass {
  id: string
  courseId: string
  teacherId: string
  title: string
  description?: string
  scheduledAt: Date
  duration: number
  meetingUrl?: string
  status: 'scheduled' | 'live' | 'completed' | 'cancelled'
}

// Issue/Report
export interface Issue {
  id: string
  userId: string
  courseId?: string
  lessonId?: string
  type: 'bug' | 'content' | 'technical' | 'other'
  title: string
  description: string
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  resolvedAt?: Date
}

// Review
export interface Review {
  id: string
  userId: string
  courseId: string
  rating: number
  comment?: string
  createdAt: Date
  updatedAt: Date
}

// Notification
export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  link?: string
  createdAt: Date
}

// Dashboard Stats
export interface AdminStats {
  totalStudents: number
  totalTeachers: number
  totalCourses: number
  totalRevenue: number
  pendingApprovals: number
  activeEnrollments: number
  monthlyEnrollments: { month: string; count: number }[]
  revenueByMonth: { month: string; amount: number }[]
}

export interface TeacherStats {
  totalStudents: number
  totalCourses: number
  totalEarnings: number
  averageRating: number
  pendingAssignments: number
  upcomingClasses: number
}

export interface StudentStats {
  enrolledCourses: number
  completedCourses: number
  certificatesEarned: number
  totalWatchTime: number
  averageProgress: number
  upcomingClasses: number
}
