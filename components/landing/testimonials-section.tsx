"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Muhammad Ali Hassan",
    role: "CSS 2023 Qualifier",
    image: null,
    rating: 5,
    content: "CSPs Rising English Academy transformed my essay writing skills completely. The structured approach and personalized feedback from instructors helped me secure excellent marks in CSS English.",
  },
  {
    id: 2,
    name: "Ayesha Fatima",
    role: "PMS 2023 Qualifier",
    image: null,
    rating: 5,
    content: "The precis and comprehension course was exactly what I needed. The practice materials and live sessions prepared me thoroughly for the PMS exam. Highly recommended!",
  },
  {
    id: 3,
    name: "Ahmed Raza Khan",
    role: "IELTS 8.0 Band",
    image: null,
    rating: 5,
    content: "I achieved an 8.0 band in IELTS after taking their comprehensive preparation course. The instructors are experienced and the study materials are top-notch.",
  },
  {
    id: 4,
    name: "Sana Malik",
    role: "CSS Aspirant",
    image: null,
    rating: 5,
    content: "The grammar fundamentals course helped me build a strong foundation. The video lessons are clear and the PDF notes are comprehensive. Best investment in my preparation!",
  },
  {
    id: 5,
    name: "Bilal Ahmed",
    role: "Civil Servant",
    image: null,
    rating: 5,
    content: "As a working professional, the flexibility of learning at my own pace was crucial. The platform is user-friendly and the course content is exceptionally well-organized.",
  },
  {
    id: 6,
    name: "Zainab Noor",
    role: "University Student",
    image: null,
    rating: 5,
    content: "The live interactive classes are amazing! Being able to ask questions in real-time and get immediate feedback made all the difference in my learning journey.",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-background to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <Star className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span className="text-sm text-emerald-300">Student Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Trusted by</span>{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our students say about their learning experience at CSPs Rising English Academy.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-card/50 backdrop-blur-sm border border-border hover:border-emerald-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-emerald-500/40" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
