"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Brain, Code, Filter, GitPullRequest, Globe, Layers, Search, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Mock projects data
const mockProjects = [
  {
    id: "p1",
    title: "AI Co-Pilot Builder",
    description: "Create your own AI assistant with custom capabilities using the latest LLM technologies",
    tags: ["AI/ML", "JavaScript", "Python", "LLM"],
    contributors: 24,
    xp: 1250,
    progress: 68,
    matchScore: 95,
    difficulty: "Intermediate",
    category: "ai",
  },
  {
    id: "p2",
    title: "VS Code Clone",
    description: "Open-source code editor with collaborative features and real-time pair programming",
    tags: ["TypeScript", "React", "Electron", "WebSockets"],
    contributors: 42,
    xp: 2100,
    progress: 75,
    matchScore: 87,
    difficulty: "Advanced",
    category: "dev-tools",
  },
  {
    id: "p3",
    title: "Climate Data Visualizer",
    description: "Interactive 3D visualization of global climate data with predictive modeling",
    tags: ["Three.js", "D3", "Python", "Data Science"],
    contributors: 18,
    xp: 980,
    progress: 45,
    matchScore: 78,
    difficulty: "Intermediate",
    category: "data",
  },
  {
    id: "p4",
    title: "Blockchain Explorer",
    description: "A tool to explore and analyze blockchain transactions with advanced filtering",
    tags: ["Web3", "JavaScript", "Solidity", "Blockchain"],
    contributors: 15,
    xp: 850,
    progress: 60,
    matchScore: 82,
    difficulty: "Advanced",
    category: "blockchain",
  },
  {
    id: "p5",
    title: "Accessibility Toolkit",
    description: "Tools and components for building accessible web applications with automated testing",
    tags: ["HTML", "CSS", "JavaScript", "Accessibility"],
    contributors: 32,
    xp: 1500,
    progress: 90,
    matchScore: 91,
    difficulty: "Beginner",
    category: "web",
  },
  {
    id: "p6",
    title: "Mobile App Template",
    description: "A starter template for cross-platform mobile applications with authentication and storage",
    tags: ["React Native", "TypeScript", "Firebase", "Mobile"],
    contributors: 28,
    xp: 1200,
    progress: 80,
    matchScore: 89,
    difficulty: "Intermediate",
    category: "mobile",
  },
]

interface ProjectDiscoveryProps {
  className?: string
}

export function ProjectDiscovery({ className }: ProjectDiscoveryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null)
  const { toast } = useToast()

  // Filter projects based on search query, active tab, and difficulty filter
  const filteredProjects = mockProjects
    .filter((project) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      }
      return true
    })
    .filter((project) => {
      // Tab filter
      if (activeTab === "all") return true
      if (activeTab === "ai") return project.category === "ai"
      if (activeTab === "web") return project.category === "web"
      if (activeTab === "mobile") return project.category === "mobile"
      if (activeTab === "blockchain") return project.category === "blockchain"
      return true
    })
    .filter((project) => {
      // Difficulty filter
      if (!difficultyFilter) return true
      return project.difficulty.toLowerCase() === difficultyFilter.toLowerCase()
    })
    .sort((a, b) => b.matchScore - a.matchScore)

  const handleJoinProject = (projectId: string) => {
    const project = mockProjects.find((p) => p.id === projectId)
    if (project) {
      toast({
        title: "Project Joined",
        description: `You have successfully joined the ${project.title} project!`,
        variant: "success",
      })
    }
  }

  return (
    <div className={cn("space-y-6", className)} id="project-discovery">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">AI Project Discovery</h2>
          <p className="text-muted-foreground">Discover projects that match your skills, interests, and goals</p>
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

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects by name, description, or tags..."
            className="pl-9 bg-black/20 backdrop-blur-sm border-border/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-black/20 backdrop-blur-sm border border-border/50 rounded-lg p-4"
        >
          <h3 className="text-sm font-medium mb-3">Filter Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Difficulty Level</h4>
              <div className="flex flex-wrap gap-2">
                {["Beginner", "Intermediate", "Advanced"].map((difficulty) => (
                  <Badge
                    key={difficulty}
                    variant={difficultyFilter === difficulty ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer",
                      difficultyFilter === difficulty &&
                        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
                    )}
                    onClick={() => setDifficultyFilter(difficultyFilter === difficulty ? null : difficulty)}
                  >
                    {difficulty}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {["JavaScript", "Python", "React", "TypeScript", "Mobile"].map((tech) => (
                  <Badge key={tech} variant="outline" className="cursor-pointer">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-muted-foreground mb-2">Project Status</h4>
              <div className="flex flex-wrap gap-2">
                {["Active", "Starting Soon", "Completed"].map((status) => (
                  <Badge key={status} variant="outline" className="cursor-pointer">
                    {status}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="all" className="data-[state=active]:bg-purple-600">
            All Projects
          </TabsTrigger>
          <TabsTrigger value="ai" className="data-[state=active]:bg-purple-600">
            <Brain className="h-4 w-4 mr-1" />
            AI/ML
          </TabsTrigger>
          <TabsTrigger value="web" className="data-[state=active]:bg-purple-600">
            <Globe className="h-4 w-4 mr-1" />
            Web
          </TabsTrigger>
          <TabsTrigger value="mobile" className="data-[state=active]:bg-purple-600">
            <Layers className="h-4 w-4 mr-1" />
            Mobile
          </TabsTrigger>
          <TabsTrigger value="blockchain" className="data-[state=active]:bg-purple-600">
            <Code className="h-4 w-4 mr-1" />
            Blockchain
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <Badge
                    className={cn(
                      "bg-gradient-to-r",
                      project.matchScore >= 90
                        ? "from-green-600 to-emerald-600"
                        : project.matchScore >= 80
                          ? "from-blue-600 to-cyan-600"
                          : "from-orange-600 to-amber-600",
                    )}
                  >
                    {project.matchScore}% Match
                  </Badge>
                </div>
                <CardDescription>{project.description}</CardDescription>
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

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-black/30 rounded-lg p-2">
                    <p className="text-lg font-bold">{project.contributors}</p>
                    <p className="text-xs text-muted-foreground">Contributors</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2">
                    <p className="text-lg font-bold">{project.xp}</p>
                    <p className="text-xs text-muted-foreground">XP Reward</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2">
                    <p className="text-lg font-bold">{project.difficulty}</p>
                    <p className="text-xs text-muted-foreground">Difficulty</p>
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
                  onClick={() => handleJoinProject(project.id)}
                >
                  Join
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <Globe className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-bold mb-2">No projects found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters to find more projects</p>
        </div>
      )}
    </div>
  )
}
