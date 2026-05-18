"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AlertCircle,
  Search,
  Filter,
  MoreHorizontal,
  MessageSquare,
  CheckCircle,
  Clock,
  XCircle,
  Send,
  User,
  Mail,
  BookOpen,
  Tag,
  Calendar,
  Loader2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { useAdminStore, type Issue, type IssueReply } from "@/lib/admin-store"
import { useAuthStore } from "@/lib/auth-store"
import { format, formatDistanceToNow } from "date-fns"

const priorityColors = {
  low: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  critical: "bg-red-500/10 text-red-500 border-red-500/20",
}

const statusColors = {
  open: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "in-progress": "bg-amber-500/10 text-amber-500 border-amber-500/20",
  resolved: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  closed: "bg-slate-500/10 text-slate-500 border-slate-500/20",
}

const statusIcons = {
  open: AlertCircle,
  "in-progress": Clock,
  resolved: CheckCircle,
  closed: XCircle,
}

const categoryLabels = {
  technical: "Technical",
  content: "Content",
  payment: "Payment",
  access: "Access",
  other: "Other",
}

export default function IssuesPage() {
  const { toast } = useToast()
  const { user } = useAuthStore()
  const { issues, updateIssueStatus, addIssueReply, resolveIssue } = useAdminStore()

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [expandedIssues, setExpandedIssues] = useState<string[]>([])

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch = 
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.userEmail.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || issue.status === statusFilter
    const matchesPriority = priorityFilter === "all" || issue.priority === priorityFilter
    const matchesCategory = categoryFilter === "all" || issue.category === categoryFilter
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory
  })

  const openIssues = issues.filter(i => i.status === "open")
  const inProgressIssues = issues.filter(i => i.status === "in-progress")
  const resolvedIssues = issues.filter(i => i.status === "resolved" || i.status === "closed")

  const handleStatusChange = async (issue: Issue, newStatus: Issue['status']) => {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 300))
    
    updateIssueStatus(issue.id, newStatus)
    
    toast({
      title: "Status Updated",
      description: `Issue status changed to ${newStatus}.`,
    })
    setIsLoading(false)
  }

  const handleSendReply = async () => {
    if (!selectedIssue || !replyText.trim() || !user) {
      toast({
        title: "Error",
        description: "Please enter a reply message.",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 500))

    addIssueReply(selectedIssue.id, {
      issueId: selectedIssue.id,
      userId: user.id,
      userName: user.name,
      isAdmin: true,
      message: replyText,
    })

    // Update to in-progress if it was open
    if (selectedIssue.status === 'open') {
      updateIssueStatus(selectedIssue.id, 'in-progress')
    }

    setReplyText("")
    setIsLoading(false)

    toast({
      title: "Reply Sent",
      description: "Your reply has been added to the issue.",
    })

    // Refresh selected issue
    const updatedIssue = issues.find(i => i.id === selectedIssue.id)
    if (updatedIssue) setSelectedIssue(updatedIssue)
  }

  const handleResolveIssue = async () => {
    if (!selectedIssue) return

    setIsLoading(true)
    await new Promise(r => setTimeout(r, 300))

    resolveIssue(selectedIssue.id)

    toast({
      title: "Issue Resolved",
      description: "The issue has been marked as resolved.",
    })

    setIsLoading(false)
    setDetailsOpen(false)
    setSelectedIssue(null)
  }

  const openIssueDetails = (issue: Issue) => {
    setSelectedIssue(issue)
    setDetailsOpen(true)
  }

  const toggleExpand = (issueId: string) => {
    setExpandedIssues(prev => 
      prev.includes(issueId) 
        ? prev.filter(id => id !== issueId)
        : [...prev, issueId]
    )
  }

  const stats = [
    {
      title: "Open Issues",
      value: openIssues.length,
      icon: AlertCircle,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "In Progress",
      value: inProgressIssues.length,
      icon: Clock,
      color: "from-amber-500 to-orange-600",
    },
    {
      title: "Resolved",
      value: resolvedIssues.length,
      icon: CheckCircle,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Critical",
      value: issues.filter(i => i.priority === "critical" && i.status !== "resolved").length,
      icon: AlertCircle,
      color: "from-red-500 to-rose-600",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Issues & Support</h1>
        <p className="text-muted-foreground mt-1">
          Manage and respond to user-reported issues
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.title}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-border">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search issues..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="content">Content</SelectItem>
                  <SelectItem value="payment">Payment</SelectItem>
                  <SelectItem value="access">Access</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues List */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>All Issues ({filteredIssues.length})</CardTitle>
          <CardDescription>Click on an issue to view details and respond</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredIssues.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No issues found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredIssues.map((issue) => {
                const StatusIcon = statusIcons[issue.status]
                const isExpanded = expandedIssues.includes(issue.id)
                
                return (
                  <Collapsible
                    key={issue.id}
                    open={isExpanded}
                    onOpenChange={() => toggleExpand(issue.id)}
                  >
                    <Card className="border-border hover:border-indigo-500/30 transition-colors">
                      <CollapsibleTrigger asChild>
                        <CardContent className="p-4 cursor-pointer">
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              issue.priority === 'critical' || issue.priority === 'high' 
                                ? 'bg-red-500/10' 
                                : 'bg-indigo-500/10'
                            }`}>
                              <StatusIcon className={`w-5 h-5 ${
                                issue.priority === 'critical' || issue.priority === 'high'
                                  ? 'text-red-500'
                                  : 'text-indigo-500'
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <h3 className="font-medium text-foreground">{issue.title}</h3>
                                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                                    <User className="w-3 h-3" />
                                    {issue.userName}
                                    {issue.courseName && (
                                      <>
                                        <span className="text-muted-foreground/50">|</span>
                                        <BookOpen className="w-3 h-3" />
                                        {issue.courseName}
                                      </>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={priorityColors[issue.priority]} variant="outline">
                                    {issue.priority}
                                  </Badge>
                                  <Badge className={statusColors[issue.status]} variant="outline">
                                    {issue.status}
                                  </Badge>
                                  {isExpanded ? (
                                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Tag className="w-3 h-3" />
                                  {categoryLabels[issue.category]}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="w-3 h-3" />
                                  {issue.replies.length} replies
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <div className="px-4 pb-4 border-t pt-4">
                          <p className="text-sm text-muted-foreground mb-4">{issue.description}</p>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => openIssueDetails(issue)}
                            >
                              <MessageSquare className="w-4 h-4 mr-2" />
                              View & Reply
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="outline">
                                  Change Status
                                  <ChevronDown className="w-4 h-4 ml-2" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem 
                                  onClick={() => handleStatusChange(issue, 'open')}
                                  disabled={issue.status === 'open'}
                                >
                                  <AlertCircle className="w-4 h-4 mr-2 text-blue-500" />
                                  Open
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleStatusChange(issue, 'in-progress')}
                                  disabled={issue.status === 'in-progress'}
                                >
                                  <Clock className="w-4 h-4 mr-2 text-amber-500" />
                                  In Progress
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleStatusChange(issue, 'resolved')}
                                  disabled={issue.status === 'resolved'}
                                >
                                  <CheckCircle className="w-4 h-4 mr-2 text-emerald-500" />
                                  Resolved
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  onClick={() => handleStatusChange(issue, 'closed')}
                                  disabled={issue.status === 'closed'}
                                >
                                  <XCircle className="w-4 h-4 mr-2 text-slate-500" />
                                  Close
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Issue Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-indigo-500" />
              Issue Details
            </DialogTitle>
            <DialogDescription>
              View issue details and send a response
            </DialogDescription>
          </DialogHeader>

          {selectedIssue && (
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* Issue Info */}
              <div className="space-y-4 pb-4 border-b">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedIssue.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={priorityColors[selectedIssue.priority]} variant="outline">
                        {selectedIssue.priority}
                      </Badge>
                      <Badge className={statusColors[selectedIssue.status]} variant="outline">
                        {selectedIssue.status}
                      </Badge>
                      <Badge variant="outline">{categoryLabels[selectedIssue.category]}</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <User className="w-4 h-4" />
                      Submitted by
                    </div>
                    <div className="font-medium">{selectedIssue.userName}</div>
                    <div className="text-xs text-muted-foreground">{selectedIssue.userEmail}</div>
                  </div>
                  {selectedIssue.courseName && (
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <BookOpen className="w-4 h-4" />
                        Related Course
                      </div>
                      <div className="font-medium">{selectedIssue.courseName}</div>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-secondary/50">
                  <div className="text-xs text-muted-foreground mb-1">Description</div>
                  <p className="text-sm">{selectedIssue.description}</p>
                </div>

                <div className="text-xs text-muted-foreground">
                  Created {format(new Date(selectedIssue.createdAt), "PPP 'at' p")}
                  {selectedIssue.resolvedAt && (
                    <span className="text-emerald-500">
                      {" | Resolved "}
                      {format(new Date(selectedIssue.resolvedAt), "PPP 'at' p")}
                    </span>
                  )}
                </div>
              </div>

              {/* Conversation */}
              <div className="flex-1 overflow-hidden">
                <div className="py-3 text-sm font-medium">
                  Conversation ({selectedIssue.replies.length} replies)
                </div>
                <ScrollArea className="h-[200px] pr-4">
                  {selectedIssue.replies.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                      No replies yet. Be the first to respond.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {selectedIssue.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className={`p-3 rounded-lg ${
                            reply.isAdmin 
                              ? "bg-indigo-500/10 border border-indigo-500/20" 
                              : "bg-secondary/50"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className={`text-xs ${
                                  reply.isAdmin 
                                    ? "bg-indigo-500 text-white" 
                                    : "bg-slate-500 text-white"
                                }`}>
                                  {reply.userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{reply.userName}</span>
                              {reply.isAdmin && (
                                <Badge variant="outline" className="text-xs h-5 text-indigo-500 border-indigo-500/30">
                                  Admin
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                            </span>
                          </div>
                          <p className="text-sm">{reply.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </div>

              {/* Reply Form */}
              {selectedIssue.status !== 'closed' && selectedIssue.status !== 'resolved' && (
                <div className="pt-4 border-t space-y-3">
                  <Textarea
                    placeholder="Type your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={3}
                  />
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={handleResolveIssue}
                      disabled={isLoading}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark as Resolved
                    </Button>
                    <Button onClick={handleSendReply} disabled={isLoading || !replyText.trim()}>
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4 mr-2" />
                      )}
                      Send Reply
                    </Button>
                  </div>
                </div>
              )}

              {(selectedIssue.status === 'closed' || selectedIssue.status === 'resolved') && (
                <div className="pt-4 border-t">
                  <div className="p-4 rounded-lg bg-emerald-500/10 text-center">
                    <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <p className="font-medium text-emerald-600">This issue has been {selectedIssue.status}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
