"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Search, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CourseDetailModal } from "@/components/course-detail-modal"
import { useState } from "react"

export default function LearnPage() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null)

  const courses = [
    {
      id: "1",
      title: "React for Rebels",
      description: "Master React.js with this comprehensive course covering hooks, context, and advanced patterns.",
      level: "Intermediate",
      duration: "8 weeks",
      xpCost: 1200,
      tags: ["Frontend", "React", "JavaScript"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=React+Course",
      modules: [
        { title: "React Fundamentals", lessons: 5, completed: 0 },
        { title: "Hooks in Depth", lessons: 4, completed: 0 },
        { title: "State Management", lessons: 6, completed: 0 },
        { title: "Advanced Patterns", lessons: 5, completed: 0 },
        { title: "Performance Optimization", lessons: 3, completed: 0 },
        { title: "Testing React Applications", lessons: 4, completed: 0 },
        { title: "Final Project", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "Michael Rodriguez",
        role: "Senior Full-Stack Developer",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=MR",
      },
    },
    {
      id: "2",
      title: "Intro to Prompt Engineering",
      description: "Learn the art and science of crafting effective prompts for AI models like GPT-4.",
      level: "Beginner",
      duration: "4 weeks",
      xpCost: 800,
      tags: ["AI/ML", "NLP", "Prompt Engineering"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=Prompt+Engineering",
      modules: [
        { title: "Introduction to LLMs", lessons: 3, completed: 0 },
        { title: "Prompt Basics", lessons: 4, completed: 0 },
        { title: "Advanced Techniques", lessons: 5, completed: 0 },
        { title: "Domain-Specific Prompting", lessons: 4, completed: 0 },
        { title: "Evaluation and Iteration", lessons: 3, completed: 0 },
        { title: "Final Project", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "Dr. Sarah Chen",
        role: "AI Research Scientist",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=SC",
      },
    },
    {
      id: "3",
      title: "Hackathon Hustle 101",
      description: "Learn how to excel in hackathons, from ideation to presentation and everything in between.",
      level: "All Levels",
      duration: "3 weeks",
      xpCost: 600,
      tags: ["Hackathons", "Project Management", "Teamwork"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=Hackathon+Course",
      modules: [
        { title: "Hackathon Fundamentals", lessons: 3, completed: 0 },
        { title: "Ideation and Planning", lessons: 4, completed: 0 },
        { title: "Rapid Prototyping", lessons: 3, completed: 0 },
        { title: "Effective Teamwork", lessons: 3, completed: 0 },
        { title: "Presentation Skills", lessons: 3, completed: 0 },
        { title: "Mock Hackathon", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "James Wilson",
        role: "DevOps Engineer",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=JW",
      },
    },
    {
      id: "4",
      title: "UX/UI Design Fundamentals",
      description: "Learn the principles of user experience and interface design to create intuitive digital products.",
      level: "Beginner",
      duration: "6 weeks",
      xpCost: 1000,
      tags: ["Design", "UX/UI", "Figma"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=UX/UI+Design",
      modules: [
        { title: "Design Principles", lessons: 4, completed: 0 },
        { title: "User Research", lessons: 3, completed: 0 },
        { title: "Wireframing", lessons: 3, completed: 0 },
        { title: "Prototyping with Figma", lessons: 5, completed: 0 },
        { title: "Usability Testing", lessons: 3, completed: 0 },
        { title: "Design Systems", lessons: 4, completed: 0 },
        { title: "Final Project", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "Priya Sharma",
        role: "UX/UI Design Lead",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=PS",
      },
    },
    {
      id: "5",
      title: "Blockchain Development",
      description: "Learn how to build decentralized applications using Ethereum and Solidity.",
      level: "Intermediate",
      duration: "10 weeks",
      xpCost: 1500,
      tags: ["Blockchain", "Ethereum", "Solidity"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=Blockchain+Dev",
      modules: [
        { title: "Blockchain Fundamentals", lessons: 3, completed: 0 },
        { title: "Ethereum Basics", lessons: 4, completed: 0 },
        { title: "Solidity Programming", lessons: 6, completed: 0 },
        { title: "Smart Contracts", lessons: 5, completed: 0 },
        { title: "DApp Development", lessons: 5, completed: 0 },
        { title: "Security Best Practices", lessons: 4, completed: 0 },
        { title: "Final Project", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "David Kim",
        role: "Blockchain Developer",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=DK",
      },
    },
    {
      id: "6",
      title: "Mobile App Development",
      description: "Build cross-platform mobile applications using React Native and modern best practices.",
      level: "Intermediate",
      duration: "8 weeks",
      xpCost: 1200,
      tags: ["Mobile", "React Native", "JavaScript"],
      progress: 0,
      image: "/placeholder.svg?height=200&width=400&text=Mobile+Dev",
      modules: [
        { title: "React Native Fundamentals", lessons: 4, completed: 0 },
        { title: "UI Components", lessons: 5, completed: 0 },
        { title: "Navigation", lessons: 3, completed: 0 },
        { title: "State Management", lessons: 4, completed: 0 },
        { title: "API Integration", lessons: 3, completed: 0 },
        { title: "Native Modules", lessons: 3, completed: 0 },
        { title: "Publishing to App Stores", lessons: 2, completed: 0 },
        { title: "Final Project", lessons: 1, completed: 0 },
      ],
      instructor: {
        name: "Aisha Johnson",
        role: "Mobile App Developer",
        avatarSrc: "/placeholder.svg?height=80&width=80&text=AJ",
      },
    },
  ]

  const handleCourseClick = (course: any) => {
    setSelectedCourse(course)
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
          <h1 className="text-3xl font-bold">Learn</h1>
          <p className="text-muted-foreground">Unlock courses with your XP and level up your skills</p>
        </div>
        <div className="flex items-center gap-2 bg-black/20 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2">
          <Star className="h-5 w-5 text-yellow-500" />
          <span className="font-medium">2,450 XP Available</span>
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
          <Input placeholder="Search courses..." className="pl-9 bg-black/20 backdrop-blur-sm border-border/50" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </motion.div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="all">All Courses</TabsTrigger>
          <TabsTrigger value="programming">Programming</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="data-science">Data Science</TabsTrigger>
          <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
        </TabsList>
      </Tabs>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {courses.map((course, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="cursor-pointer"
            onClick={() => handleCourseClick(course)}
          >
            <Card className="h-full border-border/50 bg-black/20 backdrop-blur-sm hover:border-purple-500/30 transition-colors duration-300 overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <div className="flex items-center gap-1 bg-black/30 rounded-full px-3 py-1 text-xs">
                    <Star className="h-3 w-3 text-yellow-500" />
                    <span>{course.xpCost} XP</span>
                  </div>
                </div>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="bg-black/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-between text-sm">
                  <span>{course.level}</span>
                  <span>{course.duration}</span>
                </div>
                {course.progress > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-1.5 bg-purple-950" />
                  </div>
                )}
              </CardContent>
              <CardFooter className="border-t border-border/50 pt-4">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                  {course.progress > 0 ? "Continue Learning" : "Unlock Course"}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <CourseDetailModal course={selectedCourse} open={!!selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  )
}
