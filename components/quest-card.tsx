"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface QuestCardProps {
  quest: {
    title: string
    description: string
    xp: number
    difficulty: string
    progress: number
    icon: LucideIcon
  }
}

export function QuestCard({ quest }: QuestCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-500/20 text-green-500 border-green-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500/30"
      case "hard":
        return "bg-red-500/20 text-red-500 border-red-500/30"
      default:
        return "bg-blue-500/20 text-blue-500 border-blue-500/30"
    }
  }

  const Icon = quest.icon

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <Card className="border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shrink-0">
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium truncate">{quest.title}</h3>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="h-3.5 w-3.5 text-yellow-500" />
                  <span className="text-sm">{quest.xp} XP</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{quest.description}</p>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className={`text-xs ${getDifficultyColor(quest.difficulty)}`}>
                  {quest.difficulty}
                </Badge>
                <Button size="sm" variant="ghost" className="h-6 px-2 text-xs gap-1">
                  Continue
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <Progress value={quest.progress} className="h-1.5 bg-purple-950" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
