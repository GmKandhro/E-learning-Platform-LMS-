"use client"

import { motion } from "framer-motion"
import {
  Award,
  Download,
  Share2,
  Eye,
  Calendar,
  BookOpen,
  ExternalLink,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Mock certificates data
const certificates = [
  {
    id: "CERT-2024-001",
    courseTitle: "English Grammar Fundamentals",
    instructor: "Ms. Fatima Ali",
    issueDate: "2024-01-10",
    courseDuration: "60 lessons",
    grade: "A",
    credentialId: "CSP-EGF-2024-00142",
  },
  {
    id: "CERT-2023-045",
    courseTitle: "Spoken English for Professionals",
    instructor: "Mr. Hassan Raza",
    issueDate: "2023-12-20",
    courseDuration: "40 lessons",
    grade: "A+",
    credentialId: "CSP-SEP-2023-00891",
  },
]

export default function CertificatesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Certificates</h1>
        <p className="text-muted-foreground mt-1">
          View and download your earned certificates
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-3xl font-bold">{certificates.length}</div>
              <div className="text-sm text-muted-foreground">
                Certificates Earned
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-3xl font-bold">100</div>
              <div className="text-sm text-muted-foreground">
                Lessons Completed
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-3xl font-bold">A+</div>
              <div className="text-sm text-muted-foreground">Average Grade</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Certificates List */}
      <div className="space-y-6">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                {/* Certificate Preview */}
                <div className="lg:w-80 h-48 lg:h-auto bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative flex items-center justify-center p-8">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-4 border-2 border-white rounded-lg" />
                    <div className="absolute inset-8 border border-white/50 rounded-lg" />
                  </div>
                  <div className="text-center text-white relative z-10">
                    <Award className="w-16 h-16 mx-auto mb-3 opacity-90" />
                    <p className="text-xs uppercase tracking-wider opacity-75">
                      Certificate of Completion
                    </p>
                    <h3 className="font-bold text-lg mt-1 line-clamp-2">
                      {cert.courseTitle}
                    </h3>
                  </div>
                </div>

                {/* Certificate Details */}
                <CardContent className="flex-1 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Badge
                        variant="outline"
                        className="mb-2 bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                      >
                        Verified
                      </Badge>
                      <h2 className="text-xl font-bold text-foreground">
                        {cert.courseTitle}
                      </h2>
                      <p className="text-muted-foreground mt-1">
                        Instructor: {cert.instructor}
                      </p>
                    </div>
                    <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                      Grade: {cert.grade}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        Issue Date
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1">
                        {new Date(cert.issueDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        Course Duration
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1">
                        {cert.courseDuration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        Credential ID
                      </p>
                      <p className="text-sm font-medium text-foreground mt-1 font-mono">
                        {cert.credentialId}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
                    <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="icon">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {certificates.length === 0 && (
        <Card className="border-border">
          <CardContent className="p-12 text-center">
            <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No Certificates Yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Complete courses to earn certificates and showcase your achievements
            </p>
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600">
              <BookOpen className="w-4 h-4 mr-2" />
              Browse Courses
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
