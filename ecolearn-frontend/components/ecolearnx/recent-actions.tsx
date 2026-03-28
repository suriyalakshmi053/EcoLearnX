"use client"

import { Activity, Clock, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { RecentAction } from "@/app/page"

interface RecentActionsProps {
  actions: RecentAction[]
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 60) return "Just now"
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}

export function RecentActions({ actions }: RecentActionsProps) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-green-500/30 mb-4">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-sm text-foreground/80">Live Activity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-4">
            Recent Eco Actions
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            See what the community is doing to make a difference
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="glass-card border-purple-500/20 overflow-hidden">
            <CardContent className="p-6">
              {/* Live indicator */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-foreground/60">Live Feed</span>
              </div>

              <div className="space-y-4">
                {actions.map((action, index) => (
                  <div
                    key={action.id}
                    className="flex items-start gap-4 p-4 rounded-xl glass-card border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-indigo-500/30 flex items-center justify-center text-lg font-bold text-foreground flex-shrink-0">
                      {action.user[0]}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground">
                        <span className="font-semibold text-purple-400">{action.user}</span>{" "}
                        <span className="text-foreground/80">{action.action}</span>
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1 text-xs text-foreground/50">
                          <Clock className="w-3 h-3" />
                          {formatTimeAgo(action.timestamp)}
                        </div>
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          <span className="text-xs text-amber-400 font-medium">
                            +{action.points} pts
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All */}
              <div className="mt-6 text-center">
                <button className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                  View all activity →
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
