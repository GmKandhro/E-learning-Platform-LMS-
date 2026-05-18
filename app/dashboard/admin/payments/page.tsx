"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Eye,
  Download,
  CreditCard,
  Smartphone,
  Building2,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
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
import { useEnrollmentStore, coursesData, type EnrollmentWithCourse } from "@/lib/enrollment-store"
import { useAuthStore } from "@/lib/auth-store"
import { format } from "date-fns"

const paymentMethodIcons = {
  jazzcash: <Smartphone className="w-4 h-4 text-red-500" />,
  easypaisa: <Smartphone className="w-4 h-4 text-green-500" />,
  bank: <Building2 className="w-4 h-4 text-blue-500" />,
}

const paymentMethodLabels = {
  jazzcash: "JazzCash",
  easypaisa: "Easypaisa",
  bank: "Bank Transfer",
}

export default function AdminPaymentsPage() {
  const { user } = useAuthStore()
  const { 
    enrollments, 
    approveEnrollment, 
    rejectEnrollment,
    getPendingEnrollments,
    getActiveEnrollments,
  } = useEnrollmentStore()
  
  const [searchQuery, setSearchQuery] = useState("")
  const [filterMethod, setFilterMethod] = useState<string>("all")
  const [selectedEnrollment, setSelectedEnrollment] = useState<string | null>(null)
  const [viewReceiptId, setViewReceiptId] = useState<string | null>(null)
  const [confirmReject, setConfirmReject] = useState<string | null>(null)

  const pendingEnrollments = getPendingEnrollments()
  const activeEnrollments = getActiveEnrollments()
  const rejectedEnrollments = enrollments.filter((e: EnrollmentWithCourse) => e.status === "rejected")

  const filterEnrollments = (enrollmentList: EnrollmentWithCourse[]) => {
    return enrollmentList.filter((enrollment: EnrollmentWithCourse) => {
      const course = coursesData.find(c => c.id === enrollment.courseId)
      const matchesSearch = course?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        enrollment.userId.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesMethod = filterMethod === "all" || enrollment.paymentMethod === filterMethod
      return matchesSearch && matchesMethod
    })
  }

  const handleApprove = (enrollmentId: string) => {
    if (user) {
      approveEnrollment(enrollmentId, user.id)
    }
  }

  const handleReject = (enrollmentId: string) => {
    rejectEnrollment(enrollmentId)
    setConfirmReject(null)
  }

  const selectedEnrollmentData = enrollments.find((e: EnrollmentWithCourse) => e.id === selectedEnrollment)
  const receiptEnrollment = enrollments.find((e: EnrollmentWithCourse) => e.id === viewReceiptId)

  const EnrollmentCard = ({ enrollment, showActions = true }: { enrollment: EnrollmentWithCourse, showActions?: boolean }) => {
    const course = coursesData.find(c => c.id === enrollment.courseId)
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-border hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    U
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium text-foreground">User #{enrollment.userId.slice(-6)}</h3>
                    <Badge variant="outline" className="text-xs">
                      {paymentMethodIcons[enrollment.paymentMethod as keyof typeof paymentMethodIcons]}
                      <span className="ml-1">{paymentMethodLabels[enrollment.paymentMethod as keyof typeof paymentMethodLabels]}</span>
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    {course?.title || "Unknown Course"}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-3 h-3" />
                      Rs. {enrollment.amountPaid.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {format(new Date(enrollment.createdAt), "MMM d, yyyy")}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {enrollment.paymentReceiptUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setViewReceiptId(enrollment.id)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Receipt
                  </Button>
                )}
                {showActions && enrollment.status === "pending" && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => setConfirmReject(enrollment.id)}
                    >
                      <XCircle className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      className="bg-emerald-500 hover:bg-emerald-600"
                      onClick={() => handleApprove(enrollment.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                  </>
                )}
                {enrollment.status === "active" && (
                  <Badge className="bg-emerald-500 text-white">Approved</Badge>
                )}
                {enrollment.status === "rejected" && (
                  <Badge variant="destructive">Rejected</Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Payment Approvals</h1>
        <p className="text-muted-foreground mt-1">
          Review and approve student enrollment payments
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{pendingEnrollments.length}</div>
              <div className="text-xs text-muted-foreground">Pending Approvals</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{activeEnrollments.length}</div>
              <div className="text-xs text-muted-foreground">Approved</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{rejectedEnrollments.length}</div>
              <div className="text-xs text-muted-foreground">Rejected</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by course or user..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterMethod} onValueChange={setFilterMethod}>
          <SelectTrigger className="w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Payment Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="jazzcash">JazzCash</SelectItem>
            <SelectItem value="easypaisa">Easypaisa</SelectItem>
            <SelectItem value="bank">Bank Transfer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending" className="relative">
            Pending
            {pendingEnrollments.length > 0 && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-amber-500 text-white text-xs">
                {pendingEnrollments.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved">Approved ({activeEnrollments.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedEnrollments.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {filterEnrollments(pendingEnrollments).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground">No pending approvals</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  All payment requests have been processed
                </p>
              </CardContent>
            </Card>
          ) : (
            filterEnrollments(pendingEnrollments).map(enrollment => (
              <EnrollmentCard key={enrollment.id} enrollment={enrollment} />
            ))
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {filterEnrollments(activeEnrollments).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground">No approved enrollments yet</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Approved enrollments will appear here
                </p>
              </CardContent>
            </Card>
          ) : (
            filterEnrollments(activeEnrollments).map(enrollment => (
              <EnrollmentCard key={enrollment.id} enrollment={enrollment} showActions={false} />
            ))
          )}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {filterEnrollments(rejectedEnrollments).length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <XCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium text-foreground">No rejected enrollments</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Rejected enrollments will appear here
                </p>
              </CardContent>
            </Card>
          ) : (
            filterEnrollments(rejectedEnrollments).map(enrollment => (
              <EnrollmentCard key={enrollment.id} enrollment={enrollment} showActions={false} />
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Receipt Viewer Dialog */}
      <Dialog open={!!viewReceiptId} onOpenChange={() => setViewReceiptId(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Payment Receipt</DialogTitle>
            <DialogDescription>
              Verify the payment details match the enrollment request
            </DialogDescription>
          </DialogHeader>
          {receiptEnrollment?.paymentReceiptUrl && (
            <div className="space-y-4">
              <img
                src={receiptEnrollment.paymentReceiptUrl}
                alt="Payment receipt"
                className="w-full rounded-lg border border-border"
              />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Amount</span>
                  <p className="font-medium">Rs. {receiptEnrollment.amountPaid.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Method</span>
                  <p className="font-medium flex items-center gap-1">
                    {paymentMethodIcons[receiptEnrollment.paymentMethod as keyof typeof paymentMethodIcons]}
                    {paymentMethodLabels[receiptEnrollment.paymentMethod as keyof typeof paymentMethodLabels]}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Submitted</span>
                  <p className="font-medium">{format(new Date(receiptEnrollment.createdAt), "MMM d, yyyy h:mm a")}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Course</span>
                  <p className="font-medium truncate">
                    {coursesData.find(c => c.id === receiptEnrollment.courseId)?.title}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewReceiptId(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Confirmation Dialog */}
      <AlertDialog open={!!confirmReject} onOpenChange={() => setConfirmReject(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Enrollment?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to reject this enrollment request? The student will be notified and will need to resubmit their payment.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 hover:bg-red-600"
              onClick={() => confirmReject && handleReject(confirmReject)}
            >
              Reject
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
