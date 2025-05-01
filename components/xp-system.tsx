"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Award,
  BookOpen,
  Brain,
  Code,
  Flame,
  GitPullRequest,
  Layers,
  LightbulbIcon,
  Share2,
  Star,
  Trophy,
  Users,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Mock achievements data
const mockAchievements = [
  {
    id: "a1",
    title: "First Contribution",
    description: "Made your first contribution to an open-source project",
    icon: GitPullRequest,
    xp: 100,
    completed: true,
    date: "March 15, 2025",
  },
  {
    id: "a2",
    title: "Bug Hunter",
    description: "Fixed 10 bugs in open-source projects",
    icon: Code,
    xp: 250,
    completed: true,
    date: "April 2, 2025",
  },
  {
    id: "a3",
    title: "Team Player",
    description: "Collaborated with 5 different developers",
    icon: Users,
    xp: 200,
    completed: true,
    date: "April 10, 2025",
  },
  {
    id: "a4",
    title: "Documentation Hero",
    description: "Improved documentation in 3 projects",
    icon: BookOpen,
    xp: 150,
    completed: false,
    progress: 67,
  },
  {
    id: "a5",
    title: "Hackathon Champion",
    description: "Won a hackathon with your team",
    icon: Trophy,
    xp: 500,
    completed: false,
    progress: 0,
  },
  {
    id: "a6",
    title: "Mentor",
    description: "Helped 3 new developers with their first contributions",
    icon: LightbulbIcon,
    xp: 300,
    completed: false,
    progress: 33,
  },
]

// Mock skills data
const mockSkills = [
  {
    id: "s1",
    name: "React",
    level: 4,
    maxLevel: 5,
    xp: 850,
    nextLevelXp: 1000,
    category: "frontend",
  },
  {
    id: "s2",
    name: "TypeScript",
    level: 3,
    maxLevel: 5,
    xp: 620,
    nextLevelXp: 750,
    category: "frontend",
  },
  {
    id: "s3",
    name: "Node.js",
    level: 3,
    maxLevel: 5,
    xp: 580,
    nextLevelXp: 750,
    category: "backend",
  },
  {
    id: "s4",
    name: "Python",
    level: 2,
    maxLevel: 5,
    xp: 320,
    nextLevelXp: 500,
    category: "backend",
  },
  {
    id: "s5",
    name: "UI/UX Design",
    level: 2,
    maxLevel: 5,
    xp: 280,
    nextLevelXp: 500,
    category: "design",
  },
  {
    id: "s6",
    name: "DevOps",
    level: 1,
    maxLevel: 5,
    xp: 120,
    nextLevelXp: 250,
    category: "devops",
  },
]

// Mock badges data
const mockBadges = [
  {
    id: "b1",
    name: "Frontend Wizard",
    description: "Mastered frontend development skills",
    icon: Layers,
    rarity: "Rare",
    earned: true,
    date: "April 5, 2025",
  },
  {
    id: "b2",
    name: "Bug Squasher",
    description: "Fixed 25 bugs across multiple projects",
    icon: Code,
    rarity: "Uncommon",
    earned: true,
    date: "March 28, 2025",
  },
  {
    id: "b3",
    name: "Team Leader",
    description: "Led a team of 5+ developers on a project",
    icon: Users,
    rarity: "Epic",
    earned: false,
    progress: 60,
  },
  {
    id: "b4",
    name: "AI Pioneer",
    description: "Contributed to 3 AI/ML projects",
    icon: Brain,
    rarity: "Rare",
    earned: false,
    progress: 33,
  },
  {
    id: "b5",
    name: "Hackathon Hero",
    description: "Won 3 hackathons",
    icon: Trophy,
    rarity: "Legendary",
    earned: false,
    progress: 0,
  },
  {
    id: "b6",
    name: "Open Source Advocate",
    description: "Made 50+ contributions to open-source projects",
    icon: GitPullRequest,
    rarity: "Epic",
    earned: false,
    progress: 72,
  },
]

interface XPSystemProps {
  className?: string
}

export function XPSystem({ className }: XPSystemProps) {
  const [activeTab, setActiveTab] = useState("achievements")
  const { toast } = useToast()

  // Calculate total XP
  const totalXP = mockAchievements.filter((a) => a.completed).reduce((sum, a) => sum + a.xp, 0)
  const currentLevel = Math.floor(totalXP / 500) + 1
  const nextLevelXP = currentLevel * 500
  const currentLevelXP = totalXP % 500
  const levelProgress = (currentLevelXP / 500) * 100

  const handleShareAchievement = (achievementId: string) => {
    const achievement = mockAchievements.find((a) => a.id === achievementId)
    if (achievement) {
      toast({
        title: "Achievement Shared",
        description: `You've shared your "${achievement.title}" achievement with your network!`,
        variant: "success",
      })
    }
  }

  const handleClaimReward = (badgeId: string) => {
    const badge = mockBadges.find((b) => b.id === badgeId)
    if (badge && badge.earned) {
      toast({
        title: "Reward Claimed",
        description: `You've claimed the reward for your "${badge.name}" badge!`,
        variant: "success",
      })
    }
  }

  return (
    <div className={cn("space-y-6", className)} id="xp-system">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">XP & Gamification</h2>
          <p className="text-muted-foreground">Track your progress, earn achievements, and level up your skills</p>
        </div>
      </div>

      {/* Level Progress Card */}
      <Card className="border-border/50 bg-black/20 backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 animate-pulse" />
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl">Level {currentLevel}</CardTitle>
              <CardDescription>Web Development Wizard</CardDescription>
            </div>
            <div className="flex items-center gap-2 bg-black/30 rounded-full px-3 py-1">
              <Flame className="h-5 w-5 text-orange-500" />
              <span className="font-medium">5 Day Streak</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>{totalXP} XP Total</span>
            <span>
              {nextLevelXP - currentLevelXP} XP needed for Level {currentLevel + 1}
            </span>
          </div>
          <Progress value={levelProgress} className="h-2 bg-purple-950" />
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xs">
                {currentLevel}
              </div>
              <span className="text-sm text-muted-foreground">Current</span>
            </div>
            <div className="flex-1 mx-4">
              <div className="h-0.5 w-full bg-border relative">
                <div
                  className="absolute -top-1.5 h-3 w-3 rounded-full bg-purple-500"
                  style={{ left: `${levelProgress}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-black/30 border border-purple-500/30 flex items-center justify-center text-white font-bold text-xs">
                {currentLevel + 1}
              </div>
              <span className="text-sm text-muted-foreground">Next</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Achievements, Skills, and Badges */}
      <Tabs defaultValue="achievements" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="achievements" className="data-[state=active]:bg-purple-600">
            <Trophy className="h-4 w-4 mr-1" />
            Achievements
          </TabsTrigger>
          <TabsTrigger value="skills" className="data-[state=active]:bg-purple-600">
            <Code className="h-4 w-4 mr-1" />
            Skills
          </TabsTrigger>
          <TabsTrigger value="badges" className="data-[state=active]:bg-purple-600">
            <Award className="h-4 w-4 mr-1" />
            Badges
          </TabsTrigger>
        </TabsList>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "h-full border-border/50 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300",
                    achievement.completed ? "bg-black/20" : "bg-black/10",
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "h-10 w-10 rounded-lg flex items-center justify-center",
                            achievement.completed
                              ? "bg-gradient-to-r from-purple-600 to-pink-600"
                              : "bg-black/30 border border-purple-500/30",
                          )}
                        >
                          <achievement.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                      </div>
                      <Badge
                        className={cn(
                          achievement.completed
                            ? "bg-green-600"
                            : "bg-black/30 border border-purple-500/30 text-muted-foreground",
                        )}
                      >
                        {achievement.completed ? "Completed" : "In Progress"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!achievement.completed && achievement.progress !== undefined && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-1.5 bg-purple-950" />
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 bg-black/30 rounded-full px-3 py-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium">{achievement.xp} XP</span>
                      </div>
                      {achievement.completed && (
                        <div className="text-sm text-muted-foreground">Earned on {achievement.date}</div>
                      )}
                    </div>
                  </CardContent>
                  {achievement.completed && (
                    <CardFooter className="border-t border-border/50 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                        onClick={() => handleShareAchievement(achievement.id)}
                      >
                        <Share2 className="h-4 w-4" />
                        Share Achievement
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <Badge
                        className={cn(
                          "bg-gradient-to-r",
                          skill.level >= 4
                            ? "from-purple-600 to-pink-600"
                            : skill.level >= 3
                              ? "from-blue-600 to-cyan-600"
                              : skill.level >= 2
                                ? "from-green-600 to-emerald-600"
                                : "from-orange-600 to-amber-600",
                        )}
                      >
                        Level {skill.level}
                      </Badge>
                    </div>
                    <CardDescription>
                      {skill.category.charAt(0).toUpperCase() + skill.category.slice(1)} Development
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-center">
                      <div className="relative h-24 w-24">
                        <div className="absolute inset-0 rounded-full bg-black/30" />
                        <svg className="h-24 w-24" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="rgba(139, 92, 246, 0.2)"
                            strokeWidth="10"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="url(#skillGradient)"
                            strokeWidth="10"
                            strokeDasharray="282.7"
                            strokeDashoffset={282.7 - (282.7 * skill.xp) / skill.nextLevelXp}
                            transform="rotate(-90 50 50)"
                          />
                          <defs>
                            <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#8B5CF6" />
                              <stop offset="100%" stopColor="#EC4899" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                          <span className="text-2xl font-bold">{skill.level}</span>
                          <span className="text-xs text-muted-foreground">/{skill.maxLevel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>XP Progress</span>
                        <span>
                          {skill.xp}/{skill.nextLevelXp}
                        </span>
                      </div>
                      <Progress value={(skill.xp / skill.nextLevelXp) * 100} className="h-1.5 bg-purple-950" />
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                      {skill.nextLevelXp - skill.xp} XP needed for Level {skill.level + 1}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Badges Tab */}
        <TabsContent value="badges" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockBadges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "h-full border-border/50 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300",
                    badge.earned ? "bg-black/20" : "bg-black/10",
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "h-10 w-10 rounded-lg flex items-center justify-center",
                            badge.earned
                              ? badge.rarity === "Legendary"
                                ? "bg-gradient-to-r from-yellow-500 to-amber-500"
                                : badge.rarity === "Epic"
                                  ? "bg-gradient-to-r from-purple-600 to-pink-600"
                                  : badge.rarity === "Rare"
                                    ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                                    : "bg-gradient-to-r from-green-600 to-emerald-600"
                              : "bg-black/30 border border-purple-500/30",
                          )}
                        >
                          <badge.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{badge.name}</CardTitle>
                          <CardDescription>{badge.description}</CardDescription>
                        </div>
                      </div>
                      <Badge
                        className={cn(
                          badge.rarity === "Legendary"
                            ? "bg-gradient-to-r from-yellow-500 to-amber-500"
                            : badge.rarity === "Epic"
                              ? "bg-gradient-to-r from-purple-600 to-pink-600"
                              : badge.rarity === "Rare"
                                ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                                : "bg-gradient-to-r from-green-600 to-emerald-600",
                          !badge.earned && "opacity-50",
                        )}
                      >
                        {badge.rarity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!badge.earned && badge.progress !== undefined && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{badge.progress}%</span>
                        </div>
                        <Progress value={badge.progress} className="h-1.5 bg-purple-950" />
                      </div>
                    )}

                    {badge.earned && (
                      <div className="text-center text-sm text-muted-foreground">Earned on {badge.date}</div>
                    )}
                  </CardContent>
                  {badge.earned && (
                    <CardFooter className="border-t border-border/50 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                        onClick={() => handleClaimReward(badge.id)}
                      >
                        <Award className="h-4 w-4" />
                        Claim Reward
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
