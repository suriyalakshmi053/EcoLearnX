"use client"

import { Trophy, Medal, Crown, Star, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { LeaderboardUser } from "@/app/page"

interface LeaderboardProps {
  users: LeaderboardUser[]
  currentUser: string
}

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return {
        bg: "from-amber-500/20 to-yellow-500/20",
        border: "border-amber-500/50",
        icon: Crown,
        iconColor: "text-amber-400",
        badge: "bg-gradient-to-r from-amber-500 to-yellow-500",
      }
    case 2:
      return {
        bg: "from-slate-400/20 to-gray-400/20",
        border: "border-slate-400/50",
        icon: Medal,
        iconColor: "text-slate-300",
        badge: "bg-gradient-to-r from-slate-400 to-gray-400",
      }
    case 3:
      return {
        bg: "from-orange-700/20 to-amber-700/20",
        border: "border-orange-700/50",
        icon: Medal,
        iconColor: "text-orange-600",
        badge: "bg-gradient-to-r from-orange-700 to-amber-700",
      }
    default:
      return {
        bg: "from-purple-500/10 to-indigo-500/10",
        border: "border-purple-500/20",
        icon: Star,
        iconColor: "text-purple-400",
        badge: "bg-gradient-to-r from-purple-500 to-indigo-500",
      }
  }
}

export function Leaderboard({ users, currentUser }: LeaderboardProps) {
  const top3 = users.slice(0, 3)
  const rest = users.slice(3)

  return (
    <section id="leaderboard" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-amber-500/30 mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-foreground/80">Top Performers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Leaderboard
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            See how you rank against other eco warriors
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="flex flex-col sm:flex-row items-end justify-center gap-4 mb-12">
          {/* 2nd Place */}
          {top3[1] && (
            <div className="order-1 sm:order-1 w-full sm:w-64">
              <Card className={`glass-card border ${getRankStyle(2).border} overflow-hidden`}>
                <CardContent className="p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-400/30 to-gray-400/30 flex items-center justify-center text-2xl font-bold text-foreground">
                      {top3[1].avatar}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-slate-400 to-gray-400 flex items-center justify-center text-sm font-bold text-white">
                      2
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{top3[1].name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 font-bold">{top3[1].score}</span>
                    <span className="text-foreground/60 text-sm">pts</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-slate-500/20 to-gray-500/20 text-foreground/80">
                    {top3[1].badge}
                  </span>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 1st Place */}
          {top3[0] && (
            <div className="order-0 sm:order-2 w-full sm:w-72">
              <Card className={`glass-card border ${getRankStyle(1).border} overflow-hidden animate-pulse-glow`}>
                <CardContent className="p-8 text-center">
                  <Crown className="w-8 h-8 text-amber-400 mx-auto mb-4" />
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500/30 to-yellow-500/30 flex items-center justify-center text-3xl font-bold text-foreground border-2 border-amber-500/50">
                      {top3[0].avatar}
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 flex items-center justify-center text-lg font-bold text-white">
                      1
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{top3[0].name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <Star className="w-5 h-5 text-amber-400" />
                    <span className="text-2xl text-amber-400 font-bold">{top3[0].score}</span>
                    <span className="text-foreground/60">pts</span>
                  </div>
                  <span className="px-4 py-1.5 rounded-full text-sm bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 font-medium">
                    {top3[0].badge}
                  </span>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {top3[0].actions.map((action) => (
                      <span
                        key={action}
                        className="px-2 py-1 rounded-full text-xs glass-card border border-purple-500/20 text-foreground/70"
                      >
                        {action}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 3rd Place */}
          {top3[2] && (
            <div className="order-2 sm:order-3 w-full sm:w-64">
              <Card className={`glass-card border ${getRankStyle(3).border} overflow-hidden`}>
                <CardContent className="p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-700/30 to-amber-700/30 flex items-center justify-center text-2xl font-bold text-foreground">
                      {top3[2].avatar}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-orange-700 to-amber-700 flex items-center justify-center text-sm font-bold text-white">
                      3
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{top3[2].name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 font-bold">{top3[2].score}</span>
                    <span className="text-foreground/60 text-sm">pts</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-gradient-to-r from-orange-700/20 to-amber-700/20 text-foreground/80">
                    {top3[2].badge}
                  </span>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Rest of Leaderboard */}
        {rest.length > 0 && (
          <Card className="glass-card border-purple-500/20 max-w-2xl mx-auto">
            <CardContent className="p-6">
              <div className="space-y-3">
                {rest.map((user, index) => {
                  const rank = index + 4
                  const isCurrentUser = user.name === currentUser

                  return (
                    <div
                      key={user.id}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                        isCurrentUser
                          ? "bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/50"
                          : "glass-card border border-purple-500/20 hover:border-purple-500/40"
                      }`}
                    >
                      {/* Rank */}
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center text-lg font-bold text-foreground">
                        {rank}
                      </div>

                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/30 to-indigo-500/30 flex items-center justify-center text-xl font-bold text-foreground">
                        {user.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground">{user.name}</span>
                          {isCurrentUser && (
                            <span className="px-2 py-0.5 rounded-full text-xs bg-purple-500/30 text-purple-300">
                              You
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-foreground/60">{user.badge}</span>
                      </div>

                      {/* Score */}
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400" />
                        <span className="font-bold text-amber-400">{user.score}</span>
                      </div>

                      {/* Trend */}
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
