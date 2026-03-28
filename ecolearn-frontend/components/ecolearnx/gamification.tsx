"use client"

import { Trophy, Star, Target, Zap, Crown, CheckCircle, Circle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { UserData } from "@/app/page"

interface GamificationProps {
  userData: UserData
  dailyChallenges: Array<{
    id: number
    title: string
    completed: boolean
    points: number
  }>
}

const badges = [
  { name: "First Steps", icon: "🌱", unlocked: true, requirement: "Complete your first action" },
  { name: "Tree Hugger", icon: "🌳", unlocked: true, requirement: "Plant a tree" },
  { name: "Water Guardian", icon: "💧", unlocked: true, requirement: "Save water for 7 days" },
  { name: "Waste Warrior", icon: "♻️", unlocked: false, requirement: "Segregate waste for 30 days" },
  { name: "Eco Hero", icon: "🦸", unlocked: false, requirement: "Reach Level 5" },
  { name: "Earth Champion", icon: "🏆", unlocked: false, requirement: "Top 10 on leaderboard" },
]

const levels = [
  { level: 1, name: "Beginner", minScore: 0, maxScore: 49 },
  { level: 2, name: "Eco Starter", minScore: 50, maxScore: 99 },
  { level: 3, name: "Green Warrior", minScore: 100, maxScore: 149 },
  { level: 4, name: "Earth Champion", minScore: 150, maxScore: 999 },
]

export function Gamification({ userData, dailyChallenges }: GamificationProps) {
  const currentLevel = levels.find((l) => l.level === userData.level) || levels[0]
  const nextLevel = levels.find((l) => l.level === userData.level + 1)
  const progressToNext = nextLevel
    ? ((userData.ecoScore - currentLevel.minScore) / (nextLevel.minScore - currentLevel.minScore)) * 100
    : 100

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-amber-500/30 mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-foreground/80">Gamification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Level Up & Earn Rewards
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Complete challenges, unlock badges, and climb the ranks
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress & Level */}
          <Card className="glass-card border-purple-500/20 lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-semibold text-foreground">Your Progress</h3>
              </div>

              {/* Current Level Badge */}
              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600/30 to-indigo-600/30 border-4 border-purple-500/50 flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                  <Crown className="w-12 h-12 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">Level {userData.level}</div>
                <div className="text-foreground/60">{currentLevel.name}</div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground/60">Progress to Level {(userData.level + 1) || '∞'}</span>
                  <span className="text-amber-400 font-medium">{Math.round(progressToNext)}%</span>
                </div>
                <div className="relative h-3 bg-background/50 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${progressToNext}%` }}
                  />
                </div>
                {nextLevel && (
                  <p className="text-xs text-foreground/50 mt-2">
                    {nextLevel.minScore - userData.ecoScore} points to {nextLevel.name}
                  </p>
                )}
              </div>

              {/* Points Earned */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/20">
                <div className="flex items-center justify-between">
                  <span className="text-foreground/80">Total EcoPoints</span>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" />
                    <span className="text-xl font-bold text-amber-400">{userData.ecoScore}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Daily Challenges */}
          <Card className="glass-card border-purple-500/20 lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-foreground">Daily Challenges</h3>
              </div>

              <div className="space-y-4">
                {dailyChallenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      challenge.completed
                        ? "bg-green-500/10 border-green-500/30"
                        : "glass-card border-purple-500/20 hover:border-purple-500/40"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {challenge.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-foreground/40 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p
                          className={`text-sm font-medium ${
                            challenge.completed ? "text-green-400" : "text-foreground"
                          }`}
                        >
                          {challenge.title}
                        </p>
                        <p className="text-xs text-amber-400 mt-1">+{challenge.points} points</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-purple-500/20">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground/60">Daily Progress</span>
                  <span className="text-purple-400 font-medium">
                    {dailyChallenges.filter((c) => c.completed).length}/{dailyChallenges.length}
                  </span>
                </div>
                <Progress
                  value={(dailyChallenges.filter((c) => c.completed).length / dailyChallenges.length) * 100}
                  className="mt-2 bg-background/50"
                />
              </div>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card className="glass-card border-purple-500/20 lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-semibold text-foreground">Badges Unlocked</h3>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.name}
                    className={`relative p-3 rounded-xl text-center transition-all duration-300 ${
                      badge.unlocked
                        ? "bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border border-amber-500/30"
                        : "glass-card border-purple-500/20 opacity-50"
                    }`}
                  >
                    <div className={`text-3xl mb-2 ${badge.unlocked ? "" : "grayscale"}`}>
                      {badge.icon}
                    </div>
                    <p className="text-xs font-medium text-foreground/80 line-clamp-1">{badge.name}</p>
                    {!badge.unlocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl">
                        <span className="text-lg">🔒</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 rounded-xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
                <p className="text-sm text-center text-foreground/70">
                  <span className="text-amber-400 font-semibold">
                    {badges.filter((b) => b.unlocked).length}
                  </span>{" "}
                  of{" "}
                  <span className="text-purple-400 font-semibold">{badges.length}</span> badges
                  unlocked
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
