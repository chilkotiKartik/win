"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Calendar, Code, Filter, Github, Linkedin, Mail, MessageSquare, Star, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Mock teammates data
const mockTeammates = [
  {
    id: "t1",
    name: "Sarah Chen",
    role: "UI/UX Designer",
    skills: ["Figma", "UI Design", "User Research", "Prototyping"],
    experience: "5 years",
    availability: "Evenings & Weekends",
    timezone: "PST",
    matchScore: 95,
    avatar: "/placeholder.svg?height=80&width=80&text=SC",
    github: "sarahchen",
    linkedin: "sarahchen",
    projects: 12,
    contributions: 87,
    bio: "Passionate UI/UX designer with a focus on creating intuitive and accessible interfaces. I love collaborating with developers to bring designs to life.",
  },
  {
    id: "t2",
    name: "Michael Rodriguez",
    role: "Backend Developer",
    skills: ["Node.js", "Python", "MongoDB", "AWS", "Docker"],
    experience: "7 years",
    availability: "Weekends",
    timezone: "EST",
    matchScore: 87,
    avatar: "/placeholder.svg?height=80&width=80&text=MR",
    github: "mrodriguez",
    linkedin: "michaelrodriguez",
    projects: 18,
    contributions: 124,
    bio: "Backend developer specializing in scalable architectures and cloud solutions. I enjoy solving complex problems and mentoring junior developers.",
  },
  {
    id: "t3",
    name: "Priya Sharma",
    role: "Data Scientist",
    skills: ["Python", "TensorFlow", "Data Analysis", "Machine Learning", "Statistics"],
    experience: "4 years",
    availability: "Weekday Evenings",
    timezone: "IST",
    matchScore: 82,
    avatar: "/placeholder.svg?height=80&width=80&text=PS",
    github: "priyasharma",
    linkedin: "priyasharma",
    projects: 9,
    contributions: 65,
    bio: "Data scientist with expertise in machine learning and predictive modeling. I'm passionate about using data to solve real-world problems.",
  },
  {
    id: "t4",
    name: "Alex Johnson",
    role: "Frontend Developer",
    skills: ["React", "TypeScript", "CSS", "Next.js", "Tailwind"],
    experience: "3 years",
    availability: "Flexible",
    timezone: "CST",
    matchScore: 91,
    avatar: "/placeholder.svg?height=80&width=80&text=AJ",
    github: "alexj",
    linkedin: "alexjohnson",
    projects: 15,
    contributions: 93,
    bio: "Frontend developer focused on creating responsive and accessible web applications. I love working with React and exploring new frontend technologies.",
  },
  {
    id: "t5",
    name: "Jamal Williams",
    role: "DevOps Engineer",
    skills: ["Kubernetes", "CI/CD", "AWS", "Terraform", "Docker"],
    experience: "6 years",
    availability: "Weekends",
    timezone: "GMT",
    matchScore: 79,
    avatar: "/placeholder.svg?height=80&width=80&text=JW",
    github: "jamalw",
    linkedin: "jamalwilliams",
    projects: 11,
    contributions: 78,
    bio: "DevOps engineer specializing in infrastructure automation and CI/CD pipelines. I enjoy optimizing deployment processes and improving system reliability.",
  },
  {
    id: "t6",
    name: "Emma Wilson",
    role: "Full-Stack Developer",
    skills: ["JavaScript", "React", "Node.js", "PostgreSQL", "GraphQL"],
    experience: "4 years",
    availability: "Evenings",
    timezone: "EST",
    matchScore: 88,
    avatar: "/placeholder.svg?height=80&width=80&text=EW",
    github: "emmaw",
    linkedin: "emmawilson",
    projects: 14,
    contributions: 102,
    bio: "Full-stack developer with a passion for building end-to-end applications. I enjoy working on all aspects of the development process, from database design to UI implementation.",
  },
]

// Mock hackathon teams data
const mockHackathonTeams = [
  {
    id: "h1",
    name: "CodeCrafters",
    project: "AI-Powered Accessibility Tool",
    members: 3,
    maxMembers: 5,
    skills: ["React", "AI/ML", "Accessibility", "UI/UX"],
    hackathon: "AI for Good Hackathon",
    date: "May 15-17, 2025",
    matchScore: 92,
  },
  {
    id: "h2",
    name: "BlockBuilders",
    project: "Decentralized Identity Verification",
    members: 4,
    maxMembers: 5,
    skills: ["Blockchain", "Solidity", "React", "Node.js"],
    hackathon: "Web3 Innovation Challenge",
    date: "June 5-7, 2025",
    matchScore: 85,
  },
  {
    id: "h3",
    name: "DataVizards",
    project: "Climate Change Visualization Platform",
    members: 2,
    maxMembers: 4,
    skills: ["D3.js", "Data Science", "React", "Python"],
    hackathon: "Climate Tech Hackathon",
    date: "July 10-12, 2025",
    matchScore: 89,
  },
]

interface SmartMatchmakingProps {
  className?: string
}

export function SmartMatchmaking({ className }: SmartMatchmakingProps) {
  const [activeTab, setActiveTab] = useState("teammates")
  const [selectedTeammate, setSelectedTeammate] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const { toast } = useToast()

  const handleConnectTeammate = (teammateId: string) => {
    const teammate = mockTeammates.find((t) => t.id === teammateId)
    if (teammate) {
      toast({
        title: "Connection Request Sent",
        description: `You've sent a connection request to ${teammate.name}!`,
        variant: "success",
      })
    }
  }

  const handleJoinTeam = (teamId: string) => {
    const team = mockHackathonTeams.find((t) => t.id === teamId)
    if (team) {
      toast({
        title: "Team Joined",
        description: `You've successfully joined the ${team.name} team for the ${team.hackathon}!`,
        variant: "success",
      })
    }
  }

  return (
    <div className={cn("space-y-6", className)} id="smart-matchmaking">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Smart Matchmaking</h2>
          <p className="text-muted-foreground">Find the perfect teammates based on skills, availability, and goals</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-black/20 backdrop-blur-sm border border-border/50 rounded-lg p-4"
        >
          <h3 className="text-sm font-medium mb-3">Filter Matches</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Skills</h4>
              <div className="flex flex-wrap gap-2">
                {["React", "Python", "UI/UX", "Node.js", "Data Science"].map((skill) => (
                  <Badge key={skill} variant="outline" className="cursor-pointer">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Availability</h4>
              <div className="flex flex-wrap gap-2">
                {["Weekdays", "Evenings", "Weekends", "Flexible"].map((availability) => (
                  <Badge key={availability} variant="outline" className="cursor-pointer">
                    {availability}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Timezone</h4>
              <div className="flex flex-wrap gap-2">
                {["PST", "EST", "CST", "GMT", "IST"].map((timezone) => (
                  <Badge key={timezone} variant="outline" className="cursor-pointer">
                    {timezone}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <Tabs defaultValue="teammates" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="teammates" className="data-[state=active]:bg-purple-600">
            <Users className="h-4 w-4 mr-1" />
            Potential Teammates
          </TabsTrigger>
          <TabsTrigger value="hackathons" className="data-[state=active]:bg-purple-600">
            <Code className="h-4 w-4 mr-1" />
            Hackathon Teams
          </TabsTrigger>
        </TabsList>

        <TabsContent value="teammates" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockTeammates.map((teammate, index) => (
              <motion.div
                key={teammate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300",
                    selectedTeammate === teammate.id && "border-purple-500",
                  )}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-purple-500/30">
                          <AvatarImage src={teammate.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {teammate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-xl">{teammate.name}</CardTitle>
                          <CardDescription>{teammate.role}</CardDescription>
                        </div>
                      </div>
                      <Badge
                        className={cn(
                          "bg-gradient-to-r",
                          teammate.matchScore >= 90
                            ? "from-green-600 to-emerald-600"
                            : teammate.matchScore >= 80
                              ? "from-blue-600 to-cyan-600"
                              : "from-orange-600 to-amber-600",
                        )}
                      >
                        {teammate.matchScore}% Match
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{teammate.bio}</p>

                    <div>
                      <h4 className="text-sm font-medium mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {teammate.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="bg-black/30">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{teammate.availability}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{teammate.timezone}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-black/30 rounded-lg p-2">
                        <p className="text-lg font-bold">{teammate.projects}</p>
                        <p className="text-xs text-muted-foreground">Projects</p>
                      </div>
                      <div className="bg-black/30 rounded-lg p-2">
                        <p className="text-lg font-bold">{teammate.contributions}</p>
                        <p className="text-xs text-muted-foreground">Contributions</p>
                      </div>
                      <div className="bg-black/30 rounded-lg p-2">
                        <p className="text-lg font-bold">{teammate.experience}</p>
                        <p className="text-xs text-muted-foreground">Experience</p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between border-t border-border/50 pt-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      className="gap-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      onClick={() => handleConnectTeammate(teammate.id)}
                    >
                      Connect
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hackathons" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockHackathonTeams.map((team, index) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{team.name}</CardTitle>
                        <CardDescription>{team.project}</CardDescription>
                      </div>
                      <Badge
                        className={cn(
                          "bg-gradient-to-r",
                          team.matchScore >= 90
                            ? "from-green-600 to-emerald-600"
                            : team.matchScore >= 80
                              ? "from-blue-600 to-cyan-600"
                              : "from-orange-600 to-amber-600",
                        )}
                      >
                        {team.matchScore}% Match
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">Hackathon</h4>
                      <div className="flex items-center gap-2 bg-black/30 rounded-lg p-3">
                        <Calendar className="h-5 w-5 text-purple-400" />
                        <div>
                          <p className="font-medium">{team.hackathon}</p>
                          <p className="text-xs text-muted-foreground">{team.date}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">Skills Needed</h4>
                      <div className="flex flex-wrap gap-2">
                        {team.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="bg-black/30">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Team Capacity</span>
                        <span>
                          {team.members}/{team.maxMembers} Members
                        </span>
                      </div>
                      <Progress value={(team.members / team.maxMembers) * 100} className="h-1.5 bg-purple-950" />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between border-t border-border/50 pt-4">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8">
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      size="sm"
                      className="gap-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      onClick={() => handleJoinTeam(team.id)}
                    >
                      Join Team
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
