"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Plus,
  Search,
  Filter,
  FileText,
  Calendar,
  Clock,
  Users,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  AlertCircle,
  Download,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTeacherStore } from "@/lib/teacher-store"
import { toast } from "sonner"

export default function AssignmentsPage() {
  const { assignments, courses, deleteAssignment } = useTeacherStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [courseFilter, setCourseFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [assignmentToDelete, setAssignmentToDelete] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("active")

  const now = new Date()
  const activeAssignments = assignments.filter(a => new Date(a.dueDate) >= now)
  const pastAssignments = assignments.filter(a => new Date(a.dueDate) < now)

  const displayAssignments = (activeTab === "active" ? activeAssignments : pastAssignments).filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCourse = courseFilter === "all" || assignment.courseId === courseFilter
    const matchesStatus = statusFilter === "all" || assignment.status === statusFilter
    return matchesSearch && matchesCourse && matchesStatus
  })

  const handleDelete = () => {
    if (assignmentToDelete) {
      deleteAssignment(assignmentToDelete)
      toast.success("Assignment deleted")
      setAssignmentToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  const totalAssignments = assignments.length
  const pendingGrading = assignments.reduce((acc, a) => acc + a.submissionsCount - a.gradedCount, 0)
  const avgScore = Math.round(assignments.reduce((acc, a) => acc + (a.averageScore || 0), 0) / assignments.length) || 0
  const totalSubmissions = assignments.reduce((acc, a) => acc + a.submissionsCount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-muted-foreground">Create and manage student assignments</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-purple-600" asChild>
          <Link href="/dashboard/teacher/assignments/create">
            <Plus className="w-4 h-4 mr-2" />Create Assignment
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{totalAssignments}</div>
                <div className="text-xs text-muted-foreground">Total Assignments</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{pendingGrading}</div>
                <div className="text-xs text-muted-foreground">Pending Grading</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{avgScore}%</div>
                <div className="text-xs text-muted-foreground">Avg. Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <div className="text-2xl font-bold">{totalSubmissions}</div>
                <div className="text-xs text-muted-foreground">Submissions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-[300px] grid-cols-2">
          <TabsTrigger value="active">Active ({activeAssignments.length})</TabsTrigger>
          <TabsTrigger value="past">Past ({pastAssignments.length})</TabsTrigger>
        </TabsList>

        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search assignments..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={courseFilter} onValueChange={setCourseFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Courses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              {courses.map(course => (
                <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="active" className="mt-4">
          {displayAssignments.length === 0 ? (
            <Card className="border-border">
              <CardContent className="p-12 flex flex-col items-center justify-center text-center">
                <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No active assignments</h3>
                <p className="text-muted-foreground mb-4">Create an assignment for your students</p>
                <Button asChild>
                  <Link href="/dashboard/teacher/assignments/create">
                    <Plus className="w-4 h-4 mr-2" />Create Assignment
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {displayAssignments.map((assignment, index) => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  course={courses.find(c => c.id === assignment.courseId)}
                  index={index}
                  onDelete={(id) => {
                    setAssignmentToDelete(id)
                    setDeleteDialogOpen(true)
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-4">
          {displayAssignments.length === 0 ? (
            <Card className="border-border">
              <CardContent className="p-12 flex flex-col items-center justify-center text-center">
                <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No past assignments</h3>
                <p className="text-muted-foreground">Completed assignments will appear here</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {displayAssignments.map((assignment, index) => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  course={courses.find(c => c.id === assignment.courseId)}
                  index={index}
                  onDelete={(id) => {
                    setAssignmentToDelete(id)
                    setDeleteDialogOpen(true)
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Delete Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Assignment?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. All submissions will also be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

interface AssignmentCardProps {
  assignment: {
    id: string
    title: string
    description: string
    courseId: string
    dueDate: string
    totalPoints: number
    submissionsCount: number
    gradedCount: number
    averageScore?: number
    status: string
  }
  course?: {
    id: string
    title: string
  }
  index: number
  onDelete: (id: string) => void
}

function AssignmentCard({ assignment, course, index, onDelete }: AssignmentCardProps) {
  const dueDate = new Date(assignment.dueDate)
  const isOverdue = dueDate < new Date()
  const daysUntilDue = Math.ceil((dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  const submissionRate = assignment.submissionsCount > 0 
    ? Math.round((assignment.gradedCount / assignment.submissionsCount) * 100) 
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="border-border hover:border-indigo-500/30 transition-colors">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Icon */}
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-indigo-500" />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    {course && <Badge variant="outline" className="text-xs">{course.title}</Badge>}
                    {isOverdue ? (
                      <Badge variant="destructive" className="text-xs">Overdue</Badge>
                    ) : daysUntilDue <= 3 ? (
                      <Badge className="bg-amber-500/20 text-amber-500 border-0 text-xs">Due Soon</Badge>
                    ) : null}
                  </div>
                  <Link
                    href={`/dashboard/teacher/assignments/${assignment.id}`}
                    className="font-semibold text-lg hover:text-indigo-500 transition-colors line-clamp-1"
                  >
                    {assignment.title}
                  </Link>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{assignment.description}</p>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/dashboard/teacher/assignments/${assignment.id}`}>
                        <Eye className="w-4 h-4 mr-2" />View Submissions
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/dashboard/teacher/assignments/${assignment.id}/edit`}>
                        <Edit className="w-4 h-4 mr-2" />Edit
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="w-4 h-4 mr-2" />Export Results
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => onDelete(assignment.id)}>
                      <Trash2 className="w-4 h-4 mr-2" />Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 sm:gap-6 mt-4 flex-wrap text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{assignment.submissionsCount} submissions</span>
                </div>
                {assignment.averageScore !== undefined && (
                  <div className="flex items-center gap-1.5 text-emerald-500">
                    <CheckCircle className="w-4 h-4" />
                    <span>Avg: {assignment.averageScore}%</span>
                  </div>
                )}
                <div className="ml-auto text-muted-foreground">
                  {assignment.totalPoints} points
                </div>
              </div>

              {/* Grading Progress */}
              {assignment.submissionsCount > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Grading Progress</span>
                    <span className="font-medium">{assignment.gradedCount}/{assignment.submissionsCount} graded</span>
                  </div>
                  <Progress value={submissionRate} className="h-2" />
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
