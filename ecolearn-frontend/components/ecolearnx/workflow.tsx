"use client"

import { BookOpen, Leaf, Upload, Star, TreeDeciduous, Trophy, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    icon: BookOpen,
    title: "Learn",
    description: "Study environmental topics and gain knowledge",
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/20 to-violet-500/20",
  },
  {
    icon: Leaf,
    title: "Perform Action",
    description: "Complete real-world eco-friendly activities",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Upload,
    title: "Upload Proof",
    description: "Document your actions with photos or videos",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Star,
    title: "Earn Points",
    description: "Get EcoPoints based on your contribution",
    gradient: "from-amber-500 to-yellow-500",
    bgGradient: "from-amber-500/20 to-yellow-500/20",
  },
  {
    icon: TreeDeciduous,
    title: "Improve Environment",
    description: "Watch your virtual ecosystem flourish",
    gradient: "from-teal-500 to-green-500",
    bgGradient: "from-teal-500/20 to-green-500/20",
  },
  {
    icon: Trophy,
    title: "Rank Up",
    description: "Climb the leaderboard and earn badges",
    gradient: "from-rose-500 to-pink-500",
    bgGradient: "from-rose-500/20 to-pink-500/20",
  },
]

export function Workflow() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/30 mb-4">
            <ArrowRight className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-foreground/80">How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Your Eco Journey
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Follow this simple workflow to make a real environmental impact
          </p>
        </div>

        {/* Desktop Workflow */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="flex items-center">
                  <div className="text-center">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.bgGradient} border border-white/10 flex items-center justify-center mx-auto mb-4 group hover:scale-110 transition-transform`}
                    >
                      <Icon className={`w-8 h-8`} style={{ color: step.gradient.includes('purple') ? '#a855f7' : step.gradient.includes('green') ? '#22c55e' : step.gradient.includes('blue') ? '#3b82f6' : step.gradient.includes('amber') ? '#f59e0b' : step.gradient.includes('teal') ? '#14b8a6' : '#f43f5e' }} />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-xs text-foreground/60 max-w-[100px]">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-12 h-0.5 mx-2 bg-gradient-to-r from-purple-500/50 to-indigo-500/50" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile/Tablet Workflow */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <Card
                  key={step.title}
                  className="glass-card border-purple-500/20 overflow-hidden group hover:border-purple-500/40 transition-all"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 flex items-center justify-center text-sm font-bold text-purple-400">
                        {index + 1}
                      </div>
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.bgGradient} border border-white/10 flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" style={{ color: step.gradient.includes('purple') ? '#a855f7' : step.gradient.includes('green') ? '#22c55e' : step.gradient.includes('blue') ? '#3b82f6' : step.gradient.includes('amber') ? '#f59e0b' : step.gradient.includes('teal') ? '#14b8a6' : '#f43f5e' }} />
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-xs text-foreground/60">{step.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
