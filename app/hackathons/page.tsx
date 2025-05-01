"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Filter, Search } from "lucide-react"
import { HackathonCard } from "@/components/hackathon-card"
import { HackathonDetailModal } from "@/components/hackathon-detail-modal"
import { useState } from "react"

export default function HackathonsPage() {
  const [selectedHackathon, setSelectedHackathon] = useState<any>(null)

  const hackathons = [
    {
      id: "1",
      title: "AI for Good Hackathon",
      date: "May 15-17, 2025",
      participants: 320,
      prizes: "$10,000",
      tags: ["AI/ML", "Social Impact"],
      description:
        "Build AI solutions that address social and environmental challenges. Projects will be judged on innovation, impact, and technical implementation.",
      organizer: "Tech for Change Foundation",
      location: "Virtual (Global)",
      timeline: [
        { date: "April 1, 2025", event: "Registration Opens" },
        { date: "May 1, 2025", event: "Registration Closes" },
        { date: "May 15, 2025", event: "Hackathon Begins" },
        { date: "May 17, 2025", event: "Submissions Due" },
        { date: "May 24, 2025", event: "Winners Announced" },
      ],
    },
    {
      id: "2",
      title: "Web3 Innovation Challenge",
      date: "June 5-7, 2025",
      participants: 240,
      prizes: "$15,000",
      tags: ["Blockchain", "DeFi", "NFT"],
      description:
        "Create innovative Web3 applications that push the boundaries of decentralized technology. Focus areas include DeFi, NFTs, DAOs, and more.",
      organizer: "Blockchain Innovators Alliance",
      location: "Virtual (Global)",
      timeline: [
        { date: "April 15, 2025", event: "Registration Opens" },
        { date: "May 20, 2025", event: "Registration Closes" },
        { date: "June 5, 2025", event: "Hackathon Begins" },
        { date: "June 7, 2025", event: "Submissions Due" },
        { date: "June 14, 2025", event: "Winners Announced" },
      ],
    },
    {
      id: "3",
      title: "Mobile App Development Challenge",
      date: "July 10-12, 2025",
      participants: 180,
      prizes: "$8,000",
      tags: ["Mobile", "React Native", "Flutter"],
      description:
        "Build innovative mobile applications that solve real-world problems. Projects will be judged on user experience, technical implementation, and originality.",
      organizer: "Mobile Developers Association",
      location: "Virtual (Global)",
      timeline: [
        { date: "May 1, 2025", event: "Registration Opens" },
        { date: "June 15, 2025", event: "Registration Closes" },
        { date: "July 10, 2025", event: "Hackathon Begins" },
        { date: "July 12, 2025", event: "Submissions Due" },
        { date: "July 19, 2025", event: "Winners Announced" },
      ],
    },
    {
      id: "4",
      title: "Sustainable Tech Hackathon",
      date: "August 20-22, 2025",
      participants: 150,
      prizes: "$12,000",
      tags: ["Sustainability", "IoT", "Clean Energy"],
      description:
        "Develop technology solutions that address environmental challenges and promote sustainability. Focus areas include clean energy, waste reduction, and resource management.",
      organizer: "Green Tech Initiative",
      location: "Virtual (Global)",
      timeline: [
        { date: "June 1, 2025", event: "Registration Opens" },
        { date: "July 30, 2025", event: "Registration Closes" },
        { date: "August 20, 2025", event: "Hackathon Begins" },
        { date: "August 22, 2025", event: "Submissions Due" },
        { date: "August 29, 2025", event: "Winners Announced" },
      ],
    },
    {
      id: "5",
      title: "EdTech Innovation Challenge",
      date: "September 15-17, 2025",
      participants: 200,
      prizes: "$9,000",
      tags: ["Education", "AI", "Accessibility"],
      description:
        "Create innovative educational technology solutions that enhance learning experiences and improve accessibility. Projects will be judged on impact, innovation, and usability.",
      organizer: "Future of Education Consortium",
      location: "Virtual (Global)",
      timeline: [
        { date: "July 1, 2025", event: "Registration Opens" },
        { date: "August 30, 2025", event: "Registration Closes" },
        { date: "September 15, 2025", event: "Hackathon Begins" },
        { date: "September 17, 2025", event: "Submissions Due" },
        { date: "September 24, 2025", event: "Winners Announced" },
      ],
    },
    {
      id: "6",
      title: "Healthcare Tech Hackathon",
      date: "October 10-12, 2025",
      participants: 280,
      prizes: "$14,000",
      tags: ["Healthcare", "AI", "Data Science"],
      description:
        "Develop innovative healthcare solutions using technology. Focus areas include patient care, medical diagnostics, health monitoring, and healthcare accessibility.",
      organizer: "Health Innovation Network",
      location: "Virtual (Global)",
      timeline: [
        { date: "August 1, 2025", event: "Registration Opens" },
        { date: "September 25, 2025", event: "Registration Closes" },
        { date: "October 10, 2025", event: "Hackathon Begins" },
        { date: "October 12, 2025", event: "Submissions Due" },
        { date: "October 19, 2025", event: "Winners Announced" },
      ],
    },
  ]

  const handleHackathonClick = (hackathon: any) => {
    setSelectedHackathon(hackathon)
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
          <h1 className="text-3xl font-bold">Hackathons</h1>
          <p className="text-muted-foreground">Join exciting hackathons and compete for amazing prizes</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
          Create Hackathon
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
          <Input placeholder="Search hackathons..." className="pl-9 bg-black/20 backdrop-blur-sm border-border/50" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </motion.div>

      <Tabs defaultValue="upcoming" className="mb-8">
        <TabsList className="bg-black/20 backdrop-blur-sm border border-border/50">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="my-hackathons">My Hackathons</TabsTrigger>
        </TabsList>
      </Tabs>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {hackathons.map((hackathon, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => handleHackathonClick(hackathon)}
          >
            <HackathonCard hackathon={hackathon} />
          </motion.div>
        ))}
      </motion.div>

      {/* Hackathon Detail Modal */}
      {selectedHackathon && (
        <HackathonDetailModal
          hackathon={selectedHackathon}
          open={!!selectedHackathon}
          onClose={() => setSelectedHackathon(null)}
        />
      )}
    </div>
  )
}
