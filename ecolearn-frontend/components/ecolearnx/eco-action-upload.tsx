"use client"

import { useState } from "react"
import { Upload, Camera, CheckCircle, Sparkles, FileImage } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const ecoActions = [
  { value: "Tree Planting", label: "Tree Planting", points: 50, emoji: "🌳" },
  { value: "Waste Segregation", label: "Waste Segregation", points: 30, emoji: "♻️" },
  { value: "Plastic-Free Day", label: "Plastic-Free Day", points: 25, emoji: "🚫" },
  { value: "Water Saving", label: "Water Saving", points: 20, emoji: "💧" },
  { value: "Community Clean-Up", label: "Community Clean-Up", points: 40, emoji: "🧹" },
  { value: "Reusable Bottle Usage", label: "Reusable Bottle Usage", points: 10, emoji: "🍶" },
]

interface EcoActionUploadProps {
  onSubmit: (action: string, description: string) => void
}

export function EcoActionUpload({ onSubmit }: EcoActionUploadProps) {
  const [selectedAction, setSelectedAction] = useState("")
  const [description, setDescription] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedAction || !description) return

    setIsSubmitting(true)

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const action = ecoActions.find((a) => a.value === selectedAction)
    setEarnedPoints(action?.points || 0)

    onSubmit(selectedAction, description)

    setIsSubmitting(false)
    setShowSuccess(true)

    // Reset after showing success
    setTimeout(() => {
      setShowSuccess(false)
      setSelectedAction("")
      setDescription("")
      setFile(null)
    }, 3000)
  }

  return (
    <section id="actions" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-amber-500/30 mb-4">
            <Upload className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-foreground/80">Submit Your Actions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Eco Action Upload
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Complete eco actions in real life, upload proof, and earn EcoPoints
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="glass-card border-purple-500/20 overflow-hidden">
            <CardContent className="p-8">
              {showSuccess ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Action Submitted!</h3>
                  <p className="text-foreground/60 mb-4">
                    Your eco action has been recorded successfully
                  </p>
                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span className="text-lg font-bold text-amber-400">+{earnedPoints} EcoPoints</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Action Selection */}
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-3">
                      Select Eco Action
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {ecoActions.map((action) => (
                        <button
                          key={action.value}
                          type="button"
                          onClick={() => setSelectedAction(action.value)}
                          className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                            selectedAction === action.value
                              ? "bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border-purple-500/50"
                              : "glass-card border-purple-500/20 hover:border-purple-500/40"
                          }`}
                        >
                          <span className="text-2xl mb-2 block">{action.emoji}</span>
                          <span className="text-sm font-medium text-foreground block mb-1">
                            {action.label}
                          </span>
                          <span className="text-xs text-amber-400">+{action.points} pts</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">
                      Describe Your Action
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Tell us what you did and how it helped the environment..."
                      className="w-full h-32 px-4 py-3 rounded-xl glass-card border border-purple-500/20 bg-transparent text-foreground placeholder:text-foreground/40 focus:border-purple-500/50 focus:outline-none resize-none"
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">
                      Upload Proof (Image/Video)
                    </label>
                    <div
                      className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                        file
                          ? "border-green-500/50 bg-green-500/10"
                          : "border-purple-500/30 hover:border-purple-500/50"
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*,video/*"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {file ? (
                        <div className="flex items-center justify-center gap-3">
                          <FileImage className="w-8 h-8 text-green-400" />
                          <div className="text-left">
                            <p className="text-foreground font-medium">{file.name}</p>
                            <p className="text-sm text-foreground/60">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <Camera className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                          <p className="text-foreground/80 mb-1">
                            Drag & drop or click to upload
                          </p>
                          <p className="text-sm text-foreground/50">
                            Supports images and videos up to 50MB
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={!selectedAction || !description || isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white border-0 shadow-lg shadow-purple-500/25 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </div>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 mr-2" />
                        Submit Eco Action
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
