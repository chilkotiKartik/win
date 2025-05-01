"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Award, Code, Globe, Rocket, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeroAnimation } from "@/components/hero-animation"
import { MatrixAnimation } from "@/components/matrix-animation"
import { StatsCard } from "@/components/stats-card"
import { LoginModal } from "@/components/login-modal"
import { HackathonCard } from "@/components/hackathon-card"
import { useUser } from "@/components/user-provider"
import { useRouter } from "next/navigation"
import { EnhancedSmartGuide } from "@/components/enhanced-smart-guide"
import { ProjectDiscovery } from "@/components/project-discovery"
import { SmartMatchmaking } from "@/components/smart-matchmaking"
import { XPSystem } from "@/components/xp-system"
import { CodeEditor } from "@/components/code-editor"
import { NotificationSystem } from "@/components/notification-system"

export default function Home() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [showGuide, setShowGuide] = useState(true)
  const { user } = useUser()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const parallaxOffset = scrollY * 0.2

  const stats = [
    { icon: Globe, label: "Global XP Earned", value: "2.4M" },
    { icon: Rocket, label: "Active Hackathons", value: "24" },
    { icon: Users, label: "Contributors", value: "12.5K" },
    { icon: Award, label: "Projects Completed", value: "3.2K" },
  ]

  const trendingProjects = [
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
    {
      title: "Climate Data Visualizer",
      description: "Interactive 3D visualization of global climate data",
      tags: ["Three.js", "D3", "Python"],
      contributors: 18,
      xp: 980,
      progress: 45,
    },
  ]

  const topMentors = [
    {
      name: "Dr. Sarah Chen",
      role: "AI Research Scientist",
      expertise: ["Machine Learning", "Neural Networks", "Computer Vision"],
      rating: 4.9,
      students: 128,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=SC",
    },
    {
      name: "Michael Rodriguez",
      role: "Senior Full-Stack Developer",
      expertise: ["React", "Node.js", "AWS"],
      rating: 4.8,
      students: 95,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=MR",
    },
    {
      name: "Priya Sharma",
      role: "UX/UI Design Lead",
      expertise: ["User Research", "Figma", "Design Systems"],
      rating: 4.7,
      students: 76,
      avatarSrc: "/placeholder.svg?height=80&width=80&text=PS",
    },
  ]

  const upcomingHackathons = [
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
  ]

  const handleGetStarted = () => {
    if (user) {
      router.push("/dashboard")
    } else {
      setShowLoginModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 overflow-hidden">
      {/* Matrix Animation Background */}
      <MatrixAnimation className="fixed inset-0 z-0" />

      {/* Smart Guide */}
      {showGuide && <EnhancedSmartGuide onComplete={() => setShowGuide(false)} userName={user?.name || "there"} />}

      {/* Notification System */}
      <div className="fixed top-4 right-4 z-50">
        <NotificationSystem />
      </div>

      {/* Hero Section */}
      <section
        className="relative h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden"
        id="hero-section"
      >
        <motion.div className="absolute inset-0 z-0" style={{ y: -parallaxOffset }}>
          <HeroAnimation />
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-amber-500 mb-6">
              Build. Learn. Collaborate.
              <br />
              Get Recognized.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Join the next generation of open-source collaboration. Connect with developers, build amazing projects, and
            level up your skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/20 group"
              onClick={handleGetStarted}
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/projects">Explore Projects</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-10 left-0 right-0 flex justify-center"
        >
          <div className="animate-bounce">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-muted-foreground"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Global Collaboration Stats
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <StatsCard icon={stat.icon} label={stat.label} value={stat.value} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Discovery Section */}
      <section className="py-16 px-4 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto">
          <ProjectDiscovery />
        </div>
      </section>

      {/* Smart Matchmaking Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <SmartMatchmaking />
        </div>
      </section>

      {/* XP System Section */}
      <section className="py-16 px-4 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto">
          <XPSystem />
        </div>
      </section>

      {/* Code Editor Section */}
      <section className="py-16 px-4" id="virtual-collab">
        <div className="container mx-auto">
          <CodeEditor />
        </div>
      </section>

      {/* Hackathons Section */}
      <section className="py-16 px-4 bg-black/20 backdrop-blur-sm" id="hackathons">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-4"
          >
            Upcoming Hackathons
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            Join exciting hackathons and compete for amazing prizes
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {upcomingHackathons.map((hackathon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <HackathonCard hackathon={hackathon} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Button size="lg" variant="outline" asChild>
              <Link href="/hackathons">
                View All Hackathons
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Platform Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Smart Matchmaking",
                description: "Find the perfect team based on skills, interests, and timezone",
                icon: Users,
              },
              {
                title: "Project Galaxy",
                description: "Explore projects in an interactive 3D visualization",
                icon: Globe,
              },
              {
                title: "Open-Source Quests",
                description: "Complete tasks to level up your skills and earn XP",
                icon: Award,
              },
              {
                title: "Learn Hub",
                description: "Access interactive courses using XP earned from contributions",
                icon: Rocket,
              },
              {
                title: "Resume Builder",
                description: "Create a visual resume from your contributions and achievements",
                icon: Award,
              },
              {
                title: "AI Co-Pilot",
                description: "Get help from an AI assistant for your coding questions",
                icon: Code,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-black/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Ready to Start Your Journey?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Join thousands of developers, students, and creators building the future of open-source collaboration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/20"
              onClick={handleGetStarted}
            >
              Create Your Account
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Collab-Sphere X
              </h3>
              <p className="text-sm text-muted-foreground">Build. Learn. Collaborate. Get Recognized.</p>
            </div>
            <div className="flex gap-6">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Learn
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Collab-Sphere X. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <LoginModal open={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  )
}
