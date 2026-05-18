"use client"

import { motion } from "framer-motion"
import { 
  Video, 
  FileText, 
  MessageCircle, 
  Award, 
  Clock, 
  Smartphone,
  Users,
  BarChart3,
  Zap
} from "lucide-react"

const features = [
  {
    icon: Video,
    title: "HD Video Lessons",
    description: "Crystal clear video content with expert instructors. Learn at your own pace with unlimited replays.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: FileText,
    title: "PDF Notes & Resources",
    description: "Comprehensive study materials and notes for every lesson. Download and study offline anytime.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: MessageCircle,
    title: "Live Interactive Classes",
    description: "Real-time sessions with instructors. Ask questions and get instant feedback.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Award,
    title: "Certificates",
    description: "Earn verified certificates upon course completion. Showcase your achievements to employers.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description: "Flexible scheduling that fits your lifestyle. Access courses 24/7 from anywhere.",
    color: "from-rose-500 to-red-600",
  },
  {
    icon: Smartphone,
    title: "Multi-Device Access",
    description: "Learn on any device - desktop, tablet, or mobile. Your progress syncs automatically.",
    color: "from-cyan-500 to-blue-600",
  },
]

const stats = [
  { icon: Users, value: "10,000+", label: "Active Students" },
  { icon: Video, value: "500+", label: "Video Lessons" },
  { icon: Award, value: "95%", label: "Success Rate" },
  { icon: BarChart3, value: "4.9/5", label: "Student Rating" },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-indigo-950/20 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Everything You Need to</span>{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Excel
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform is designed to provide you with the best learning experience. 
            From video lessons to live classes, we have it all.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl -z-10" 
                style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }} 
              />
              <div className="h-full bg-card/50 backdrop-blur-sm border border-border hover:border-indigo-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-1">
            <div className="bg-background/95 backdrop-blur-xl rounded-[22px] p-8 md:p-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mb-4">
                      <stat.icon className="w-7 h-7 text-indigo-400" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
