"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Search } from "lucide-react"
import { MentorCard } from "@/components/mentor-card"
import { MentorDetailModal } from "@/components/mentor-detail-modal"
import { useState } from "react"

export default function MentorsPage() {
  const [selectedMentor, setSelectedMentor] = useState<any>(null)

  const mentors = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      role: "AI Research Scientist",
      expertise: ["Machine Learning", "Neural Networks", "Computer Vision"],
      rating: 4.9,
      students: 128,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=SC",
      bio: "AI researcher with 10+ years of experience in machine learning and computer vision. Previously worked at Google AI and Stanford University.",
      availability: "Evenings and weekends",
      languages: ["English", "Mandarin"],
      xpCost: 500,
    },
    {
      id: "2",
      name: "Michael Rodriguez",
      role: "Senior Full-Stack Developer",
      expertise: ["React", "Node.js", "AWS"],
      rating: 4.8,
      students: 95,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=MR",
      bio: "Full-stack developer with expertise in React, Node.js, and AWS. Currently working as a lead developer at a fintech startup.",
      availability: "Weekends",
      languages: ["English", "Spanish"],
      xpCost: 400,
    },
    {
      id: "3",
      name: "Priya Sharma",
      role: "UX/UI Design Lead",
      expertise: ["User Research", "Figma", "Design Systems"],
      rating: 4.7,
      students: 76,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=PS",
      bio: "UX/UI design lead with a passion for creating intuitive and accessible user experiences. Previously worked at Airbnb and Uber.",
      availability: "Weekday evenings",
      languages: ["English", "Hindi"],
      xpCost: 450,
    },
    {
      id: "4",
      name: "James Wilson",
      role: "DevOps Engineer",
      expertise: ["Docker", "Kubernetes", "CI/CD"],
      rating: 4.6,
      students: 64,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=JW",
      bio: "DevOps engineer specializing in containerization, orchestration, and CI/CD pipelines. Currently working at a cloud infrastructure company.",
      availability: "Flexible",
      languages: ["English"],
      xpCost: 350,
    },
    {
      id: "5",
      name: "Aisha Johnson",
      role: "Mobile App Developer",
      expertise: ["React Native", "Flutter", "iOS/Android"],
      rating: 4.8,
      students: 82,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=AJ",
      bio: "Mobile app developer with expertise in cross-platform development using React Native and Flutter. Has published several successful apps on App Store and Google Play.",
      availability: "Weekends",
      languages: ["English", "French"],
      xpCost: 400,
    },
    {
      id: "6",
      name: "David Kim",
      role: "Blockchain Developer",
      expertise: ["Solidity", "Ethereum", "Smart Contracts"],
      rating: 4.7,
      students: 58,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=DK",
      bio: "Blockchain developer specializing in Ethereum and smart contract development. Has worked on several DeFi and NFT projects.",
      availability: "Evenings",
      languages: ["English", "Korean"],
      xpCost: 500,
    },
  ]

  const handleMentorClick = (mentor: any) => {
    setSelectedMentor(mentor)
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
          <h1 className="text-3xl font-bold">Find a Mentor</h1>
          <p className="text-muted-foreground">Connect with experts and accelerate your growth</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
          Become a Mentor
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search mentors..." className="pl-9 bg-black/20 backdrop-blur-sm border-border/50" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </motion.div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="all">All Mentors</TabsTrigger>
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
        {mentors.map((mentor, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => handleMentorClick(mentor)}
          >
            <MentorCard mentor={mentor} />
          </motion.div>
        ))}
      </motion.div>

      {/* Mentor Detail Modal */}
      {selectedMentor && (
        <MentorDetailModal mentor={selectedMentor} open={!!selectedMentor} onClose={() => setSelectedMentor(null)} />
      )}
    </div>
  )
}
