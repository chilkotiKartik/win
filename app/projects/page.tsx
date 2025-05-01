"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ProjectCard } from "@/components/project-card"
import { ProjectGalaxy } from "@/components/project-galaxy"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Grid3X3, Globe, Search } from "lucide-react"
import { useState } from "react"
import { ProjectDetailModal } from "@/components/project-detail-modal"

export default function ProjectsPage() {
  const [viewMode, setViewMode] = useState<"list" | "galaxy">("list")
  const [selectedProject, setSelectedProject] = useState<any>(null)

  const projects = [
    {
      id: "1",
      title: "AI Co-Pilot Builder",
      description: "Create your own AI assistant with custom capabilities",
      tags: ["AI/ML", "JavaScript", "Python"],
      contributors: 24,
      xp: 1250,
      progress: 68,
    },
    {
      id: "2",
      title: "VS Code Clone",
      description: "Open-source code editor with collaborative features",
      tags: ["TypeScript", "React", "Electron"],
      contributors: 42,
      xp: 2100,
      progress: 75,
    },
    {
      id: "3",
      title: "Climate Data Visualizer",
      description: "Interactive 3D visualization of global climate data",
      tags: ["Three.js", "D3", "Python"],
      contributors: 18,
      xp: 980,
      progress: 45,
    },
    {
      id: "4",
      title: "Blockchain Explorer",
      description: "A tool to explore and analyze blockchain transactions",
      tags: ["Web3", "JavaScript", "Solidity"],
      contributors: 15,
      xp: 850,
      progress: 60,
    },
    {
      id: "5",
      title: "Accessibility Toolkit",
      description: "Tools and components for building accessible web applications",
      tags: ["HTML", "CSS", "JavaScript"],
      contributors: 32,
      xp: 1500,
      progress: 90,
    },
    {
      id: "6",
      title: "Mobile App Template",
      description: "A starter template for cross-platform mobile applications",
      tags: ["React Native", "TypeScript", "Firebase"],
      contributors: 28,
      xp: 1200,
      progress: 80,
    },
  ]

  const handleProjectClick = (project: any) => {
    setSelectedProject(project)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold">Explore Projects</h1>
          <p className="text-muted-foreground">Discover and join open-source projects</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant={viewMode === "list" ? "default" : "outline"} size="icon" onClick={() => setViewMode("list")}>
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "galaxy" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("galaxy")}
          >
            <Globe className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-9 bg-black/20 backdrop-blur-sm border-border/50" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </motion.div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="all">All Projects</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="new">New</TabsTrigger>
          <TabsTrigger value="recommended">Recommended</TabsTrigger>
        </TabsList>
      </Tabs>

      {viewMode === "list" ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => handleProjectClick(project)}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="h-[600px] w-full bg-black/20 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden"
        >
          <ProjectGalaxy projects={projects} onProjectClick={handleProjectClick} />
        </motion.div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}
