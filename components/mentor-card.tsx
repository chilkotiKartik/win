"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GraduationCap, Star, Users } from "lucide-react"

interface MentorCardProps {
  mentor: {
    name: string
    role: string
    expertise: string[]
    rating: number
    students: number
    avatarSrc: string
  }
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="cursor-pointer">
      <Card className="border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="h-16 w-16 border-2 border-purple-500/30">
              <AvatarImage src={mentor.avatarSrc || "/placeholder.svg"} />
              <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium text-lg">{mentor.name}</h3>
              <p className="text-sm text-muted-foreground">{mentor.role}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center">
                  <Star className="h-3.5 w-3.5 text-yellow-500" />
                  <span className="text-sm ml-1">{mentor.rating}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-sm ml-1">{mentor.students} students</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {mentor.expertise.map((skill, index) => (
              <Badge key={index} variant="outline" className="bg-black/30">
                {skill}
              </Badge>
            ))}
          </div>

          <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2">
            <GraduationCap className="h-4 w-4" />
            Connect
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
