"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Sparkles, Zap, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    description: "Perfect for beginners starting their English journey",
    price: 5000,
    period: "one-time",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    features: [
      "Access to 5 basic courses",
      "HD video lessons",
      "PDF study materials",
      "Progress tracking",
      "30-day access",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    description: "Most popular choice for CSS/PMS aspirants",
    price: 15000,
    period: "3 months",
    icon: Sparkles,
    color: "from-indigo-500 to-purple-500",
    features: [
      "Access to 25+ courses",
      "HD video lessons",
      "PDF study materials",
      "Progress tracking",
      "Live classes access",
      "Quizzes & assessments",
      "Certificate on completion",
      "Priority email support",
      "Discussion forums access",
    ],
    cta: "Start Learning",
    popular: true,
  },
  {
    name: "Ultimate",
    description: "Complete access to everything we offer",
    price: 35000,
    period: "1 year",
    icon: Crown,
    color: "from-amber-500 to-orange-500",
    features: [
      "Access to ALL courses",
      "HD video lessons",
      "PDF study materials",
      "Progress tracking",
      "Unlimited live classes",
      "Advanced quizzes",
      "Premium certificates",
      "24/7 priority support",
      "1-on-1 mentoring sessions",
      "Exclusive webinars",
      "Early access to new content",
    ],
    cta: "Go Ultimate",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/10 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300">Affordable Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Choose Your</span>{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Learning Plan
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing plans designed to fit your budget and learning goals. 
            Pay via JazzCash or EasyPaisa.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="px-4 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-medium shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}
              <div className={`h-full bg-card border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? 'border-indigo-500/50 shadow-xl shadow-indigo-500/10' 
                  : 'border-border hover:border-muted-foreground/30'
              }`}>
                {/* Header */}
                <div className={`p-6 ${plan.popular ? 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10' : ''}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <plan.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      Rs. {plan.price.toLocaleString()}
                    </span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="p-6 border-t border-border">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    asChild 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/25' 
                        : ''
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    <Link href="/auth/register">{plan.cta}</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Secure payments via</p>
          <div className="flex items-center justify-center gap-6">
            <div className="px-6 py-3 bg-card border border-border rounded-xl">
              <span className="font-bold text-green-500">JazzCash</span>
            </div>
            <div className="px-6 py-3 bg-card border border-border rounded-xl">
              <span className="font-bold text-emerald-500">EasyPaisa</span>
            </div>
            <div className="px-6 py-3 bg-card border border-border rounded-xl">
              <span className="font-bold text-blue-500">Bank Transfer</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
