"use client"

import { useState } from "react"
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  BookOpen, 
  Calendar,
  Download,
  Filter,
  CreditCard,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useTeacherStore } from "@/lib/teacher-store"

interface Transaction {
  id: string
  type: "earning" | "withdrawal" | "refund"
  description: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
  course?: string
}

const mockTransactions: Transaction[] = [
  { id: "t1", type: "earning", description: "Course enrollment - Web Development", amount: 99.99, date: "2024-01-20", status: "completed", course: "Web Development Masterclass" },
  { id: "t2", type: "earning", description: "Course enrollment - React Native", amount: 149.99, date: "2024-01-19", status: "completed", course: "React Native Complete" },
  { id: "t3", type: "withdrawal", description: "Bank transfer", amount: 500, date: "2024-01-18", status: "completed" },
  { id: "t4", type: "earning", description: "Course enrollment - Python Basics", amount: 79.99, date: "2024-01-17", status: "completed", course: "Python for Beginners" },
  { id: "t5", type: "refund", description: "Student refund request", amount: 99.99, date: "2024-01-16", status: "completed", course: "Web Development Masterclass" },
  { id: "t6", type: "earning", description: "Course enrollment - JavaScript", amount: 89.99, date: "2024-01-15", status: "pending", course: "JavaScript Fundamentals" },
  { id: "t7", type: "withdrawal", description: "Bank transfer", amount: 300, date: "2024-01-14", status: "pending" },
  { id: "t8", type: "earning", description: "Course enrollment - Data Science", amount: 199.99, date: "2024-01-13", status: "completed", course: "Data Science with Python" },
]

const monthlyEarnings = [
  { month: "Aug", amount: 1200 },
  { month: "Sep", amount: 1800 },
  { month: "Oct", amount: 2400 },
  { month: "Nov", amount: 2100 },
  { month: "Dec", amount: 3200 },
  { month: "Jan", amount: 2850 },
]

const topCourses = [
  { name: "Web Development Masterclass", earnings: 4500, enrollments: 45, percentage: 35 },
  { name: "React Native Complete", earnings: 3200, enrollments: 22, percentage: 25 },
  { name: "Python for Beginners", earnings: 2400, enrollments: 30, percentage: 19 },
  { name: "Data Science with Python", earnings: 1800, enrollments: 9, percentage: 14 },
  { name: "JavaScript Fundamentals", earnings: 900, enrollments: 10, percentage: 7 },
]

export default function EarningsPage() {
  const [timeFilter, setTimeFilter] = useState("this-month")
  const [transactionFilter, setTransactionFilter] = useState("all")
  const { earnings } = useTeacherStore()

  const filteredTransactions = mockTransactions.filter(t => {
    if (transactionFilter === "all") return true
    return t.type === transactionFilter
  })

  const totalEarnings = earnings.totalEarnings
  const pendingEarnings = earnings.pendingEarnings
  const withdrawnAmount = earnings.withdrawnAmount
  const availableBalance = totalEarnings - withdrawnAmount

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "earning":
        return <ArrowUpRight className="h-4 w-4 text-green-600" />
      case "withdrawal":
        return <ArrowDownRight className="h-4 w-4 text-blue-600" />
      case "refund":
        return <ArrowDownRight className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20 text-xs">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20 text-xs">Pending</Badge>
      case "failed":
        return <Badge variant="destructive" className="text-xs">Failed</Badge>
      default:
        return null
    }
  }

  const maxChartValue = Math.max(...monthlyEarnings.map(m => m.amount))

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Earnings</h1>
            <p className="text-muted-foreground mt-1">Track your revenue and manage payouts</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-week">This Week</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
                <SelectItem value="all-time">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-green-600">
                    ${totalEarnings.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+12.5%</span>
                  </div>
                </div>
                <div className="p-2 md:p-3 bg-green-500/10 rounded-full hidden sm:block">
                  <DollarSign className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Available Balance</p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-600">
                    ${availableBalance.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Ready to withdraw</p>
                </div>
                <div className="p-2 md:p-3 bg-blue-500/10 rounded-full hidden sm:block">
                  <Wallet className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Pending</p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-yellow-600">
                    ${pendingEarnings.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Processing</p>
                </div>
                <div className="p-2 md:p-3 bg-yellow-500/10 rounded-full hidden sm:block">
                  <Clock className="h-5 w-5 md:h-6 md:w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm text-muted-foreground">Withdrawn</p>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">
                    ${withdrawnAmount.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">All time</p>
                </div>
                <div className="p-2 md:p-3 bg-purple-500/10 rounded-full hidden sm:block">
                  <CreditCard className="h-5 w-5 md:h-6 md:w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart & Transactions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Earnings Chart */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">Earnings Overview</CardTitle>
                <Badge variant="secondary">Last 6 months</Badge>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] md:h-[250px] flex items-end justify-between gap-2 md:gap-4 pt-4">
                  {monthlyEarnings.map((item, index) => (
                    <div key={item.month} className="flex flex-col items-center gap-2 flex-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        ${(item.amount / 1000).toFixed(1)}k
                      </span>
                      <div
                        className="w-full bg-primary/80 rounded-t-md transition-all hover:bg-primary"
                        style={{
                          height: `${(item.amount / maxChartValue) * 150}px`,
                          minHeight: "20px"
                        }}
                      />
                      <span className="text-xs text-muted-foreground">{item.month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Transactions */}
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <CardTitle className="text-lg">Recent Transactions</CardTitle>
                <Select value={transactionFilter} onValueChange={setTransactionFilter}>
                  <SelectTrigger className="w-[140px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="earning">Earnings</SelectItem>
                    <SelectItem value="withdrawal">Withdrawals</SelectItem>
                    <SelectItem value="refund">Refunds</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {filteredTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          transaction.type === "earning" ? "bg-green-500/10" :
                          transaction.type === "withdrawal" ? "bg-blue-500/10" : "bg-red-500/10"
                        }`}>
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate max-w-[200px] sm:max-w-none">
                            {transaction.description}
                          </p>
                          <p className="text-xs text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4">
                        <div className="hidden sm:block">
                          {getStatusBadge(transaction.status)}
                        </div>
                        <span className={`font-semibold text-sm ${
                          transaction.type === "earning" ? "text-green-600" :
                          transaction.type === "refund" ? "text-red-600" : "text-foreground"
                        }`}>
                          {transaction.type === "earning" ? "+" : "-"}${transaction.amount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t">
                  <Button variant="ghost" className="w-full">
                    View All Transactions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Withdraw Card */}
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Ready to Withdraw</h3>
                <p className="text-3xl font-bold text-primary mb-4">
                  ${availableBalance.toLocaleString()}
                </p>
                <Button className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Withdraw Funds
                </Button>
                <p className="text-xs text-muted-foreground mt-3 text-center">
                  Minimum withdrawal: $50
                </p>
              </CardContent>
            </Card>

            {/* Top Courses */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Earning Courses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topCourses.map((course, index) => (
                  <div key={course.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium truncate max-w-[150px]" title={course.name}>
                        {index + 1}. {course.name}
                      </span>
                      <span className="text-green-600 font-medium">${course.earnings}</span>
                    </div>
                    <Progress value={course.percentage} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{course.enrollments} enrollments</span>
                      <span>{course.percentage}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Payment Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="p-2 bg-background rounded">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Bank Account</p>
                    <p className="text-xs text-muted-foreground">****1234</p>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <Button variant="outline" className="w-full mt-3">
                  Manage Payment Methods
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
