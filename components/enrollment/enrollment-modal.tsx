"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  CreditCard,
  Upload,
  CheckCircle,
  AlertCircle,
  X,
  Loader2,
  Copy,
  Smartphone,
  Building2,
  Clock,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { useAuthStore } from "@/lib/auth-store"
import { useEnrollmentStore, type CourseData } from "@/lib/enrollment-store"
import { cn } from "@/lib/utils"

interface EnrollmentModalProps {
  course: CourseData
  open: boolean
  onOpenChange: (open: boolean) => void
}

type PaymentMethod = "jazzcash" | "easypaisa" | "bank"

interface PaymentInfo {
  method: PaymentMethod
  label: string
  icon: React.ReactNode
  accountNumber: string
  accountTitle: string
  instructions: string[]
}

const paymentMethods: PaymentInfo[] = [
  {
    method: "jazzcash",
    label: "JazzCash",
    icon: <Smartphone className="w-5 h-5 text-red-500" />,
    accountNumber: "0300-1234567",
    accountTitle: "CSPS Rising Academy",
    instructions: [
      "Open your JazzCash app",
      "Go to Send Money > Mobile Account",
      "Enter the account number above",
      "Enter the exact course amount",
      "Take a screenshot of the confirmation",
    ],
  },
  {
    method: "easypaisa",
    label: "Easypaisa",
    icon: <Smartphone className="w-5 h-5 text-green-500" />,
    accountNumber: "0345-9876543",
    accountTitle: "CSPS Rising Academy",
    instructions: [
      "Open your Easypaisa app",
      "Go to Send Money > Mobile Account",
      "Enter the account number above",
      "Enter the exact course amount",
      "Take a screenshot of the confirmation",
    ],
  },
  {
    method: "bank",
    label: "Bank Transfer",
    icon: <Building2 className="w-5 h-5 text-blue-500" />,
    accountNumber: "PK36MEZN0001234567890123",
    accountTitle: "CSPS Rising Academy - Meezan Bank",
    instructions: [
      "Login to your online banking",
      "Add beneficiary with the above IBAN",
      "Transfer the exact course amount",
      "Save the transaction receipt/screenshot",
    ],
  },
]

type Step = "method" | "payment" | "upload" | "success"

export function EnrollmentModal({ course, open, onOpenChange }: EnrollmentModalProps) {
  const router = useRouter()
  const { user } = useAuthStore()
  const { createEnrollment, getEnrollmentStatus } = useEnrollmentStore()
  
  const [step, setStep] = useState<Step>("method")
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null)
  const [transactionId, setTransactionId] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  
  const existingStatus = user ? getEnrollmentStatus(course.id, user.id) : null

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setReceiptFile(file)
      const reader = new FileReader()
      reader.onload = () => {
        setReceiptPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])

  const handleSubmit = useCallback(async () => {
    if (!user || !selectedMethod) return
    
    setIsSubmitting(true)
    
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    createEnrollment({
      userId: user.id,
      courseId: course.id,
      paymentMethod: selectedMethod,
      paymentReceiptUrl: receiptPreview || undefined,
      amountPaid: course.price,
    })
    
    setIsSubmitting(false)
    setStep("success")
  }, [user, selectedMethod, createEnrollment, course.id, course.price, receiptPreview])

  const resetModal = useCallback(() => {
    setStep("method")
    setSelectedMethod(null)
    setReceiptFile(null)
    setReceiptPreview(null)
    setTransactionId("")
  }, [])

  const handleClose = useCallback(() => {
    onOpenChange(false)
    setTimeout(resetModal, 300)
  }, [onOpenChange, resetModal])

  const selectedPaymentInfo = paymentMethods.find(p => p.method === selectedMethod)

  // If user is not logged in
  if (!user) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign in Required</DialogTitle>
            <DialogDescription>
              Please sign in to enroll in this course
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-6 gap-4">
            <AlertCircle className="w-12 h-12 text-amber-500" />
            <p className="text-center text-muted-foreground">
              You need to have an account to enroll in courses and track your progress.
            </p>
            <div className="flex gap-3 w-full">
              <Button variant="outline" className="flex-1" onClick={() => router.push("/auth/login")}>
                Sign In
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600" onClick={() => router.push("/auth/register")}>
                Register
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // If already enrolled or pending
  if (existingStatus === "active") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Already Enrolled</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6 gap-4">
            <CheckCircle className="w-12 h-12 text-emerald-500" />
            <p className="text-center text-muted-foreground">
              You are already enrolled in this course. Continue learning!
            </p>
            <Button 
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600"
              onClick={() => {
                handleClose()
                router.push(`/dashboard/student/courses/${course.id}/learn`)
              }}
            >
              Go to Course
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (existingStatus === "pending") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Enrollment Pending</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6 gap-4">
            <Clock className="w-12 h-12 text-amber-500" />
            <p className="text-center text-muted-foreground">
              Your enrollment request is pending approval. You will be notified once your payment is verified.
            </p>
            <Button variant="outline" className="w-full" onClick={handleClose}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Enroll in Course</DialogTitle>
          <DialogDescription>
            {course.title}
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {/* Step 1: Select Payment Method */}
          {step === "method" && (
            <motion.div
              key="method"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="p-4 rounded-lg bg-secondary/50 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Course Fee</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">Rs. {course.price.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground line-through">
                    Rs. {course.originalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <Label className="text-base">Select Payment Method</Label>
                <RadioGroup
                  className="mt-3 space-y-3"
                  value={selectedMethod || ""}
                  onValueChange={(v) => setSelectedMethod(v as PaymentMethod)}
                >
                  {paymentMethods.map((method) => (
                    <div key={method.method}>
                      <RadioGroupItem
                        value={method.method}
                        id={method.method}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={method.method}
                        className={cn(
                          "flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all",
                          "hover:border-indigo-500/50 hover:bg-secondary/50",
                          selectedMethod === method.method
                            ? "border-indigo-500 bg-indigo-500/10"
                            : "border-border"
                        )}
                      >
                        {method.icon}
                        <span className="font-medium">{method.label}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600"
                disabled={!selectedMethod}
                onClick={() => setStep("payment")}
              >
                Continue
              </Button>
            </motion.div>
          )}

          {/* Step 2: Payment Details */}
          {step === "payment" && selectedPaymentInfo && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                {selectedPaymentInfo.icon}
                <span className="font-medium">{selectedPaymentInfo.label}</span>
                <Badge variant="outline" className="ml-auto">
                  Rs. {course.price.toLocaleString()}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-secondary/50">
                  <Label className="text-xs text-muted-foreground">Account Number / IBAN</Label>
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-mono font-medium">{selectedPaymentInfo.accountNumber}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(selectedPaymentInfo.accountNumber)}
                    >
                      {copied ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-secondary/50">
                  <Label className="text-xs text-muted-foreground">Account Title</Label>
                  <p className="font-medium mt-1">{selectedPaymentInfo.accountTitle}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <Label className="text-sm font-medium">Instructions</Label>
                <ol className="mt-2 space-y-2">
                  {selectedPaymentInfo.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </span>
                      {instruction}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setStep("method")}>
                  Back
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600"
                  onClick={() => setStep("upload")}
                >
                  I&apos;ve Made Payment
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Upload Receipt */}
          {step === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label>Transaction ID (Optional)</Label>
                <Input
                  placeholder="Enter transaction ID from receipt"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Upload Payment Screenshot</Label>
                <div
                  className={cn(
                    "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
                    "hover:border-indigo-500/50 hover:bg-secondary/30",
                    receiptPreview ? "border-emerald-500 bg-emerald-500/5" : "border-border"
                  )}
                  onClick={() => document.getElementById("receipt-upload")?.click()}
                >
                  <input
                    id="receipt-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  {receiptPreview ? (
                    <div className="space-y-3">
                      <img
                        src={receiptPreview}
                        alt="Receipt preview"
                        className="max-h-40 mx-auto rounded-lg"
                      />
                      <p className="text-sm text-emerald-600 flex items-center justify-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Receipt uploaded
                      </p>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload your payment screenshot
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG up to 5MB
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setStep("payment")}>
                  Back
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600"
                  disabled={!receiptPreview || isSubmitting}
                  onClick={handleSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit for Approval"
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 mx-auto flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Enrollment Request Submitted!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Your payment is being verified. You will be notified once approved.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center gap-2 text-amber-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Usually approved within 24 hours</span>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={handleClose}>
                Close
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
