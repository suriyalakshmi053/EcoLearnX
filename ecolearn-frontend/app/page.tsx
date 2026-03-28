"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/ecolearnx/navbar"
import { HeroSection } from "@/components/ecolearnx/hero-section"
import { Dashboard } from "@/components/ecolearnx/dashboard"
import { LearningModules } from "@/components/ecolearnx/learning-modules"
import { EcoActionUpload } from "@/components/ecolearnx/eco-action-upload"
import { Gamification } from "@/components/ecolearnx/gamification"
import { Leaderboard } from "@/components/ecolearnx/leaderboard"
import { RecentActions } from "@/components/ecolearnx/recent-actions"
import { VirtualEnvironment } from "@/components/ecolearnx/virtual-environment"
import { Workflow } from "@/components/ecolearnx/workflow"
import { Footer } from "@/components/ecolearnx/footer"

export interface UserData {
  ecoScore: number
  level: number
  badge: string
  completedTasks: number
  rank: number
}

export interface LeaderboardUser {
  id: number
  name: string
  score: number
  badge: string
  actions: string[]
  avatar: string
  rank?: number
}

export interface RecentAction {
  id: number
  user: string
  action: string
  points: number
  timestamp: Date
}

const POINT_VALUES: Record<string, number> = {
  "Tree Planting": 50,
  "Waste Segregation": 30,
  "Water Saving": 20,
  "Plastic-Free Day": 25,
  "Community Clean-Up": 40,
  "Reusable Bottle Usage": 10,
}

const getBadgeAndLevel = (score: number): { level: number; badge: string } => {
  if (score >= 150) return { level: 4, badge: "Earth Champion" }
  if (score >= 100) return { level: 3, badge: "Green Warrior" }
  if (score >= 50) return { level: 2, badge: "Eco Starter" }
  return { level: 1, badge: "Beginner" }
}

export default function EcoLearnX() {
  const [userData, setUserData] = useState<UserData>({
    ecoScore: 0,
    level: 1,
    badge: "Beginner",
    completedTasks: 0,
    rank: 4,
  })

  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([
    {
      id: 1,
      name: "Asha",
      score: 150,
      badge: "Earth Champion",
      actions: ["Tree Planting", "Community Clean-Up"],
      avatar: "A",
      rank: 1,
    },
    {
      id: 2,
      name: "Rahul",
      score: 120,
      badge: "Green Warrior",
      actions: ["Water Saving", "Waste Segregation"],
      avatar: "R",
      rank: 2,
    },
    {
      id: 3,
      name: "Meena",
      score: 100,
      badge: "Green Warrior",
      actions: ["Plastic-Free Day"],
      avatar: "M",
      rank: 3,
    },
    {
      id: 4,
      name: "You",
      score: 0,
      badge: "Beginner",
      actions: [],
      avatar: "Y",
      rank: 4,
    },
  ])

  const [recentActions, setRecentActions] = useState<RecentAction[]>([
    {
      id: 1,
      user: "Asha",
      action: "uploaded Tree Planting proof",
      points: 50,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: 2,
      user: "Rahul",
      action: "completed Waste Segregation challenge",
      points: 30,
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
    },
    {
      id: 3,
      user: "Meena",
      action: "earned 25 EcoPoints for Plastic-Free Day",
      points: 25,
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
    },
  ])

  const [dailyChallenges, setDailyChallenges] = useState([
    { id: 1, title: "Upload proof of waste segregation", completed: false, points: 30 },
    { id: 2, title: "Save water today", completed: false, points: 20 },
    { id: 3, title: "Plant one sapling", completed: false, points: 50 },
    { id: 4, title: "Avoid single-use plastic", completed: false, points: 25 },
  ])

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/leaderboard")
        const data = await res.json()

        if (!Array.isArray(data)) return

        const backendUsers: LeaderboardUser[] = data.map((user: any, index: number) => ({
          id: Number(user.id),
          name: user.name,
          score: user.ecoScore,
          badge: user.badge,
          actions: [],
          avatar: user.name?.charAt(0)?.toUpperCase() || "U",
          rank: index + 1,
        }))

        const staticUsers = [
          {
            id: 1,
            name: "Asha",
            score: 150,
            badge: "Earth Champion",
            actions: ["Tree Planting", "Community Clean-Up"],
            avatar: "A",
            rank: 1,
          },
          {
            id: 2,
            name: "Rahul",
            score: 120,
            badge: "Green Warrior",
            actions: ["Water Saving", "Waste Segregation"],
            avatar: "R",
            rank: 2,
          },
          {
            id: 3,
            name: "Meena",
            score: 100,
            badge: "Green Warrior",
            actions: ["Plastic-Free Day"],
            avatar: "M",
            rank: 3,
          },
        ]

        const youFromBackend =
          backendUsers.find((u) => u.id === 1) ||
          {
            id: 4,
            name: "You",
            score: 0,
            badge: "Beginner",
            actions: [],
            avatar: "Y",
            rank: 4,
          }

        const merged = [
          ...staticUsers,
          {
            ...youFromBackend,
            name: "You",
            avatar: "Y",
          },
        ]

        merged.sort((a, b) => b.score - a.score)

        const ranked = merged.map((user, index) => ({
          ...user,
          rank: index + 1,
        }))

        setLeaderboard(ranked)

        const currentUser = ranked.find((u) => u.name === "You")
        if (currentUser) {
          const { level } = getBadgeAndLevel(currentUser.score)
          setUserData((prev) => ({
            ...prev,
            ecoScore: currentUser.score,
            badge: currentUser.badge,
            level,
            rank: currentUser.rank || 4,
          }))
        }
      } catch (error) {
        console.error("Error loading leaderboard:", error)
      }
    }

    loadLeaderboard()
  }, [])

  const handleActionSubmit = async (action: string, description: string) => {
    try {
      console.log("FUNCTION WORKING", action, description)
      const res = await fetch("http://localhost:5000/api/tasks/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: "1",
          taskType: action,
          description,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        alert(data.message || "Task submission failed")
        return
      }

      const updatedScore = data.ecoScore
      const updatedBadge = data.badge
      const updatedCompletedTasks = data.completedTasks
      const { level } = getBadgeAndLevel(updatedScore)

      setUserData((prev) => ({
        ...prev,
        ecoScore: updatedScore,
        level,
        badge: updatedBadge,
        completedTasks: updatedCompletedTasks,
      }))

      const newAction: RecentAction = {
        id: Date.now(),
        user: "You",
        action: `completed ${action} challenge`,
        points: POINT_VALUES[action] || 0,
        timestamp: new Date(),
      }

      setRecentActions((prev) => [newAction, ...prev.slice(0, 9)])

      const updatedLeaderboard = leaderboard.map((user) =>
        user.name === "You"
          ? {
              ...user,
              score: updatedScore,
              badge: updatedBadge,
              actions: [...new Set([...user.actions, action])],
            }
          : user
      )

      updatedLeaderboard.sort((a, b) => b.score - a.score)

      const rankedLeaderboard = updatedLeaderboard.map((user, index) => ({
        ...user,
        rank: index + 1,
      }))

      setLeaderboard(rankedLeaderboard)

      const userRank = rankedLeaderboard.findIndex((u) => u.name === "You") + 1

      setUserData((prev) => ({
        ...prev,
        rank: userRank,
      }))

      const challengeMap: Record<string, number> = {
        "Waste Segregation": 1,
        "Water Saving": 2,
        "Tree Planting": 3,
        "Plastic-Free Day": 4,
      }

      const challengeId = challengeMap[action]
      if (challengeId) {
        setDailyChallenges((prev) =>
          prev.map((c) => (c.id === challengeId ? { ...c, completed: true } : c))
        )
      }

      alert(data.message)
    } catch (error) {
      console.error("Error submitting task:", error)
      alert("Backend connection error")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <Dashboard userData={userData} />
        <LearningModules />
        <EcoActionUpload onSubmit={handleActionSubmit} />
        <Gamification userData={userData} dailyChallenges={dailyChallenges} />
        <Leaderboard users={leaderboard} currentUser="You" />
        <RecentActions actions={recentActions} />
        <VirtualEnvironment totalScore={leaderboard.reduce((sum, u) => sum + u.score, 0)} />
        <Workflow />
        <Footer />
      </main>
    </div>
  )
}