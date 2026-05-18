"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Download, CheckCircle, XCircle, Clock, User, FileText, MessageSquare, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useTeacherStore } from "@/lib/teacher-store"

interface Submission {
  id: string
  studentId: string
  studentName: string
  studentAvatar: string
  submittedAt: string
  status: "submitted" | "graded" | "late"
  grade?: number
  feedback?: string
  attachments: string[]
}

const mockSubmissions: Submission[] = [
  {
    id: "sub-1",
    studentId: "s1",
    studentName: "Ahmed Hassan",
    studentAvatar: "",
    submittedAt: "2024-01-20 14:30",
    status: "submitted",
    attachments: ["assignment1.pdf"]
  },
  {
    id: "sub-2",
    studentId: "s2",
    studentName: "Sara Ali",
    studentAvatar: "",
    submittedAt: "2024-01-19 22:15",
    status: "graded",
    grade: 85,
    feedback: "Good work! Clear explanations.",
    attachments: ["submission.docx", "code.zip"]
  },
  {
    id: "sub-3",
    studentId: "s3",
    studentName: "Omar Khan",
    studentAvatar: "",
    submittedAt: "2024-01-21 10:00",
    status: "late",
    attachments: ["final_assignment.pdf"]
  },
  {
    id: "sub-4",
    studentId: "s4",
    studentName: "Fatima Zahra",
    studentAvatar: "",
    submittedAt: "2024-01-18 16:45",
    status: "graded",
    grade: 92,
    feedback: "Excellent work! Very detailed analysis.",
    attachments: ["homework.pdf"]
  }
]

export default function AssignmentDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { assignments } = useTeacherStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [submissions, setSubmissions] = useState(mockSubmissions)
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
  const [gradeInput, setGradeInput] = useState("")
  const [feedbackInput, setFeedbackInput] = useState("")

  const assignment = assignments.find(a => a.id === params.assignmentId) || {
    id: params.assignmentId,
    title: "Sample Assignment",
    courseName: "Web Development",
    dueDate: "2024-01-25",
    totalMarks: 100,
    submissions: 15,
    totalStudents: 25,
    status: "published",
    description: "Complete the following tasks related to web development fundamentals."
  }

  const filteredSubmissions = submissions.filter(sub =>
    sub.studentName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const submittedCount = submissions.filter(s => s.status !== "late").length
  const gradedCount = submissions.filter(s => s.status === "graded").length
  const pendingCount = submissions.filter(s => s.status === "submitted").length
  const lateCount = submissions.filter(s => s.status === "late").length

  const handleGradeSubmission = () => {
    if (selectedSubmission && gradeInput) {
      setSubmissions(prev =>
        prev.map(sub =>
          sub.id === selectedSubmission.id
            ? { ...sub, status: "graded" as const, grade: parseInt(gradeInput), feedback: feedbackInput }
            : sub
        )
      )
      setSelectedSubmission(null)
      setGradeInput("")
      setFeedbackInput("")
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "graded":
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Graded</Badge>
      case "submitted":
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">Pending Review</Badge>
      case "late":
        return <Badge className="bg-orange-500/10 text-orange-600 border-orange-500/20">Late</Badge>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="w-10 h-10 self-start"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{assignment.title}</h1>
            <p className="text-muted-foreground mt-1">{assignment.courseName}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Export Results</span>
              <span className="sm:hidden">Export</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{submittedCount}</p>
                  <p className="text-xs text-muted-foreground">Submitted</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{gradedCount}</p>
                  <p className="text-xs text-muted-foreground">Graded</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-500/10 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{pendingCount}</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <XCircle className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{lateCount}</p>
                  <p className="text-xs text-muted-foreground">Late</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="submissions" className="space-y-4">
          <TabsList className="w-full sm:w-auto grid grid-cols-2 sm:flex">
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>

          <TabsContent value="submissions" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Submissions List */}
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {filteredSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={submission.studentAvatar} />
                          <AvatarFallback>
                            {submission.studentName.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{submission.studentName}</p>
                          <p className="text-sm text-muted-foreground">
                            Submitted: {submission.submittedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 justify-between sm:justify-end">
                        {getStatusBadge(submission.status)}
                        {submission.grade !== undefined && (
                          <span className="font-semibold text-green-600">
                            {submission.grade}/{assignment.totalMarks}
                          </span>
                        )}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedSubmission(submission)
                                setGradeInput(submission.grade?.toString() || "")
                                setFeedbackInput(submission.feedback || "")
                              }}
                            >
                              {submission.status === "graded" ? "View" : "Grade"}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-lg">
                            <DialogHeader>
                              <DialogTitle>Grade Submission</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  <AvatarFallback>
                                    {submission.studentName.split(" ").map(n => n[0]).join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{submission.studentName}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {submission.submittedAt}
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label>Attachments</Label>
                                <div className="space-y-2">
                                  {submission.attachments.map((file, i) => (
                                    <div
                                      key={i}
                                      className="flex items-center gap-2 p-2 bg-muted rounded-lg"
                                    >
                                      <FileText className="h-4 w-4 text-muted-foreground" />
                                      <span className="text-sm flex-1">{file}</span>
                                      <Button variant="ghost" size="sm">
                                        <Download className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="grade">
                                  Grade (out of {assignment.totalMarks})
                                </Label>
                                <Input
                                  id="grade"
                                  type="number"
                                  placeholder="Enter grade"
                                  value={gradeInput}
                                  onChange={(e) => setGradeInput(e.target.value)}
                                  min={0}
                                  max={assignment.totalMarks}
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="feedback">Feedback</Label>
                                <Textarea
                                  id="feedback"
                                  placeholder="Provide feedback to the student..."
                                  rows={4}
                                  value={feedbackInput}
                                  onChange={(e) => setFeedbackInput(e.target.value)}
                                />
                              </div>

                              <div className="flex justify-end gap-2 pt-4">
                                <Button variant="outline" onClick={() => setSelectedSubmission(null)}>
                                  Cancel
                                </Button>
                                <Button onClick={handleGradeSubmission}>
                                  Save Grade
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  ))}

                  {filteredSubmissions.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                      <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No submissions found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Due Date</Label>
                    <p className="font-medium">{assignment.dueDate}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Total Marks</Label>
                    <p className="font-medium">{assignment.totalMarks}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Course</Label>
                    <p className="font-medium">{assignment.courseName}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <p className="font-medium capitalize">{assignment.status}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  <p className="mt-1">{assignment.description || "No description provided."}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
