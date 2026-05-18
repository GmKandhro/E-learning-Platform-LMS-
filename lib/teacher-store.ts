"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
export interface CourseLesson {
  id: string
  title: string
  description: string
  youtubeUrl: string
  duration: string
  order: number
  isFree: boolean
  resources: { id: string; name: string; url: string }[]
}

export interface TeacherCourse {
  id: string
  title: string
  description: string
  shortDescription: string
  category: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  price: number
  originalPrice?: number
  tags: string[]
  youtubePromoUrl: string
  thumbnailUrl?: string
  status: 'draft' | 'published'
  lessons: CourseLesson[]
  enrolledStudents: number
  rating: number
  reviewsCount: number
  revenue: number
  createdAt: string
  updatedAt: string
}

export interface LiveClass {
  id: string
  courseId: string
  courseName: string
  title: string
  description: string
  scheduledAt: string
  date: string
  time: string
  duration: string
  meetingLink: string
  meetingId?: string
  passcode?: string
  platform: 'Zoom' | 'Google Meet' | 'Microsoft Teams' | 'Other'
  status: 'scheduled' | 'live' | 'completed' | 'cancelled'
  registeredCount: number
  maxParticipants: number
  attendees: number
  recordingUrl?: string
}

export interface Student {
  id: string
  name: string
  email: string
  avatar?: string
  enrolledCourse: string
  enrolledAt: string
  progress: number
  completedLessons: number
  totalLessons: number
  lastActive: string
  status: 'active' | 'inactive'
}

export interface TeacherAssignment {
  id: string
  title: string
  courseId: string
  courseName: string
  dueDate: string
  totalMarks: number
  submissions: number
  totalStudents: number
  status: 'draft' | 'published'
  description?: string
  questions?: { id: string; question: string; marks: number }[]
}

export interface EarningsData {
  totalEarnings: number
  pendingEarnings: number
  withdrawnAmount: number
  monthlyEarnings: { month: string; amount: number }[]
  courseEarnings: { courseId: string; courseName: string; earnings: number; students: number }[]
}

// Mock Data
const mockCourses: TeacherCourse[] = [
  {
    id: 'course-1',
    title: 'CSS English Essay Writing Masterclass',
    description: 'Master the art of essay writing for CSS examinations with comprehensive techniques, practice sessions, and expert feedback.',
    shortDescription: 'Complete CSS essay writing course with proven techniques',
    category: 'CSS Preparation',
    level: 'intermediate',
    price: 15000,
    originalPrice: 25000,
    tags: ['CSS', 'Essay Writing', 'English'],
    youtubePromoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    status: 'published',
    lessons: [
      { id: 'l1', title: 'Introduction to CSS Essays', description: 'Understanding the CSS exam format', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '15:30', order: 1, isFree: true, resources: [] },
      { id: 'l2', title: 'Essay Structure Fundamentals', description: 'Learn the basic structure', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '22:45', order: 2, isFree: false, resources: [] },
      { id: 'l3', title: 'Thesis Development', description: 'Creating strong thesis statements', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '18:20', order: 3, isFree: false, resources: [] },
    ],
    enrolledStudents: 312,
    rating: 4.9,
    reviewsCount: 245,
    revenue: 4680000,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'course-2',
    title: 'PMS English Precis & Comprehension',
    description: 'Excel in PMS English paper with our comprehensive precis and comprehension course.',
    shortDescription: 'Master precis writing and comprehension for PMS',
    category: 'PMS Preparation',
    level: 'advanced',
    price: 18000,
    originalPrice: 28000,
    tags: ['PMS', 'Precis', 'Comprehension'],
    youtubePromoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    status: 'published',
    lessons: [
      { id: 'l4', title: 'Precis Writing Basics', description: 'Introduction to precis', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '20:00', order: 1, isFree: true, resources: [] },
      { id: 'l5', title: 'Comprehension Techniques', description: 'Understanding passages', youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '25:30', order: 2, isFree: false, resources: [] },
    ],
    enrolledStudents: 245,
    rating: 4.8,
    reviewsCount: 156,
    revenue: 4410000,
    createdAt: '2024-01-10',
    updatedAt: '2024-01-20',
  },
  {
    id: 'course-3',
    title: 'Advanced Grammar Workshop',
    description: 'A comprehensive grammar course for advanced learners preparing for competitive exams.',
    shortDescription: 'Master advanced English grammar',
    category: 'Grammar',
    level: 'advanced',
    price: 12000,
    tags: ['Grammar', 'English', 'Advanced'],
    youtubePromoUrl: '',
    status: 'draft',
    lessons: [
      { id: 'l6', title: 'Complex Sentences', description: 'Understanding complex structures', youtubeUrl: '', duration: '', order: 1, isFree: true, resources: [] },
    ],
    enrolledStudents: 0,
    rating: 0,
    reviewsCount: 0,
    revenue: 0,
    createdAt: '2024-01-20',
    updatedAt: '2024-01-25',
  },
]

const mockLiveClasses: LiveClass[] = [
  {
    id: 'lc-1',
    courseId: 'course-1',
    courseName: 'CSS English Essay Writing Masterclass',
    title: 'Essay Structure Workshop',
    description: 'Interactive session on crafting perfect essay structures for CSS examinations',
    scheduledAt: new Date(Date.now() + 3600000).toISOString(),
    date: new Date(Date.now() + 3600000).toLocaleDateString(),
    time: '3:00 PM',
    duration: '90 min',
    meetingLink: 'https://zoom.us/j/123456789',
    meetingId: '123-456-789',
    passcode: 'essay123',
    platform: 'Zoom',
    status: 'scheduled',
    registeredCount: 45,
    maxParticipants: 100,
    attendees: 0,
  },
  {
    id: 'lc-2',
    courseId: 'course-2',
    courseName: 'PMS English Precis & Comprehension',
    title: 'Precis Writing Techniques',
    description: 'Learn advanced precis writing techniques with live examples',
    scheduledAt: new Date(Date.now() + 86400000).toISOString(),
    date: new Date(Date.now() + 86400000).toLocaleDateString(),
    time: '5:00 PM',
    duration: '60 min',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    platform: 'Google Meet',
    status: 'scheduled',
    registeredCount: 32,
    maxParticipants: 50,
    attendees: 0,
  },
  {
    id: 'lc-3',
    courseId: 'course-1',
    courseName: 'CSS English Essay Writing Masterclass',
    title: 'Q&A Session - Common Mistakes',
    description: 'Discussion on common essay writing mistakes and how to avoid them',
    scheduledAt: new Date(Date.now() + 172800000).toISOString(),
    date: new Date(Date.now() + 172800000).toLocaleDateString(),
    time: '2:00 PM',
    duration: '45 min',
    meetingLink: 'https://zoom.us/j/987654321',
    meetingId: '987-654-321',
    passcode: 'qa2024',
    platform: 'Zoom',
    status: 'scheduled',
    registeredCount: 28,
    maxParticipants: 75,
    attendees: 0,
  },
  {
    id: 'lc-4',
    courseId: 'course-1',
    courseName: 'CSS English Essay Writing Masterclass',
    title: 'Introduction to CSS Essays',
    description: 'First live session covering CSS exam format and essay requirements',
    scheduledAt: new Date(Date.now() - 604800000).toISOString(),
    date: new Date(Date.now() - 604800000).toLocaleDateString(),
    time: '4:00 PM',
    duration: '90 min',
    meetingLink: 'https://zoom.us/j/111222333',
    platform: 'Zoom',
    status: 'completed',
    registeredCount: 52,
    maxParticipants: 100,
    attendees: 48,
    recordingUrl: 'https://zoom.us/rec/123',
  },
]

const mockStudents: Student[] = [
  { id: 's1', name: 'Ali Hassan', email: 'ali@example.com', enrolledCourse: 'CSS English Essay Writing', enrolledAt: '2024-01-05', progress: 45, completedLessons: 12, totalLessons: 48, lastActive: '2 hours ago', status: 'active' },
  { id: 's2', name: 'Sara Khan', email: 'sara@example.com', enrolledCourse: 'PMS English Precis', enrolledAt: '2024-01-10', progress: 78, completedLessons: 28, totalLessons: 36, lastActive: '5 hours ago', status: 'active' },
  { id: 's3', name: 'Usman Ali', email: 'usman@example.com', enrolledCourse: 'CSS English Essay Writing', enrolledAt: '2024-01-15', progress: 23, completedLessons: 11, totalLessons: 48, lastActive: '1 day ago', status: 'active' },
  { id: 's4', name: 'Fatima Noor', email: 'fatima@example.com', enrolledCourse: 'PMS English Precis', enrolledAt: '2024-01-12', progress: 92, completedLessons: 33, totalLessons: 36, lastActive: 'Just now', status: 'active' },
  { id: 's5', name: 'Ahmed Raza', email: 'ahmed@example.com', enrolledCourse: 'CSS English Essay Writing', enrolledAt: '2024-01-08', progress: 67, completedLessons: 32, totalLessons: 48, lastActive: '1 hour ago', status: 'active' },
  { id: 's6', name: 'Ayesha Malik', email: 'ayesha@example.com', enrolledCourse: 'CSS English Essay Writing', enrolledAt: '2024-01-20', progress: 15, completedLessons: 7, totalLessons: 48, lastActive: '12 hours ago', status: 'inactive' },
  { id: 's7', name: 'Bilal Ahmed', email: 'bilal@example.com', enrolledCourse: 'PMS English Precis', enrolledAt: '2024-01-18', progress: 55, completedLessons: 20, totalLessons: 36, lastActive: '2 hours ago', status: 'active' },
  { id: 's8', name: 'Zara Shah', email: 'zara@example.com', enrolledCourse: 'CSS English Essay Writing', enrolledAt: '2024-01-22', progress: 35, completedLessons: 17, totalLessons: 48, lastActive: '30 min ago', status: 'active' },
]

const mockAssignments: TeacherAssignment[] = [
  {
    id: 'a1',
    title: 'Essay Assignment #3: Current Affairs',
    courseId: 'course-1',
    courseName: 'CSS English Essay Writing Masterclass',
    dueDate: '2024-02-15',
    totalMarks: 100,
    submissions: 28,
    totalStudents: 45,
    status: 'published',
    description: 'Write a 1500-word essay on "The Role of Technology in Modern Education".',
  },
  {
    id: 'a2',
    title: 'Precis Practice #5',
    courseId: 'course-2',
    courseName: 'PMS English Precis & Comprehension',
    dueDate: '2024-02-20',
    totalMarks: 50,
    submissions: 15,
    totalStudents: 32,
    status: 'published',
    description: 'Complete the precis of the given passage in 120-150 words.',
  },
  {
    id: 'a3',
    title: 'Grammar Exercise Set 1',
    courseId: 'course-3',
    courseName: 'Advanced Grammar Workshop',
    dueDate: '2024-02-25',
    totalMarks: 30,
    submissions: 0,
    totalStudents: 0,
    status: 'draft',
    description: 'Complete exercises on complex sentence structures.',
  },
]

const mockEarnings: EarningsData = {
  totalEarnings: 12850,
  pendingEarnings: 2350,
  withdrawnAmount: 8500,
  monthlyEarnings: [
    { month: 'Aug', amount: 1200 },
    { month: 'Sep', amount: 1800 },
    { month: 'Oct', amount: 2400 },
    { month: 'Nov', amount: 2100 },
    { month: 'Dec', amount: 3200 },
    { month: 'Jan', amount: 2850 },
  ],
  courseEarnings: [
    { courseId: 'course-1', courseName: 'CSS English Essay Writing Masterclass', earnings: 4680, students: 312 },
    { courseId: 'course-2', courseName: 'PMS English Precis & Comprehension', earnings: 4410, students: 245 },
  ],
}

interface TeacherState {
  courses: TeacherCourse[]
  liveClasses: LiveClass[]
  students: Student[]
  assignments: TeacherAssignment[]
  earnings: EarningsData
  
  // Course Actions
  addCourse: (course: Omit<TeacherCourse, 'id' | 'createdAt' | 'updatedAt' | 'enrolledStudents' | 'rating' | 'reviewsCount' | 'revenue'>) => string
  updateCourse: (id: string, updates: Partial<TeacherCourse>) => void
  deleteCourse: (id: string) => void
  publishCourse: (id: string) => void
  unpublishCourse: (id: string) => void
  getCourse: (id: string) => TeacherCourse | undefined
  
  // Lesson Actions
  addLesson: (courseId: string, lesson: Omit<CourseLesson, 'id' | 'order'>) => void
  updateLesson: (courseId: string, lessonId: string, updates: Partial<CourseLesson>) => void
  deleteLesson: (courseId: string, lessonId: string) => void
  reorderLessons: (courseId: string, lessonIds: string[]) => void
  
  // Live Class Actions
  addLiveClass: (liveClass: Omit<LiveClass, 'id' | 'registeredCount' | 'attendees'>) => void
  updateLiveClass: (id: string, updates: Partial<LiveClass>) => void
  deleteLiveClass: (id: string) => void
  cancelLiveClass: (id: string) => void
  completeLiveClass: (id: string) => void
  getLiveClass: (id: string) => LiveClass | undefined
  
  // Assignment Actions
  addAssignment: (assignment: Omit<TeacherAssignment, 'id'>) => void
  updateAssignment: (id: string, updates: Partial<TeacherAssignment>) => void
  deleteAssignment: (id: string) => void
  getAssignment: (id: string) => TeacherAssignment | undefined
}

export const useTeacherStore = create<TeacherState>()(
  persist(
    (set, get) => ({
      courses: mockCourses,
      liveClasses: mockLiveClasses,
      students: mockStudents,
      assignments: mockAssignments,
      earnings: mockEarnings,
      
      // Course Actions
      addCourse: (courseData) => {
        const id = `course-${Date.now()}`
        const newCourse: TeacherCourse = {
          ...courseData,
          id,
          enrolledStudents: 0,
          rating: 0,
          reviewsCount: 0,
          revenue: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({ courses: [...state.courses, newCourse] }))
        return id
      },
      
      updateCourse: (id, updates) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
          ),
        }))
      },
      
      deleteCourse: (id) => {
        set((state) => ({
          courses: state.courses.filter((c) => c.id !== id),
        }))
      },
      
      publishCourse: (id) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === id ? { ...c, status: 'published', updatedAt: new Date().toISOString() } : c
          ),
        }))
      },
      
      unpublishCourse: (id) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === id ? { ...c, status: 'draft', updatedAt: new Date().toISOString() } : c
          ),
        }))
      },

      getCourse: (id) => {
        return get().courses.find(c => c.id === id)
      },
      
      // Lesson Actions
      addLesson: (courseId, lessonData) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  lessons: [
                    ...c.lessons,
                    {
                      ...lessonData,
                      id: `lesson-${Date.now()}`,
                      order: c.lessons.length + 1,
                    },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }))
      },
      
      updateLesson: (courseId, lessonId, updates) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  lessons: c.lessons.map((l) =>
                    l.id === lessonId ? { ...l, ...updates } : l
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }))
      },
      
      deleteLesson: (courseId, lessonId) => {
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId
              ? {
                  ...c,
                  lessons: c.lessons
                    .filter((l) => l.id !== lessonId)
                    .map((l, index) => ({ ...l, order: index + 1 })),
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }))
      },
      
      reorderLessons: (courseId, lessonIds) => {
        set((state) => ({
          courses: state.courses.map((c) => {
            if (c.id !== courseId) return c
            const reorderedLessons = lessonIds
              .map((id, index) => {
                const lesson = c.lessons.find((l) => l.id === id)
                return lesson ? { ...lesson, order: index + 1 } : null
              })
              .filter((l): l is CourseLesson => l !== null)
            return { ...c, lessons: reorderedLessons, updatedAt: new Date().toISOString() }
          }),
        }))
      },
      
      // Live Class Actions
      addLiveClass: (liveClassData) => {
        const newLiveClass: LiveClass = {
          ...liveClassData,
          id: `lc-${Date.now()}`,
          registeredCount: 0,
          attendees: 0,
        }
        set((state) => ({ liveClasses: [...state.liveClasses, newLiveClass] }))
      },
      
      updateLiveClass: (id, updates) => {
        set((state) => ({
          liveClasses: state.liveClasses.map((lc) =>
            lc.id === id ? { ...lc, ...updates } : lc
          ),
        }))
      },
      
      deleteLiveClass: (id) => {
        set((state) => ({
          liveClasses: state.liveClasses.filter((lc) => lc.id !== id),
        }))
      },

      cancelLiveClass: (id) => {
        set((state) => ({
          liveClasses: state.liveClasses.map((lc) =>
            lc.id === id ? { ...lc, status: 'cancelled' } : lc
          ),
        }))
      },

      completeLiveClass: (id) => {
        set((state) => ({
          liveClasses: state.liveClasses.map((lc) =>
            lc.id === id ? { ...lc, status: 'completed' } : lc
          ),
        }))
      },

      getLiveClass: (id) => {
        return get().liveClasses.find(lc => lc.id === id)
      },
      
      // Assignment Actions
      addAssignment: (assignmentData) => {
        const newAssignment: TeacherAssignment = {
          ...assignmentData,
          id: `a-${Date.now()}`,
        }
        set((state) => ({ assignments: [...state.assignments, newAssignment] }))
      },
      
      updateAssignment: (id, updates) => {
        set((state) => ({
          assignments: state.assignments.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        }))
      },
      
      deleteAssignment: (id) => {
        set((state) => ({
          assignments: state.assignments.filter((a) => a.id !== id),
        }))
      },

      getAssignment: (id) => {
        return get().assignments.find(a => a.id === id)
      },
    }),
    {
      name: 'teacher-storage',
    }
  )
)
