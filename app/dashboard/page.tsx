"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Award, Calendar, Code, Flame, GitPullRequest, Globe, Rocket, Star, Trophy, Users } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ProjectCard } from "@/components/project-card"
import { QuestCard } from "@/components/quest-card"
import { HackathonCard } from "@/components/hackathon-card"
import { useUser } from "@/components/user-provider"
import { useRouter } from "next/navigation"
import { AvatarCustomizer } from "@/components/avatar-customizer"
import { useToast } from "@/components/ui/use-toast"
import { NotificationSystem } from "@/components/notification-system"
import { EnhancedSmartGuide } from "@/components/enhanced-smart-guide"

export default function Dashboard() {
  const [mounted, setMounted] = useState(false)
  const [showAvatarCustomizer, setShowAvatarCustomizer] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [notifications, setNotifications] = useState<any[]>([])
  const { user } = useUser()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)

    if (mounted && !user) {
      router.push("/")
    }
  }, [mounted, router, user])

  // Simulate receiving a notification when joining a project
  useEffect(() => {
    if (mounted && user) {
      // Check if this is the first time loading the dashboard
      const isFirstVisit = !localStorage.getItem("dashboardVisited")

      if (isFirstVisit) {
        // Show welcome notification
        setTimeout(() => {
          toast({
            title: "Welcome to Your Dashboard!",
            description: "This is your personal space to track projects, XP, and achievements.",
            variant: "success",
          })

          // Show guide after a short delay
          setTimeout(() => {
            setShowGuide(true)
          }, 2000)
        }, 1000)

        localStorage.setItem("dashboardVisited", "true")
      }
    }
  }, [mounted, user, toast])

  if (!mounted || !user) return null

  const handleCustomizeAvatar = () => {
    setShowAvatarCustomizer(true)
  }

  const handleAvatarSave = () => {
    setShowAvatarCustomizer(false)
    toast({
      title: "Avatar Updated",
      description: "Your avatar has been successfully updated!",
      variant: "success",
    })
  }

  const handleJoinProject = (project: any) => {
    toast({
      title: "Project Joined",
      description: `You've successfully joined the ${project.title} project!`,
      variant: "success",
    })
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Smart Guide */}
      {showGuide && (
        <EnhancedSmartGuide onComplete={() => setShowGuide(false)} initialUserType="developer" userName={user.name} />
      )}

      {/* Notification System */}
      <div className="fixed top-4 right-4 z-50">
        <NotificationSystem />
      </div>

      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">Your collaboration journey continues</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span className="font-medium">5 Day Streak</span>
          </div>
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Daily Quest
          </Button>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {[
          { title: "XP Earned", value: "2,450", icon: Star, color: "text-yellow-500" },
          { title: "Contributions", value: "47", icon: GitPullRequest, color: "text-blue-500" },
          { title: "Quests Completed", value: "12", icon: Trophy, color: "text-purple-500" },
          { title: "Team Rank", value: "#24", icon: Award, color: "text-pink-500" },
        ].map((stat, index) => (
          <Card key={index} className="border-border/50 bg-black/20 backdrop-blur-sm">
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={`h-12 w-12 rounded-full bg-black/30 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Level Progress */}
          <Card className="border-border/50 bg-black/20 backdrop-blur-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 animate-pulse" />
            <CardHeader>
              <CardTitle>Level Progress</CardTitle>
              <CardDescription>Level 24 - Web Development Wizard</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>2,450 XP</span>
                  <span>3,000 XP needed for Level 25</span>
                </div>
                <Progress value={82} className="h-2 bg-purple-950" />
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xs">
                      24
                    </div>
                    <span className="text-sm text-muted-foreground">Current</span>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="h-0.5 w-full bg-border relative">
                      <div className="absolute -top-1.5 left-[82%] h-3 w-3 rounded-full bg-purple-500" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-black/30 border border-purple-500/30 flex items-center justify-center text-white font-bold text-xs">
                      25
                    </div>
                    <span className="text-sm text-muted-foreground">Next</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Projects */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Active Projects</h2>
              <Button variant="ghost" size="sm" className="gap-2">
                <Globe className="h-4 w-4" />
                View All
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: "AI Co-Pilot Builder",
                  description: "Create your own AI assistant with custom capabilities",
                  tags: ["AI/ML", "JavaScript", "Python"],
                  contributors: 24,
                  xp: 1250,
                  progress: 68,
                },
                {
                  title: "VS Code Clone",
                  description: "Open-source code editor with collaborative features",
                  tags: ["TypeScript", "React", "Electron"],
                  contributors: 42,
                  xp: 2100,
                  progress: 75,
                },
              ].map((project, index) => (
                <ProjectCard key={index} project={project} onJoin={() => handleJoinProject(project)} />
              ))}
            </div>
          </div>

          {/* Upcoming Hackathons */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Upcoming Hackathons</h2>
              <Button variant="ghost" size="sm" className="gap-2">
                <Rocket className="h-4 w-4" />
                View All
              </Button>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "AI for Good Hackathon",
                  date: "May 15-17, 2025",
                  participants: 320,
                  prizes: "$10,000",
                  tags: ["AI/ML", "Social Impact"],
                },
                {
                  title: "Web3 Innovation Challenge",
                  date: "June 5-7, 2025",
                  participants: 240,
                  prizes: "$15,000",
                  tags: ["Blockchain", "DeFi", "NFT"],
                },
              ].map((hackathon, index) => (
                <HackathonCard key={index} hackathon={hackathon} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-8"
        >
          {/* Profile Card */}
          <Card className="border-border/50 bg-black/20 backdrop-blur-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-purple-600 to-pink-600" />
            <div className="px-6 pb-6">
              <div className="flex justify-center -mt-12">
                <Avatar className="h-24 w-24 border-4 border-background">
                  <AvatarImage src={user.avatar || "/placeholder.svg?height=96&width=96"} />
                  <AvatarFallback className="bg-purple-600 text-xl">
                    {user.name.charAt(0)}
                    {user.name.split(" ")[1]?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="text-center mt-2">
                <h3 className="text-xl font-bold">{user.name}</h3>
                <p className="text-sm text-muted-foreground">Web Development Wizard</p>
                <div className="flex justify-center gap-2 mt-2">
                  <div className="bg-black/30 rounded-full px-3 py-1 text-xs">Level 24</div>
                  <div className="bg-black/30 rounded-full px-3 py-1 text-xs flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-500" />
                    2,450 XP
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="bg-black/30 rounded-lg p-2">
                  <p className="text-lg font-bold">47</p>
                  <p className="text-xs text-muted-foreground">Contributions</p>
                </div>
                <div className="bg-black/30 rounded-lg p-2">
                  <p className="text-lg font-bold">12</p>
                  <p className="text-xs text-muted-foreground">Quests</p>
                </div>
                <div className="bg-black/30 rounded-lg p-2">
                  <p className="text-lg font-bold">5</p>
                  <p className="text-xs text-muted-foreground">Projects</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" className="w-full">
                  View Profile
                </Button>
                <Button variant="outline" size="icon" onClick={handleCustomizeAvatar}>
                  <Users className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Active Quests */}
          <div>
            <h2 className="text-xl font-bold mb-4">Active Quests</h2>
            <div className="space-y-4">
              {[
                {
                  title: "Fix a Bug",
                  description: "Find and fix a bug in the AI Co-Pilot project",
                  xp: 150,
                  difficulty: "Medium",
                  progress: 60,
                  icon: Code,
                },
                {
                  title: "Write Documentation",
                  description: "Create documentation for the VS Code Clone project",
                  xp: 100,
                  difficulty: "Easy",
                  progress: 30,
                  icon: Code,
                },
                {
                  title: "Team Collaboration",
                  description: "Participate in a team code review session",
                  xp: 200,
                  difficulty: "Hard",
                  progress: 10,
                  icon: Users,
                },
              ].map((quest, index) => (
                <QuestCard key={index} quest={quest} />
              ))}
            </div>
            <Button variant="ghost" size="sm" className="w-full mt-4">
              View All Quests
            </Button>
          </div>

          {/* Team Suggestions */}
          <Card className="border-border/50 bg-black/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Team Suggestions</CardTitle>
              <CardDescription>Find your perfect collaboration match</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Sarah Chen", role: "UI/UX Designer", match: 95 },
                { name: "Mike Johnson", role: "Backend Developer", match: 87 },
                { name: "Priya Sharma", role: "Data Scientist", match: 82 },
              ].map((teammate, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${teammate.name.charAt(0)}`} />
                      <AvatarFallback>{teammate.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{teammate.name}</p>
                      <p className="text-xs text-muted-foreground">{teammate.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium text-purple-500">{teammate.match}%</div>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Users className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-2">
                Find More Teammates
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Avatar Customizer Modal */}
      <AvatarCustomizer
        open={showAvatarCustomizer}
        onClose={() => setShowAvatarCustomizer(false)}
        onSave={handleAvatarSave}
      />
    </div>
  )
}
