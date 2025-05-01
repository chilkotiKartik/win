"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, GitPullRequest, Users } from "lucide-react"
import { motion } from "framer-motion"

interface ProjectCardProps {
  project: {
    title: string
    description: string
    tags: string[]
    contributors: number
    xp: number
    progress: number
  }
  onJoin?: () => void
}

export function ProjectCard({ project, onJoin }: ProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Card className="h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
        <CardHeader>
          <CardTitle className="text-xl">{project.title}</CardTitle>
          <p className="text-muted-foreground">{project.description}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="bg-black/30">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5 bg-purple-950" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-black/30 rounded-lg p-2">
              <p className="text-lg font-bold">{project.contributors}</p>
              <p className="text-xs text-muted-foreground">Contributors</p>
            </div>
            <div className="bg-black/30 rounded-lg p-2">
              <p className="text-lg font-bold">{project.xp}</p>
              <p className="text-xs text-muted-foreground">XP Reward</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t border-border/50 pt-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{project.contributors}</span>
            </div>
            <div className="flex items-center gap-1">
              <GitPullRequest className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">24</span>
            </div>
          </div>
          <Button
            size="sm"
            className="gap-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            onClick={onJoin}
          >
            Join
            <ArrowRight className="h-3 w-3" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
