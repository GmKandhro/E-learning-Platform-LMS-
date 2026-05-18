"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  HelpCircle,
  MessageCircle,
  BookOpen,
  Video,
  Mail,
  Phone,
  ChevronRight,
  Search,
  ExternalLink,
  FileText,
  Users,
  CreditCard,
  Settings,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { toast } from "sonner"

const quickLinks = [
  {
    title: "Getting Started",
    description: "Learn the basics of using the platform",
    icon: BookOpen,
    href: "#",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step guides",
    icon: Video,
    href: "#",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "FAQs",
    description: "Find answers to common questions",
    icon: HelpCircle,
    href: "#faq",
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Contact Support",
    description: "Get help from our team",
    icon: MessageCircle,
    href: "#contact",
    color: "from-amber-500 to-orange-600",
  },
]

const faqCategories = [
  { id: "account", label: "Account & Profile", icon: Users },
  { id: "courses", label: "Courses & Learning", icon: BookOpen },
  { id: "payments", label: "Payments & Billing", icon: CreditCard },
  { id: "technical", label: "Technical Issues", icon: Settings },
]

const faqs = [
  {
    category: "account",
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking 'Forgot Password' on the login page. Enter your email address and we'll send you a link to create a new password.",
  },
  {
    category: "account",
    question: "How do I update my profile information?",
    answer: "Go to Settings > Profile to update your name, email, phone number, and other personal information. Don't forget to save your changes.",
  },
  {
    category: "courses",
    question: "How do I enroll in a course?",
    answer: "Browse our courses catalog, select a course you're interested in, and click 'Enroll Now'. Complete the payment process to get immediate access to the course content.",
  },
  {
    category: "courses",
    question: "Can I download course videos for offline viewing?",
    answer: "Currently, videos can only be streamed online. However, you can download PDF resources and notes that come with each lesson.",
  },
  {
    category: "courses",
    question: "How do I get my certificate after completing a course?",
    answer: "Certificates are automatically generated once you complete all lessons and pass the final assessment. You can download your certificate from the Certificates section in your dashboard.",
  },
  {
    category: "payments",
    question: "What payment methods do you accept?",
    answer: "We accept JazzCash, EasyPaisa, and bank transfers. Credit/debit card payments will be available soon.",
  },
  {
    category: "payments",
    question: "Can I get a refund?",
    answer: "Yes, we offer a 7-day money-back guarantee. If you're not satisfied with a course, contact support within 7 days of purchase for a full refund.",
  },
  {
    category: "technical",
    question: "The video is not playing. What should I do?",
    answer: "Try refreshing the page, clearing your browser cache, or using a different browser. Make sure you have a stable internet connection. If the issue persists, contact support.",
  },
  {
    category: "technical",
    question: "What browsers are supported?",
    answer: "We support the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using Google Chrome.",
  },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleContactSupport = () => {
    toast.success("Support ticket form opened")
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Help Center</h1>
        <p className="text-muted-foreground mt-2">
          How can we help you today?
        </p>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for help articles..."
            className="pl-12 h-12 text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {quickLinks.map((link, index) => (
          <motion.a
            key={link.title}
            href={link.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <Card className="border-border hover:border-indigo-500/30 transition-all hover:shadow-lg h-full">
              <CardContent className="p-4 md:p-6">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-3`}>
                  <link.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base group-hover:text-indigo-500 transition-colors">
                  {link.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 line-clamp-2">
                  {link.description}
                </p>
              </CardContent>
            </Card>
          </motion.a>
        ))}
      </div>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Find answers to common questions</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className="text-xs"
              >
                All
              </Button>
              {faqCategories.map(cat => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                  className="text-xs"
                >
                  <cat.icon className="w-3.5 h-3.5 mr-1.5" />
                  {cat.label}
                </Button>
              ))}
            </div>

            {/* FAQ Accordion */}
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-8">
                <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No FAQs found matching your search.</p>
              </div>
            ) : (
              <Accordion type="single" collapsible className="space-y-2">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border border-border rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-sm md:text-base text-left hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-20">
        <Card className="border-border bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
          <CardContent className="p-6 md:p-8">
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">Still need help?</h2>
              <p className="text-muted-foreground mt-2">
                Our support team is here to assist you
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="border-border">
                <CardContent className="p-4 text-center">
                  <Mail className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-sm">Email Support</h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-3">
                    Get a response within 24 hours
                  </p>
                  <a
                    href="mailto:support@cspsrising.com"
                    className="text-sm text-indigo-500 hover:underline"
                  >
                    support@cspsrising.com
                  </a>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-4 text-center">
                  <Phone className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-sm">Phone Support</h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-3">
                    Mon-Fri, 9 AM - 6 PM
                  </p>
                  <a
                    href="tel:+923001234567"
                    className="text-sm text-emerald-500 hover:underline"
                  >
                    +92 300 1234567
                  </a>
                </CardContent>
              </Card>

              <Card className="border-border sm:col-span-2 lg:col-span-1">
                <CardContent className="p-4 text-center">
                  <MessageCircle className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-sm">Live Chat</h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-3">
                    Chat with our support team
                  </p>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-500 to-purple-600"
                    onClick={handleContactSupport}
                  >
                    Start Chat
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
