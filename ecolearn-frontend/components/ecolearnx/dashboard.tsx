"use client"

import { Trophy, Star, Award, CheckCircle2, Medal, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { UserData } from "@/app/page"

interface DashboardProps {
  userData: UserData
}

const stats = [
  {
    key: "ecoScore",
    label: "EcoScore",
    icon: Star,
    gradient: "from-amber-500 to-yellow-500",
    bgGradient: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400",
  },
  {
    key: "level",
    label: "Level",
    icon: TrendingUp,
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-500/20 to-violet-500/20",
    iconColor: "text-purple-400",
  },
  {
    key: "badge",
    label: "Badge",
    icon: Award,
    gradient: "from-indigo-500 to-blue-500",
    bgGradient: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400",
  },
  {
    key: "completedTasks",
    label: "Completed Tasks",
    icon: CheckCircle2,
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    key: "rank",
    label: "Current Rank",
    icon: Medal,
    gradient: "from-rose-500 to-pink-500",
    bgGradient: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-400",
  },
]

export function Dashboard({ userData }: DashboardProps) {
  return (
    <section id="dashboard" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/30 mb-4">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-foreground/80">Your Progress</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
            Student Dashboard
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const value = userData[stat.key as keyof UserData]

            return (
              <Card
                key={stat.key}
                className="glass-card border-purple-500/20 overflow-hidden group hover:border-purple-500/40 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bgGradient} border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>

                  {/* Value */}
                  <div
                    className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}
                  >
                    {stat.key === "rank" ? `#${value}` : value}
                  </div>

                  {/* Label */}
                  <div className="text-sm text-foreground/60">{stat.label}</div>

                  {/* Decorative gradient line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-50 group-hover:opacity-100 transition-opacity`}
                  />
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
