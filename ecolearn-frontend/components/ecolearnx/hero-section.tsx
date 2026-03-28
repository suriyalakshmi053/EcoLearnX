"use client"

import { Sparkles, ArrowRight, Trophy, Users, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-amber-500/30 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300 font-medium">
              Gamified Environmental Learning Platform
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Learn.
            </span>{" "}
            <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
              Act.
            </span>{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
              Earn.
            </span>{" "}
            <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
              Sustain.
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            Transform your environmental knowledge into real-world impact. Complete eco actions,
            earn points, level up, and watch your virtual ecosystem thrive.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white border-0 shadow-xl shadow-purple-500/30 px-8 py-6 text-lg"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-purple-500/50 text-foreground hover:bg-purple-500/10 px-8 py-6 text-lg"
            >
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/30 to-indigo-600/30 border border-purple-500/30 mb-3">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">10K+</div>
              <div className="text-sm text-foreground/60">Active Students</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600/30 to-yellow-600/30 border border-amber-500/30 mb-3">
                <Trophy className="w-6 h-6 text-amber-400" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">50K+</div>
              <div className="text-sm text-foreground/60">Actions Completed</div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-green-600/30 to-emerald-600/30 border border-green-500/30 mb-3">
                <Leaf className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">100+</div>
              <div className="text-sm text-foreground/60">Trees Planted</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
