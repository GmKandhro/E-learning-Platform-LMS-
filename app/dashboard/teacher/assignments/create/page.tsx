"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Upload, Plus, Trash2, FileText, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useTeacherStore } from "@/lib/teacher-store"

export default function CreateAssignmentPage() {
  const router = useRouter()
  const { courses, addAssignment } = useTeacherStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseId: "",
    dueDate: "",
    dueTime: "23:59",
    totalMarks: 100,
    passingMarks: 40,
    allowLateSubmission: false,
    latePenalty: 10,
    instructions: "",
    attachments: [] as { name: string; size: string }[],
    questions: [{ id: "1", question: "", marks: 10 }]
  })

  const handleAddQuestion = () => {
    setFormData(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        { id: Date.now().toString(), question: "", marks: 10 }
      ]
    }))
  }

  const handleRemoveQuestion = (id: string) => {
    if (formData.questions.length > 1) {
      setFormData(prev => ({
        ...prev,
        questions: prev.questions.filter(q => q.id !== id)
      }))
    }
  }

  const handleQuestionChange = (id: string, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.map(q =>
        q.id === id ? { ...q, [field]: value } : q
      )
    }))
  }

  const handleSubmit = async (e: React.FormEvent, status: "draft" | "published") => {
    e.preventDefault()
    setIsSubmitting(true)

    const course = courses.find(c => c.id === formData.courseId)
    
    const newAssignment = {
      id: `assignment-${Date.now()}`,
      title: formData.title,
      courseId: formData.courseId,
      courseName: course?.title || "Unknown Course",
      dueDate: formData.dueDate,
      totalMarks: formData.totalMarks,
      submissions: 0,
      totalStudents: course?.enrolledStudents || 0,
      status: status,
      description: formData.description,
      questions: formData.questions
    }

    addAssignment(newAssignment)

    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/dashboard/teacher/assignments")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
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
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Create Assignment</h1>
            <p className="text-muted-foreground mt-1">Create a new assignment for your students</p>
          </div>
        </div>

        <form onSubmit={(e) => handleSubmit(e, "published")}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Assignment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Assignment Title *</Label>
                    <Input
                      id="title"
                      placeholder="Enter assignment title"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of the assignment"
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="course">Select Course *</Label>
                    <Select
                      value={formData.courseId}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, courseId: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructions">Instructions</Label>
                    <Textarea
                      id="instructions"
                      placeholder="Detailed instructions for the students"
                      rows={4}
                      value={formData.instructions}
                      onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Questions */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Questions</CardTitle>
                  <Button type="button" variant="outline" size="sm" onClick={handleAddQuestion}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Question
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {formData.questions.map((q, index) => (
                    <div key={q.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">Question {index + 1}</span>
                        {formData.questions.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => handleRemoveQuestion(q.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <Textarea
                        placeholder="Enter your question"
                        value={q.question}
                        onChange={(e) => handleQuestionChange(q.id, "question", e.target.value)}
                        rows={2}
                      />
                      <div className="flex items-center gap-2">
                        <Label className="text-sm whitespace-nowrap">Marks:</Label>
                        <Input
                          type="number"
                          className="w-20"
                          value={q.marks}
                          onChange={(e) => handleQuestionChange(q.id, "marks", parseInt(e.target.value) || 0)}
                          min={1}
                        />
                      </div>
                    </div>
                  ))}

                  <div className="text-sm text-muted-foreground">
                    Total Marks from Questions: {formData.questions.reduce((sum, q) => sum + q.marks, 0)}
                  </div>
                </CardContent>
              </Card>

              {/* Attachments */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Attachments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop files here, or click to browse
                    </p>
                    <Button type="button" variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Browse Files
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">
                      PDF, DOC, DOCX, PPT, PPTX up to 10MB
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Due Date */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Due Date & Time</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="dueDate" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Due Date *
                    </Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueTime" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Due Time
                    </Label>
                    <Input
                      id="dueTime"
                      type="time"
                      value={formData.dueTime}
                      onChange={(e) => setFormData(prev => ({ ...prev, dueTime: e.target.value }))}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Marks */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Grading</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="totalMarks">Total Marks</Label>
                    <Input
                      id="totalMarks"
                      type="number"
                      value={formData.totalMarks}
                      onChange={(e) => setFormData(prev => ({ ...prev, totalMarks: parseInt(e.target.value) || 0 }))}
                      min={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="passingMarks">Passing Marks</Label>
                    <Input
                      id="passingMarks"
                      type="number"
                      value={formData.passingMarks}
                      onChange={(e) => setFormData(prev => ({ ...prev, passingMarks: parseInt(e.target.value) || 0 }))}
                      min={0}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Late Submission */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Late Submission</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="allowLate" className="cursor-pointer">Allow Late Submission</Label>
                    <Switch
                      id="allowLate"
                      checked={formData.allowLateSubmission}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, allowLateSubmission: checked }))}
                    />
                  </div>
                  {formData.allowLateSubmission && (
                    <div className="space-y-2">
                      <Label htmlFor="latePenalty">Penalty (% per day)</Label>
                      <Input
                        id="latePenalty"
                        type="number"
                        value={formData.latePenalty}
                        onChange={(e) => setFormData(prev => ({ ...prev, latePenalty: parseInt(e.target.value) || 0 }))}
                        min={0}
                        max={100}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Actions */}
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting || !formData.title || !formData.courseId || !formData.dueDate}
                  >
                    {isSubmitting ? "Publishing..." : "Publish Assignment"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={(e) => handleSubmit(e as any, "draft")}
                    disabled={isSubmitting}
                  >
                    Save as Draft
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={() => router.back()}
                  >
                    Cancel
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
