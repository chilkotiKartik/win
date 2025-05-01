"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Code,
  Laptop,
  Maximize2,
  Minimize2,
  Moon,
  Sparkles,
  Sun,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Tour steps for different user types
const tourSteps = {
  developer: [
    {
      title: "Welcome to Collab-Sphere X!",
      description:
        "👋 Hey there, developer! I'm your AI guide. I'll help you discover projects, find teammates, and level up your skills. Let's explore the platform together!",
      target: "hero-section",
      position: "center",
    },
    {
      title: "AI Project Discovery",
      description:
        "🔍 Our AI analyzes your skills and interests to recommend the perfect projects. Check out trending projects in your tech stack and join the ones that match your expertise!",
      target: "project-discovery",
      position: "bottom",
    },
    {
      title: "Smart Matchmaking",
      description:
        "👥 Find teammates with complementary skills for your next hackathon or open-source project. Our AI ensures perfect team chemistry based on skills, availability, and goals!",
      target: "smart-matchmaking",
      position: "right",
    },
    {
      title: "XP & Gamification",
      description:
        "🏆 Earn XP by completing projects, solving challenges, and helping others. Level up to unlock exclusive features, badges, and opportunities!",
      target: "xp-system",
      position: "left",
    },
    {
      title: "AI Co-Pilot",
      description:
        "🤖 Your personal coding assistant is always ready to help with code reviews, debugging, and best practices. Just ask any coding question, and I'll provide guidance!",
      target: "ai-copilot",
      position: "bottom",
    },
    {
      title: "Virtual Collaboration",
      description:
        "💻 Join virtual co-working spaces to code together in real-time. Share your screen, use the collaborative code editor, and communicate with voice or text chat!",
      target: "virtual-collab",
      position: "top",
    },
    {
      title: "Hackathons & Challenges",
      description:
        "🚀 Participate in global hackathons and coding challenges to test your skills, win prizes, and build your portfolio. Form teams or join existing ones!",
      target: "hackathons",
      position: "right",
    },
  ],
  student: [
    {
      title: "Welcome to Collab-Sphere X!",
      description:
        "👋 Hi student! I'm your AI learning companion. I'll help you find the perfect learning path and connect you with mentors. Let's start your coding journey!",
      target: "hero-section",
      position: "center",
    },
    {
      title: "Learning Pathways",
      description:
        "📚 Discover personalized learning paths based on your goals. From web development to AI, we've got courses and resources tailored to your skill level!",
      target: "learning-paths",
      position: "bottom",
    },
    {
      title: "Find a Mentor",
      description:
        "👨‍🏫 Connect with experienced professionals who can guide your learning journey and provide valuable industry insights. Schedule 1-on-1 sessions or join group mentoring!",
      target: "mentorship",
      position: "right",
    },
    {
      title: "Practice with Challenges",
      description:
        "🧩 Sharpen your skills with coding challenges and earn XP. Compete with other students and build your portfolio with real-world projects!",
      target: "challenges",
      position: "left",
    },
    {
      title: "Project-Based Learning",
      description:
        "🛠️ Learn by doing! Join real-world projects that match your skill level and interests. Collaborate with peers and get feedback from experienced developers!",
      target: "projects",
      position: "bottom",
    },
    {
      title: "Track Your Progress",
      description:
        "📊 Monitor your learning journey with detailed progress tracking. See which skills you've mastered and which areas need improvement!",
      target: "progress",
      position: "top",
    },
    {
      title: "Career Resources",
      description:
        "💼 Access resume templates, interview preparation resources, and job opportunities. Get ready to launch your tech career!",
      target: "career",
      position: "right",
    },
  ],
  recruiter: [
    {
      title: "Welcome to Collab-Sphere X!",
      description:
        "👋 Hello recruiter! I'm your AI talent scout. I'll help you discover top developers with verified skills and projects. Let's find your next tech star!",
      target: "hero-section",
      position: "center",
    },
    {
      title: "Talent Discovery",
      description:
        "🔍 Find developers with specific skills, experience levels, and project history. Our AI ranks candidates based on verified contributions and peer reviews!",
      target: "talent-discovery",
      position: "bottom",
    },
    {
      title: "Skill Verification",
      description:
        "✅ All skills are verified through actual project contributions and peer reviews. No more guessing about candidate abilities - see real evidence of their work!",
      target: "skill-verification",
      position: "right",
    },
    {
      title: "Portfolio Showcase",
      description:
        "📁 View detailed portfolios with real projects, code samples, and collaboration history. See how candidates work in teams and solve complex problems!",
      target: "portfolio",
      position: "left",
    },
    {
      title: "Direct Outreach",
      description:
        "📨 Connect directly with promising candidates through our platform. Schedule interviews and track your recruitment pipeline in one place!",
      target: "outreach",
      position: "bottom",
    },
    {
      title: "Talent Analytics",
      description:
        "📊 Access detailed analytics about the talent pool, including skill distribution, availability, and engagement metrics. Make data-driven hiring decisions!",
      target: "analytics",
      position: "top",
    },
    {
      title: "Company Branding",
      description:
        "🏢 Showcase your company culture, tech stack, and open positions to attract the right candidates. Stand out in a competitive hiring market!",
      target: "branding",
      position: "right",
    },
  ],
}

interface EnhancedSmartGuideProps {
  onComplete?: () => void
  initialUserType?: "developer" | "student" | "recruiter"
  userName?: string
}

export function EnhancedSmartGuide({
  onComplete,
  initialUserType = "developer",
  userName = "there",
}: EnhancedSmartGuideProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [userType, setUserType] = useState<"developer" | "student" | "recruiter">(initialUserType)
  const [isMuted, setIsMuted] = useState(false)
  const [theme, setTheme] = useState<"light" | "dark" | "productivity">("dark")
  const [isExpanded, setIsExpanded] = useState(false)
  const [isTyping, setIsTyping] = useState(true)
  const [typedText, setTypedText] = useState("")
  const [showWelcomeAnimation, setShowWelcomeAnimation] = useState(true)
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null)
  const { toast } = useToast()

  const steps = tourSteps[userType]
  const currentTourStep = steps[currentStep]

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      speechSynthesisRef.current = new SpeechSynthesisUtterance()
      speechSynthesisRef.current.rate = 1
      speechSynthesisRef.current.pitch = 1
      speechSynthesisRef.current.volume = 1
    }
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  // Handle typing effect
  useEffect(() => {
    if (isTyping && currentTourStep) {
      const text = currentTourStep.description
      let index = 0
      setTypedText("")

      const typingInterval = setInterval(() => {
        if (index < text.length) {
          setTypedText((prev) => prev + text.charAt(index))
          index++
        } else {
          clearInterval(typingInterval)
          setIsTyping(false)
        }
      }, 20)

      return () => clearInterval(typingInterval)
    }
  }, [currentTourStep, isTyping])

  // Handle speech synthesis
  useEffect(() => {
    if (!isMuted && !isTyping && currentTourStep && speechSynthesisRef.current) {
      // Remove emojis for speech
      const textWithoutEmojis = currentTourStep.description.replace(
        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
        "",
      )
      speechSynthesisRef.current.text = textWithoutEmojis
      window.speechSynthesis.speak(speechSynthesisRef.current)
    }

    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }, [currentTourStep, isMuted, isTyping])

  // Auto-hide welcome animation after 3 seconds
  useEffect(() => {
    if (showWelcomeAnimation) {
      const timer = setTimeout(() => {
        setShowWelcomeAnimation(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [showWelcomeAnimation])

  const handleNext = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
      setIsTyping(true)
    } else {
      handleComplete()
    }
  }

  const handlePrevious = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }

    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setIsTyping(true)
    }
  }

  const handleComplete = () => {
    setIsOpen(false)
    if (onComplete) {
      onComplete()
    }
    toast({
      title: "Tour Completed!",
      description: "You can restart the tour anytime from the help menu.",
      variant: "success",
    })
  }

  const handleChangeUserType = (type: "developer" | "student" | "recruiter") => {
    setUserType(type)
    setCurrentStep(0)
    setIsTyping(true)
    toast({
      title: `Switched to ${type.charAt(0).toUpperCase() + type.slice(1)} Mode`,
      description: `The tour will now focus on features relevant to ${type}s.`,
    })
  }

  const handleToggleMute = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setIsMuted(!isMuted)
  }

  const handleToggleTheme = () => {
    const themes: Array<"light" | "dark" | "productivity"> = ["light", "dark", "productivity"]
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
    toast({
      title: `${themes[nextIndex].charAt(0).toUpperCase() + themes[nextIndex].slice(1)} Theme Activated`,
      description: "Your theme preference has been saved.",
    })
  }

  // Detect time of day for theme suggestion
  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 6 && hour < 18) {
      // Daytime: 6 AM - 6 PM
      setTheme("light")
    } else {
      // Nighttime: 6 PM - 6 AM
      setTheme("dark")
    }
  }, [])

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 rounded-full h-14 w-14 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg z-50"
        size="icon"
      >
        <Bot className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <>
      {/* Welcome Animation */}
      <AnimatePresence>
        {showWelcomeAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="text-center"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-4"
              >
                <Avatar className="h-24 w-24 mx-auto border-4 border-purple-500">
                  <AvatarImage src="/placeholder.svg?height=96&width=96&text=AI" />
                  <AvatarFallback className="bg-purple-600 text-2xl">AI</AvatarFallback>
                </Avatar>
              </motion.div>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-amber-500"
              >
                Welcome to Collab-Sphere X
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-xl mb-6"
              >
                Hey {userName}! I'm your AI guide.
              </motion.p>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-muted-foreground"
              >
                Let's explore the platform together...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Highlight overlay for the current target element */}
      {!isMinimized && currentTourStep.target && currentTourStep.target !== "hero-section" && (
        <div className="fixed inset-0 z-40 pointer-events-none">
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="absolute bg-transparent border-2 border-purple-500 rounded-lg shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] animate-pulse"
            style={{
              top: `${document.getElementById(currentTourStep.target)?.getBoundingClientRect().top || 0}px`,
              left: `${document.getElementById(currentTourStep.target)?.getBoundingClientRect().left || 0}px`,
              width: `${document.getElementById(currentTourStep.target)?.getBoundingClientRect().width || 0}px`,
              height: `${document.getElementById(currentTourStep.target)?.getBoundingClientRect().height || 0}px`,
            }}
          />
        </div>
      )}

      {/* Main SmartGuide component */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className={cn(
            "fixed z-50 rounded-lg shadow-xl",
            isMinimized
              ? "bottom-6 right-6 w-auto"
              : isExpanded
                ? "inset-4 md:inset-10 lg:inset-20"
                : "bottom-6 right-6 w-80 md:w-96",
            theme === "light"
              ? "bg-white border border-gray-200"
              : theme === "dark"
                ? "bg-black/90 backdrop-blur-md border border-gray-800"
                : "bg-indigo-900/90 backdrop-blur-md border border-indigo-700",
          )}
        >
          {/* Header */}
          <div
            className={cn(
              "flex items-center justify-between p-3 rounded-t-lg",
              theme === "light"
                ? "bg-gray-100 border-b border-gray-200"
                : theme === "dark"
                  ? "bg-gray-900 border-b border-gray-800"
                  : "bg-indigo-800 border-b border-indigo-700",
            )}
          >
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 border-2 border-purple-500">
                <AvatarImage src="/placeholder.svg?height=32&width=32&text=AI" />
                <AvatarFallback className="bg-purple-600">AI</AvatarFallback>
              </Avatar>
              {!isMinimized && (
                <div>
                  <h3 className="font-medium text-sm">SmartGuide AI</h3>
                  <p className="text-xs text-muted-foreground">Your personal tour guide</p>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1">
              {!isMinimized && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={handleToggleMute}
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={handleToggleTheme}
                    title="Change theme"
                  >
                    {theme === "light" ? (
                      <Moon className="h-4 w-4" />
                    ) : theme === "dark" ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setIsExpanded(!isExpanded)}
                    title={isExpanded ? "Minimize" : "Expand"}
                  >
                    {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsOpen(false)} title="Close">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Content */}
          {!isMinimized && (
            <div className="p-4 space-y-4">
              {/* User type selector */}
              <div className="flex gap-2">
                {[
                  { type: "developer", icon: Code },
                  { type: "student", icon: Laptop },
                  { type: "recruiter", icon: User },
                ].map(({ type, icon: Icon }) => (
                  <Button
                    key={type}
                    size="sm"
                    variant={userType === type ? "default" : "outline"}
                    className={cn(
                      "text-xs flex-1 gap-1",
                      userType === type &&
                        "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700",
                    )}
                    onClick={() => handleChangeUserType(type as "developer" | "student" | "recruiter")}
                  >
                    <Icon className="h-3 w-3" />
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Button>
                ))}
              </div>

              {/* Step content */}
              <div className="space-y-2">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <span
                    className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center text-xs",
                      theme === "light"
                        ? "bg-purple-100 text-purple-700"
                        : theme === "dark"
                          ? "bg-purple-900 text-purple-300"
                          : "bg-indigo-700 text-indigo-200",
                    )}
                  >
                    {currentStep + 1}
                  </span>
                  {currentTourStep.title}
                </h2>
                <div
                  className={cn(
                    "p-3 rounded-lg min-h-24",
                    theme === "light" ? "bg-gray-50" : theme === "dark" ? "bg-gray-900/50" : "bg-indigo-800/50",
                  )}
                >
                  <p className="text-sm">
                    {typedText}
                    {isTyping && <span className="inline-block w-2 h-4 bg-purple-500 ml-1 animate-pulse"></span>}
                  </p>
                </div>
              </div>

              {/* Progress indicator */}
              <div className="flex items-center gap-2">
                <div className="h-1 flex-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {currentStep + 1}/{steps.length}
                </span>
              </div>

              {/* Navigation buttons */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="text-xs"
                >
                  Previous
                </Button>
                <Button variant="outline" size="sm" onClick={handleComplete} className="text-xs">
                  Skip Tour
                </Button>
                <Button
                  size="sm"
                  onClick={handleNext}
                  className="text-xs bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {currentStep < steps.length - 1 ? (
                    <>
                      Next <ArrowRight className="ml-1 h-3 w-3" />
                    </>
                  ) : (
                    <>
                      Complete <Check className="ml-1 h-3 w-3" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  )
}
