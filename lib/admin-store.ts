"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ============ TYPES ============

export interface AdminUser {
  id: string
  name: string
  email: string
  phone: string
  role: 'admin' | 'teacher' | 'student'
  status: 'active' | 'pending' | 'suspended'
  enrolledCourses?: number
  coursesTeaching?: number
  avatar?: string
  joinedAt: Date
  lastLogin?: Date
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  youtubeUrl: string
  order: number
  duration: string
  pdfUrl?: string
  pdfName?: string
  resources?: { name: string; url: string; type: string }[]
  isPreview: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  thumbnail?: string
  category: string
  instructor: {
    id: string
    name: string
    avatar?: string
  }
  price: number
  originalPrice: number
  status: 'draft' | 'published' | 'archived'
  featured: boolean
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
  duration: string
  lessonsCount: number
  studentsCount: number
  rating: number
  reviewsCount: number
  createdAt: Date
  updatedAt: Date
}

export interface Issue {
  id: string
  userId: string
  userName: string
  userEmail: string
  courseId?: string
  courseName?: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  category: 'technical' | 'content' | 'payment' | 'access' | 'other'
  replies: IssueReply[]
  createdAt: Date
  updatedAt: Date
  resolvedAt?: Date
}

export interface IssueReply {
  id: string
  issueId: string
  userId: string
  userName: string
  isAdmin: boolean
  message: string
  createdAt: Date
}

export interface SiteSettings {
  siteName: string
  siteDescription: string
  logo?: string
  favicon?: string
  contactEmail: string
  contactPhone: string
  address: string
  socialLinks: {
    facebook?: string
    twitter?: string
    instagram?: string
    youtube?: string
    linkedin?: string
  }
  paymentSettings: {
    jazzcashNumber: string
    easypaisaNumber: string
    bankName: string
    bankAccountName: string
    bankAccountNumber: string
    bankIban: string
  }
  theme: 'light' | 'dark' | 'system'
}

// ============ INITIAL DATA ============

const initialUsers: AdminUser[] = [
  {
    id: "user-1",
    name: "Muhammad Ali Hassan",
    email: "ali.hassan@example.com",
    phone: "+92 300 1234567",
    role: "student",
    status: "active",
    enrolledCourses: 3,
    joinedAt: new Date("2024-01-15"),
    lastLogin: new Date("2024-03-10"),
  },
  {
    id: "user-2",
    name: "Prof. Ahmad Khan",
    email: "ahmad.khan@cspsrising.com",
    phone: "+92 321 9876543",
    role: "teacher",
    status: "active",
    coursesTeaching: 5,
    joinedAt: new Date("2023-06-10"),
    lastLogin: new Date("2024-03-12"),
  },
  {
    id: "user-3",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    phone: "+92 333 4567890",
    role: "student",
    status: "pending",
    enrolledCourses: 1,
    joinedAt: new Date("2024-03-01"),
  },
  {
    id: "user-4",
    name: "Dr. Sarah Ahmed",
    email: "sarah.ahmed@cspsrising.com",
    phone: "+92 345 6789012",
    role: "teacher",
    status: "active",
    coursesTeaching: 3,
    joinedAt: new Date("2023-08-20"),
    lastLogin: new Date("2024-03-11"),
  },
  {
    id: "user-5",
    name: "Hassan Raza",
    email: "hassan.raza@example.com",
    phone: "+92 311 2345678",
    role: "student",
    status: "active",
    enrolledCourses: 2,
    joinedAt: new Date("2024-02-10"),
    lastLogin: new Date("2024-03-09"),
  },
  {
    id: "user-6",
    name: "Ayesha Khan",
    email: "ayesha.khan@example.com",
    phone: "+92 322 3456789",
    role: "student",
    status: "suspended",
    enrolledCourses: 1,
    joinedAt: new Date("2023-12-05"),
  },
]

const initialCourses: Course[] = [
  {
    id: "course-1",
    title: "CSS English Essay Writing Masterclass",
    slug: "css-english-essay-writing-masterclass",
    description: "Master the art of essay writing for CSS examinations with comprehensive lessons covering structure, argumentation, and style.",
    category: "CSS Preparation",
    instructor: { id: "user-2", name: "Prof. Ahmad Khan" },
    price: 15000,
    originalPrice: 25000,
    status: "published",
    featured: true,
    level: "Intermediate",
    duration: "24 hours",
    lessonsCount: 48,
    studentsCount: 1250,
    rating: 4.9,
    reviewsCount: 342,
    createdAt: new Date("2023-10-15"),
    updatedAt: new Date("2024-02-20"),
  },
  {
    id: "course-2",
    title: "PMS English Precis & Comprehension",
    slug: "pms-english-precis-comprehension",
    description: "Develop your precis writing and comprehension skills for PMS examinations with practical exercises and expert guidance.",
    category: "PMS Preparation",
    instructor: { id: "user-4", name: "Dr. Sarah Ahmed" },
    price: 12000,
    originalPrice: 18000,
    status: "published",
    featured: true,
    level: "Intermediate",
    duration: "18 hours",
    lessonsCount: 36,
    studentsCount: 890,
    rating: 4.8,
    reviewsCount: 215,
    createdAt: new Date("2023-11-20"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "course-3",
    title: "English Grammar Fundamentals",
    slug: "english-grammar-fundamentals",
    description: "Build a strong foundation in English grammar with this comprehensive course covering all essential topics from basics to advanced.",
    category: "Grammar",
    instructor: { id: "user-4", name: "Dr. Sarah Ahmed" },
    price: 8000,
    originalPrice: 12000,
    status: "published",
    featured: false,
    level: "Beginner",
    duration: "30 hours",
    lessonsCount: 60,
    studentsCount: 2100,
    rating: 4.9,
    reviewsCount: 567,
    createdAt: new Date("2023-08-05"),
    updatedAt: new Date("2023-12-10"),
  },
  {
    id: "course-4",
    title: "IELTS Complete Preparation",
    slug: "ielts-complete-preparation",
    description: "Prepare for IELTS examination with our comprehensive course covering all four modules: Listening, Reading, Writing, and Speaking.",
    category: "IELTS/TOEFL",
    instructor: { id: "user-2", name: "Prof. Ahmad Khan" },
    price: 20000,
    originalPrice: 30000,
    status: "published",
    featured: true,
    level: "All Levels",
    duration: "40 hours",
    lessonsCount: 80,
    studentsCount: 3200,
    rating: 4.9,
    reviewsCount: 890,
    createdAt: new Date("2023-06-12"),
    updatedAt: new Date("2024-02-28"),
  },
  {
    id: "course-5",
    title: "Advanced Essay Techniques",
    slug: "advanced-essay-techniques",
    description: "Take your essay writing to the next level with advanced techniques for CSS/PMS examinations.",
    category: "CSS Preparation",
    instructor: { id: "user-2", name: "Prof. Ahmad Khan" },
    price: 18000,
    originalPrice: 25000,
    status: "draft",
    featured: false,
    level: "Advanced",
    duration: "16 hours",
    lessonsCount: 32,
    studentsCount: 0,
    rating: 0,
    reviewsCount: 0,
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-03-01"),
  },
]

const initialLessons: Lesson[] = [
  // Course 1 lessons
  {
    id: "lesson-1-1",
    courseId: "course-1",
    title: "Introduction to Essay Writing",
    description: "Learn the fundamentals of essay writing and understand the CSS examination requirements.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    order: 1,
    duration: "25 min",
    isPreview: true,
    createdAt: new Date("2023-10-15"),
    updatedAt: new Date("2023-10-15"),
  },
  {
    id: "lesson-1-2",
    courseId: "course-1",
    title: "Essay Structure and Organization",
    description: "Master the art of structuring your essays for maximum impact.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    order: 2,
    duration: "32 min",
    pdfUrl: "/resources/essay-structure.pdf",
    pdfName: "Essay Structure Guide.pdf",
    isPreview: false,
    createdAt: new Date("2023-10-16"),
    updatedAt: new Date("2023-10-16"),
  },
  {
    id: "lesson-1-3",
    courseId: "course-1",
    title: "Developing Arguments",
    description: "Learn how to develop compelling arguments for your essays.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    order: 3,
    duration: "40 min",
    isPreview: false,
    createdAt: new Date("2023-10-17"),
    updatedAt: new Date("2023-10-17"),
  },
  // Course 2 lessons
  {
    id: "lesson-2-1",
    courseId: "course-2",
    title: "Understanding Precis Writing",
    description: "Learn what precis writing is and why it's important for PMS.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    order: 1,
    duration: "28 min",
    isPreview: true,
    createdAt: new Date("2023-11-20"),
    updatedAt: new Date("2023-11-20"),
  },
  {
    id: "lesson-2-2",
    courseId: "course-2",
    title: "Comprehension Techniques",
    description: "Master techniques for understanding and analyzing complex texts.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    order: 2,
    duration: "35 min",
    isPreview: false,
    createdAt: new Date("2023-11-21"),
    updatedAt: new Date("2023-11-21"),
  },
]

const initialIssues: Issue[] = [
  {
    id: "issue-1",
    userId: "user-1",
    userName: "Muhammad Ali Hassan",
    userEmail: "ali.hassan@example.com",
    courseId: "course-1",
    courseName: "CSS English Essay Writing Masterclass",
    title: "Video not loading in Lesson 5",
    description: "I am unable to load the video in lesson 5. It shows a buffering icon but never plays. I have tried multiple browsers.",
    priority: "high",
    status: "open",
    category: "technical",
    replies: [],
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10"),
  },
  {
    id: "issue-2",
    userId: "user-5",
    userName: "Hassan Raza",
    userEmail: "hassan.raza@example.com",
    courseId: "course-3",
    courseName: "English Grammar Fundamentals",
    title: "PDF download failed",
    description: "Unable to download the PDF resource for lesson 3. Getting a 404 error.",
    priority: "medium",
    status: "in-progress",
    category: "technical",
    replies: [
      {
        id: "reply-1",
        issueId: "issue-2",
        userId: "admin-1",
        userName: "Admin Support",
        isAdmin: true,
        message: "We are looking into this issue. Can you please try clearing your browser cache?",
        createdAt: new Date("2024-03-09"),
      }
    ],
    createdAt: new Date("2024-03-08"),
    updatedAt: new Date("2024-03-09"),
  },
  {
    id: "issue-3",
    userId: "user-3",
    userName: "Fatima Noor",
    userEmail: "fatima.noor@example.com",
    title: "Payment not reflecting",
    description: "I made a payment 2 days ago but my enrollment is still pending. Transaction ID: JC12345678",
    priority: "high",
    status: "open",
    category: "payment",
    replies: [],
    createdAt: new Date("2024-03-11"),
    updatedAt: new Date("2024-03-11"),
  },
  {
    id: "issue-4",
    userId: "user-1",
    userName: "Muhammad Ali Hassan",
    userEmail: "ali.hassan@example.com",
    courseId: "course-4",
    courseName: "IELTS Complete Preparation",
    title: "Quiz score not saved",
    description: "I completed the quiz in module 3 but my score was not saved. I had to retake it.",
    priority: "medium",
    status: "resolved",
    category: "technical",
    replies: [
      {
        id: "reply-2",
        issueId: "issue-4",
        userId: "admin-1",
        userName: "Admin Support",
        isAdmin: true,
        message: "This was a temporary server issue. Your score has been restored. Apologies for the inconvenience.",
        createdAt: new Date("2024-03-06"),
      }
    ],
    createdAt: new Date("2024-03-05"),
    updatedAt: new Date("2024-03-06"),
    resolvedAt: new Date("2024-03-06"),
  },
]

const initialSettings: SiteSettings = {
  siteName: "CSPs Rising English Academy",
  siteDescription: "Pakistan's Premier Online English Learning Platform for CSS, PMS, and IELTS Preparation",
  contactEmail: "info@cspsrising.com",
  contactPhone: "+92 300 1234567",
  address: "123 Education Street, Islamabad, Pakistan",
  socialLinks: {
    facebook: "https://facebook.com/cspsrising",
    twitter: "https://twitter.com/cspsrising",
    instagram: "https://instagram.com/cspsrising",
    youtube: "https://youtube.com/@cspsrising",
    linkedin: "https://linkedin.com/company/cspsrising",
  },
  paymentSettings: {
    jazzcashNumber: "0300-1234567",
    easypaisaNumber: "0300-1234567",
    bankName: "Meezan Bank",
    bankAccountName: "CSPs Rising Academy",
    bankAccountNumber: "1234567890123",
    bankIban: "PK36MEZN0001234567890123",
  },
  theme: "system",
}

// ============ STORE ============

interface AdminState {
  // Data
  users: AdminUser[]
  courses: Course[]
  lessons: Lesson[]
  issues: Issue[]
  settings: SiteSettings
  
  // User Actions
  addUser: (user: Omit<AdminUser, 'id' | 'joinedAt'>) => void
  updateUser: (id: string, data: Partial<AdminUser>) => void
  deleteUser: (id: string) => void
  activateUser: (id: string) => void
  suspendUser: (id: string) => void
  changeUserRole: (id: string, role: AdminUser['role']) => void
  
  // Course Actions
  addCourse: (course: Omit<Course, 'id' | 'createdAt' | 'updatedAt' | 'studentsCount' | 'rating' | 'reviewsCount'>) => Course
  updateCourse: (id: string, data: Partial<Course>) => void
  deleteCourse: (id: string) => void
  publishCourse: (id: string) => void
  unpublishCourse: (id: string) => void
  archiveCourse: (id: string) => void
  
  // Lesson Actions
  addLesson: (lesson: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>) => Lesson
  updateLesson: (id: string, data: Partial<Lesson>) => void
  deleteLesson: (id: string) => void
  reorderLessons: (courseId: string, lessonIds: string[]) => void
  getLessonsByCourse: (courseId: string) => Lesson[]
  
  // Issue Actions
  addIssue: (issue: Omit<Issue, 'id' | 'createdAt' | 'updatedAt' | 'replies'>) => void
  updateIssueStatus: (id: string, status: Issue['status']) => void
  addIssueReply: (issueId: string, reply: Omit<IssueReply, 'id' | 'createdAt'>) => void
  resolveIssue: (id: string) => void
  
  // Settings Actions
  updateSettings: (settings: Partial<SiteSettings>) => void
  
  // Analytics
  getAnalytics: () => {
    totalUsers: number
    totalStudents: number
    totalTeachers: number
    pendingUsers: number
    totalCourses: number
    publishedCourses: number
    draftCourses: number
    totalStudentsEnrolled: number
    totalRevenue: number
    openIssues: number
    resolvedIssues: number
  }
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      users: initialUsers,
      courses: initialCourses,
      lessons: initialLessons,
      issues: initialIssues,
      settings: initialSettings,

      // User Actions
      addUser: (userData) => {
        const newUser: AdminUser = {
          ...userData,
          id: `user-${Date.now()}`,
          joinedAt: new Date(),
        }
        set(state => ({ users: [...state.users, newUser] }))
      },

      updateUser: (id, data) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, ...data } : u)
        }))
      },

      deleteUser: (id) => {
        set(state => ({
          users: state.users.filter(u => u.id !== id)
        }))
      },

      activateUser: (id) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, status: 'active' } : u)
        }))
      },

      suspendUser: (id) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, status: 'suspended' } : u)
        }))
      },

      changeUserRole: (id, role) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, role } : u)
        }))
      },

      // Course Actions
      addCourse: (courseData) => {
        const slug = courseData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
        const newCourse: Course = {
          ...courseData,
          id: `course-${Date.now()}`,
          slug,
          studentsCount: 0,
          rating: 0,
          reviewsCount: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set(state => ({ courses: [...state.courses, newCourse] }))
        return newCourse
      },

      updateCourse: (id, data) => {
        set(state => ({
          courses: state.courses.map(c => c.id === id ? { ...c, ...data, updatedAt: new Date() } : c)
        }))
      },

      deleteCourse: (id) => {
        set(state => ({
          courses: state.courses.filter(c => c.id !== id),
          lessons: state.lessons.filter(l => l.courseId !== id)
        }))
      },

      publishCourse: (id) => {
        set(state => ({
          courses: state.courses.map(c => c.id === id ? { ...c, status: 'published', updatedAt: new Date() } : c)
        }))
      },

      unpublishCourse: (id) => {
        set(state => ({
          courses: state.courses.map(c => c.id === id ? { ...c, status: 'draft', updatedAt: new Date() } : c)
        }))
      },

      archiveCourse: (id) => {
        set(state => ({
          courses: state.courses.map(c => c.id === id ? { ...c, status: 'archived', updatedAt: new Date() } : c)
        }))
      },

      // Lesson Actions
      addLesson: (lessonData) => {
        const newLesson: Lesson = {
          ...lessonData,
          id: `lesson-${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set(state => {
          const courseLessons = state.lessons.filter(l => l.courseId === lessonData.courseId)
          const newCourses = state.courses.map(c => 
            c.id === lessonData.courseId 
              ? { ...c, lessonsCount: courseLessons.length + 1, updatedAt: new Date() } 
              : c
          )
          return { 
            lessons: [...state.lessons, newLesson],
            courses: newCourses
          }
        })
        return newLesson
      },

      updateLesson: (id, data) => {
        set(state => ({
          lessons: state.lessons.map(l => l.id === id ? { ...l, ...data, updatedAt: new Date() } : l)
        }))
      },

      deleteLesson: (id) => {
        const lesson = get().lessons.find(l => l.id === id)
        set(state => {
          const newLessons = state.lessons.filter(l => l.id !== id)
          const courseLessons = newLessons.filter(l => l.courseId === lesson?.courseId)
          const newCourses = state.courses.map(c => 
            c.id === lesson?.courseId 
              ? { ...c, lessonsCount: courseLessons.length, updatedAt: new Date() } 
              : c
          )
          return { lessons: newLessons, courses: newCourses }
        })
      },

      reorderLessons: (courseId, lessonIds) => {
        set(state => ({
          lessons: state.lessons.map(l => {
            if (l.courseId === courseId) {
              const newOrder = lessonIds.indexOf(l.id) + 1
              return { ...l, order: newOrder, updatedAt: new Date() }
            }
            return l
          })
        }))
      },

      getLessonsByCourse: (courseId) => {
        return get().lessons.filter(l => l.courseId === courseId).sort((a, b) => a.order - b.order)
      },

      // Issue Actions
      addIssue: (issueData) => {
        const newIssue: Issue = {
          ...issueData,
          id: `issue-${Date.now()}`,
          replies: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set(state => ({ issues: [...state.issues, newIssue] }))
      },

      updateIssueStatus: (id, status) => {
        set(state => ({
          issues: state.issues.map(i => 
            i.id === id 
              ? { 
                  ...i, 
                  status, 
                  updatedAt: new Date(),
                  ...(status === 'resolved' ? { resolvedAt: new Date() } : {})
                } 
              : i
          )
        }))
      },

      addIssueReply: (issueId, reply) => {
        const newReply: IssueReply = {
          ...reply,
          id: `reply-${Date.now()}`,
          createdAt: new Date(),
        }
        set(state => ({
          issues: state.issues.map(i => 
            i.id === issueId 
              ? { ...i, replies: [...i.replies, newReply], updatedAt: new Date() } 
              : i
          )
        }))
      },

      resolveIssue: (id) => {
        set(state => ({
          issues: state.issues.map(i => 
            i.id === id 
              ? { ...i, status: 'resolved', resolvedAt: new Date(), updatedAt: new Date() } 
              : i
          )
        }))
      },

      // Settings Actions
      updateSettings: (newSettings) => {
        set(state => ({
          settings: { ...state.settings, ...newSettings }
        }))
      },

      // Analytics
      getAnalytics: () => {
        const state = get()
        const students = state.users.filter(u => u.role === 'student')
        const teachers = state.users.filter(u => u.role === 'teacher')
        const publishedCourses = state.courses.filter(c => c.status === 'published')
        
        return {
          totalUsers: state.users.length,
          totalStudents: students.length,
          totalTeachers: teachers.length,
          pendingUsers: state.users.filter(u => u.status === 'pending').length,
          totalCourses: state.courses.length,
          publishedCourses: publishedCourses.length,
          draftCourses: state.courses.filter(c => c.status === 'draft').length,
          totalStudentsEnrolled: publishedCourses.reduce((acc, c) => acc + c.studentsCount, 0),
          totalRevenue: publishedCourses.reduce((acc, c) => acc + (c.price * c.studentsCount), 0),
          openIssues: state.issues.filter(i => i.status === 'open' || i.status === 'in-progress').length,
          resolvedIssues: state.issues.filter(i => i.status === 'resolved' || i.status === 'closed').length,
        }
      },
    }),
    {
      name: 'admin-storage',
    }
  )
)
