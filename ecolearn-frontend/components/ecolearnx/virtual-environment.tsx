"use client"

import { TreeDeciduous, Droplets, Wind, Sun, Mountain, Fish } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface VirtualEnvironmentProps {
  totalScore: number
}

const getEnvironmentStatus = (score: number) => {
  if (score >= 400) {
    return {
      level: "Thriving",
      color: "text-green-400",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/20 to-emerald-500/20",
      description: "Your virtual ecosystem is thriving! Clean rivers, lush forests, and healthy wildlife.",
      metrics: [
        { label: "Forest Health", value: 95, icon: TreeDeciduous },
        { label: "Water Purity", value: 90, icon: Droplets },
        { label: "Air Quality", value: 88, icon: Wind },
        { label: "Wildlife", value: 92, icon: Fish },
      ],
      messages: [
        "Virtual forest is thriving",
        "Rivers are crystal clear",
        "Air quality is excellent",
        "Wildlife population growing",
      ],
    }
  } else if (score >= 250) {
    return {
      level: "Improving",
      color: "text-blue-400",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/20 to-cyan-500/20",
      description: "Great progress! Trees are growing, pollution is reducing, and water bodies are getting cleaner.",
      metrics: [
        { label: "Forest Health", value: 70, icon: TreeDeciduous },
        { label: "Water Purity", value: 65, icon: Droplets },
        { label: "Air Quality", value: 60, icon: Wind },
        { label: "Wildlife", value: 55, icon: Fish },
      ],
      messages: [
        "Forest is growing",
        "Pollution is reducing",
        "Water bodies getting cleaner",
        "Ecosystem recovering",
      ],
    }
  } else {
    return {
      level: "Needs Care",
      color: "text-amber-400",
      gradient: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-500/20 to-orange-500/20",
      description: "Your environment needs more attention. Complete eco actions to help it flourish!",
      metrics: [
        { label: "Forest Health", value: 35, icon: TreeDeciduous },
        { label: "Water Purity", value: 30, icon: Droplets },
        { label: "Air Quality", value: 40, icon: Wind },
        { label: "Wildlife", value: 25, icon: Fish },
      ],
      messages: [
        "Trees need planting",
        "Water needs purification",
        "Air quality improving slowly",
        "Help wildlife recover",
      ],
    }
  }
}

export function VirtualEnvironment({ totalScore }: VirtualEnvironmentProps) {
  const status = getEnvironmentStatus(totalScore)

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-green-500/30 mb-4">
            <Mountain className="w-4 h-4 text-green-400" />
            <span className="text-sm text-foreground/80">Virtual Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Your Virtual Environment
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Watch your ecosystem evolve based on your collective eco actions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="glass-card border-purple-500/20 overflow-hidden">
            <CardContent className="p-8">
              {/* Environment Status Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                <div className="text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
                    <Sun className={`w-6 h-6 ${status.color}`} />
                    <h3 className={`text-2xl font-bold ${status.color}`}>
                      Environment: {status.level}
                    </h3>
                  </div>
                  <p className="text-foreground/60 max-w-md">{status.description}</p>
                </div>
                <div className={`px-6 py-3 rounded-xl bg-gradient-to-r ${status.bgGradient} border border-white/10`}>
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${status.color}`}>{totalScore}</div>
                    <div className="text-sm text-foreground/60">Community Score</div>
                  </div>
                </div>
              </div>

              {/* Environment Visualization */}
              <div className="relative mb-8 p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-blue-900/30 border border-purple-500/20 overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute top-4 left-10 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                  <div className="absolute top-8 right-20 w-2 h-2 bg-white rounded-full animate-pulse delay-500" />
                  <div className="absolute bottom-10 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300" />
                </div>

                {/* Environment Scene */}
                <div className="relative z-10 flex items-end justify-center gap-4 h-48">
                  {/* Mountains */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-indigo-900/50 to-transparent" />
                  
                  {/* Trees */}
                  <div className="flex items-end gap-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`animate-float`}
                        style={{ 
                          animationDelay: `${i * 200}ms`,
                          opacity: status.level === "Thriving" ? 1 : status.level === "Improving" ? 0.7 : 0.4
                        }}
                      >
                        <TreeDeciduous className={`w-${8 + i * 2} h-${8 + i * 2} text-green-${status.level === "Thriving" ? "400" : status.level === "Improving" ? "500" : "600"}`} style={{ width: `${32 + i * 8}px`, height: `${32 + i * 8}px` }} />
                      </div>
                    ))}
                  </div>

                  {/* Water */}
                  <div className="absolute bottom-0 left-0 right-0">
                    <div className={`h-8 bg-gradient-to-t ${status.level === "Thriving" ? "from-cyan-500/30" : status.level === "Improving" ? "from-blue-500/20" : "from-blue-900/20"} to-transparent rounded-t-full`} />
                  </div>
                </div>

                {/* Status Messages */}
                <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-2">
                  {status.messages.map((message, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-sm glass-card border border-green-500/20 text-green-300"
                    >
                      ✨ {message}
                    </span>
                  ))}
                </div>
              </div>

              {/* Environment Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {status.metrics.map((metric) => {
                  const Icon = metric.icon
                  return (
                    <div
                      key={metric.label}
                      className="p-4 rounded-xl glass-card border border-purple-500/20"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className={`w-5 h-5 ${status.color}`} />
                        <span className="text-sm text-foreground/80">{metric.label}</span>
                      </div>
                      <div className="mb-2">
                        <span className={`text-2xl font-bold ${status.color}`}>{metric.value}%</span>
                      </div>
                      <Progress value={metric.value} className="h-2 bg-background/50" />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
