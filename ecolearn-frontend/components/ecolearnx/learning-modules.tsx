"use client"

import { useState } from "react"
import { BookOpen, Trash2, TreeDeciduous, Droplets, Wind, ChevronRight, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const modules = [
  {
    id: 1,
    title: "Waste Management",
    icon: Trash2,
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/20 to-red-500/20",
    description:
      "Learn about proper waste segregation, recycling techniques, and composting methods to reduce landfill waste.",
    ecoAction: "Practice waste segregation at home and document your sorted waste bins.",
    topics: ["Biodegradable vs Non-biodegradable", "3R Principle", "E-waste Management"],
  },
  {
    id: 2,
    title: "Tree Plantation",
    icon: TreeDeciduous,
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/20 to-emerald-500/20",
    description:
      "Understand the importance of trees in our ecosystem, carbon sequestration, and how to plant and care for saplings.",
    ecoAction: "Plant a sapling in your locality and nurture it for the next 30 days.",
    topics: ["Benefits of Afforestation", "Native vs Invasive Species", "Carbon Footprint"],
  },
  {
    id: 3,
    title: "Water Conservation",
    icon: Droplets,
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-500/20 to-cyan-500/20",
    description:
      "Discover water-saving techniques, rainwater harvesting, and the importance of preserving our water resources.",
    ecoAction: "Implement one water-saving technique at home and track your daily water usage.",
    topics: ["Rainwater Harvesting", "Greywater Recycling", "Drip Irrigation"],
  },
  {
    id: 4,
    title: "Pollution Control",
    icon: Wind,
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/20 to-violet-500/20",
    description:
      "Study different types of pollution, their sources, health impacts, and effective mitigation strategies.",
    ecoAction: "Conduct an air quality check in your area and suggest improvement measures.",
    topics: ["Air Quality Index", "Noise Pollution", "Plastic Pollution"],
  },
]

export function LearningModules() {
  const [selectedModule, setSelectedModule] = useState<(typeof modules)[0] | null>(null)

  return (
    <section id="learn" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/30 mb-4">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-foreground/80">Environmental Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Learning Modules
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Master environmental topics and unlock eco-actions to make a real difference
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => {
            const Icon = module.icon
            return (
              <Card
                key={module.id}
                className="glass-card border-purple-500/20 overflow-hidden group hover:border-purple-500/40 transition-all duration-300 cursor-pointer hover:scale-105"
                onClick={() => setSelectedModule(module)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${module.bgGradient} border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-7 h-7" style={{ color: module.gradient.includes('orange') ? '#f97316' : module.gradient.includes('green') ? '#22c55e' : module.gradient.includes('blue') ? '#3b82f6' : '#a855f7' }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">{module.title}</h3>

                  {/* Description Preview */}
                  <p className="text-sm text-foreground/60 mb-4 line-clamp-2">
                    {module.description}
                  </p>

                  {/* Learn More */}
                  <div className="flex items-center text-sm font-medium text-purple-400 group-hover:text-purple-300">
                    Explore Module
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>

                  {/* Decorative gradient */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${module.gradient} opacity-50 group-hover:opacity-100 transition-opacity`}
                  />
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Module Detail Modal */}
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <Card className="glass-card border-purple-500/30 max-w-2xl w-full max-h-[90vh] overflow-auto">
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selectedModule.bgGradient} border border-white/10 flex items-center justify-center`}
                    >
                      <selectedModule.icon className="w-7 h-7" style={{ color: selectedModule.gradient.includes('orange') ? '#f97316' : selectedModule.gradient.includes('green') ? '#22c55e' : selectedModule.gradient.includes('blue') ? '#3b82f6' : '#a855f7' }} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{selectedModule.title}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedModule(null)}
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Description */}
                <p className="text-foreground/80 mb-6 leading-relaxed">
                  {selectedModule.description}
                </p>

                {/* Topics */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-3">
                    Topics Covered
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedModule.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 rounded-full text-sm glass-card border border-purple-500/30 text-foreground/80"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Eco Action */}
                <div className={`p-4 rounded-xl bg-gradient-to-br ${selectedModule.bgGradient} border border-white/10`}>
                  <h4 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-2">
                    Eco Action Challenge
                  </h4>
                  <p className="text-foreground font-medium">{selectedModule.ecoAction}</p>
                </div>

                {/* CTA */}
                <Button
                  className={`w-full mt-6 bg-gradient-to-r ${selectedModule.gradient} hover:opacity-90 text-white border-0`}
                  onClick={() => setSelectedModule(null)}
                >
                  Start Learning
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  )
}
