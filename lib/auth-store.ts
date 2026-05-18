"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole } from './types'

// Mock users for demo purposes
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@cspsrising.com',
    name: 'Admin User',
    role: 'admin',
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    email: 'teacher@cspsrising.com',
    name: 'Prof. Ahmad Khan',
    role: 'teacher',
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    email: 'student@cspsrising.com',
    name: 'Ali Hassan',
    role: 'student',
    status: 'active',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
  clearError: () => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: UserRole
  phone?: string
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Demo: Accept any password for mock users
        const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
        
        if (user && password.length >= 6) {
          set({ user, isLoading: false })
          return true
        }
        
        set({ 
          error: 'Invalid email or password. Try: admin@cspsrising.com, teacher@cspsrising.com, or student@cspsrising.com with any 6+ char password',
          isLoading: false 
        })
        return false
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true, error: null })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Check if email already exists
        const existingUser = mockUsers.find(u => u.email.toLowerCase() === data.email.toLowerCase())
        if (existingUser) {
          set({ error: 'Email already registered', isLoading: false })
          return false
        }
        
        // Create new user (in demo mode, students are pending)
        const newUser: User = {
          id: String(Date.now()),
          email: data.email,
          name: data.name,
          role: data.role,
          status: data.role === 'student' ? 'pending' : 'active',
          phone: data.phone,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        
        mockUsers.push(newUser)
        
        // Auto-login for non-students, students need approval
        if (data.role !== 'student') {
          set({ user: newUser, isLoading: false })
        } else {
          set({ isLoading: false })
        }
        
        return true
      },

      logout: () => {
        set({ user: null, error: null })
      },

      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
)

// Helper to get redirect path based on role
export function getRedirectPath(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/dashboard/admin'
    case 'teacher':
      return '/dashboard/teacher'
    case 'student':
      return '/dashboard/student'
    default:
      return '/'
  }
}
