"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Enrollment, EnrollmentStatus } from './types'

// Sample course data for demo
export interface CourseData {
  id: string
  title: string
  slug: string
  instructor: string
  price: number
  originalPrice: number
  category: string
  level: string
  duration: string
  lessonsCount: number
  thumbnail?: string
}

export const coursesData: CourseData[] = [
  {
    id: "1",
    title: "CSS English Essay Writing Masterclass",
    slug: "css-english-essay-writing-masterclass",
    instructor: "Prof. Ahmad Khan",
    price: 15000,
    originalPrice: 25000,
    category: "CSS Preparation",
    level: "Intermediate",
    duration: "24 hours",
    lessonsCount: 48,
  },
  {
    id: "2",
    title: "PMS English Precis & Comprehension",
    slug: "pms-english-precis-comprehension",
    instructor: "Dr. Sarah Ahmed",
    price: 12000,
    originalPrice: 18000,
    category: "PMS Preparation",
    level: "Intermediate",
    duration: "18 hours",
    lessonsCount: 36,
  },
  {
    id: "3",
    title: "English Grammar Fundamentals",
    slug: "english-grammar-fundamentals",
    instructor: "Ms. Fatima Ali",
    price: 8000,
    originalPrice: 12000,
    category: "Grammar",
    level: "Beginner",
    duration: "30 hours",
    lessonsCount: 60,
  },
  {
    id: "4",
    title: "IELTS Complete Preparation",
    slug: "ielts-complete-preparation",
    instructor: "Mr. Hassan Raza",
    price: 20000,
    originalPrice: 30000,
    category: "IELTS",
    level: "All Levels",
    duration: "40 hours",
    lessonsCount: 80,
  },
]

interface EnrollmentWithCourse extends Enrollment {
  course?: CourseData
}

export type { EnrollmentWithCourse }

interface EnrollmentState {
  enrollments: EnrollmentWithCourse[]
  
  // Actions
  createEnrollment: (data: {
    userId: string
    courseId: string
    paymentMethod: 'jazzcash' | 'easypaisa' | 'bank'
    paymentReceiptUrl?: string
    amountPaid: number
  }) => Enrollment
  
  approveEnrollment: (enrollmentId: string, approvedBy: string) => void
  rejectEnrollment: (enrollmentId: string) => void
  
  // Queries
  getEnrollmentsByUser: (userId: string) => EnrollmentWithCourse[]
  getEnrollmentByCourseAndUser: (courseId: string, userId: string) => EnrollmentWithCourse | undefined
  getPendingEnrollments: () => EnrollmentWithCourse[]
  getActiveEnrollments: () => EnrollmentWithCourse[]
  isUserEnrolled: (courseId: string, userId: string) => boolean
  getEnrollmentStatus: (courseId: string, userId: string) => EnrollmentStatus | null
  
  // Progress tracking
  updateProgress: (enrollmentId: string, progress: number) => void
  completeEnrollment: (enrollmentId: string) => void
}

export const useEnrollmentStore = create<EnrollmentState>()(
  persist(
    (set, get) => ({
      enrollments: [],

      createEnrollment: (data) => {
        const course = coursesData.find(c => c.id === data.courseId)
        const newEnrollment: EnrollmentWithCourse = {
          id: `enroll-${Date.now()}`,
          userId: data.userId,
          courseId: data.courseId,
          status: 'pending',
          progress: 0,
          paymentMethod: data.paymentMethod,
          paymentReceiptUrl: data.paymentReceiptUrl,
          amountPaid: data.amountPaid,
          createdAt: new Date(),
          updatedAt: new Date(),
          course,
        }
        
        set(state => ({
          enrollments: [...state.enrollments, newEnrollment]
        }))
        
        return newEnrollment
      },

      approveEnrollment: (enrollmentId, approvedBy) => {
        set(state => ({
          enrollments: state.enrollments.map(e => 
            e.id === enrollmentId 
              ? { 
                  ...e, 
                  status: 'active' as EnrollmentStatus, 
                  approvedAt: new Date(), 
                  approvedBy,
                  updatedAt: new Date()
                }
              : e
          )
        }))
      },

      rejectEnrollment: (enrollmentId) => {
        set(state => ({
          enrollments: state.enrollments.map(e => 
            e.id === enrollmentId 
              ? { 
                  ...e, 
                  status: 'rejected' as EnrollmentStatus,
                  updatedAt: new Date()
                }
              : e
          )
        }))
      },

      getEnrollmentsByUser: (userId) => {
        return get().enrollments.filter(e => e.userId === userId)
      },

      getEnrollmentByCourseAndUser: (courseId, userId) => {
        return get().enrollments.find(e => e.courseId === courseId && e.userId === userId)
      },

      getPendingEnrollments: () => {
        return get().enrollments.filter(e => e.status === 'pending')
      },

      getActiveEnrollments: () => {
        return get().enrollments.filter(e => e.status === 'active')
      },

      isUserEnrolled: (courseId, userId) => {
        const enrollment = get().enrollments.find(
          e => e.courseId === courseId && e.userId === userId && e.status === 'active'
        )
        return !!enrollment
      },

      getEnrollmentStatus: (courseId, userId) => {
        const enrollment = get().enrollments.find(
          e => e.courseId === courseId && e.userId === userId
        )
        return enrollment?.status ?? null
      },

      updateProgress: (enrollmentId, progress) => {
        set(state => ({
          enrollments: state.enrollments.map(e =>
            e.id === enrollmentId
              ? { ...e, progress, updatedAt: new Date() }
              : e
          )
        }))
      },

      completeEnrollment: (enrollmentId) => {
        set(state => ({
          enrollments: state.enrollments.map(e =>
            e.id === enrollmentId
              ? { 
                  ...e, 
                  status: 'completed' as EnrollmentStatus,
                  progress: 100,
                  completedAt: new Date(),
                  updatedAt: new Date()
                }
              : e
          )
        }))
      },
    }),
    {
      name: 'enrollment-storage',
    }
  )
)
