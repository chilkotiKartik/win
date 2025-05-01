"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Trophy, Users } from "lucide-react"

interface HackathonCardProps {
  hackathon: {
    title: string
    date: string
    participants: number
    prizes: string
    tags: string[]
  }
}

export function HackathonCard({ hackathon }: HackathonCardProps) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }} className="cursor-pointer">
      <Card className="border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-medium text-lg">{hackathon.title}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{hackathon.date}</span>
              </div>
            </div>
            <Button
              size="sm"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              Join
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {hackathon.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="bg-black/30">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 text-sm">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>{hackathon.participants} Participants</span>
            </div>
            <div className="flex items-center gap-1">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <span>{hackathon.prizes}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
