"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bot, Code, FileText, Lightbulb, Loader2, MessageSquare, Minimize2, Sparkles, X } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock suggestions based on user activity
const mockSuggestions = [
  {
    id: "s1",
    title: "Improve Your GitHub Profile",
    description: "Add a README.md to your profile to showcase your skills and projects.",
    icon: FileText,
  },
  {
    id: "s2",
    title: "Join the React Hackathon",
    description: "There's an upcoming React hackathon that matches your skills. Interested?",
    icon: Code,
  },
  {
    id: "s3",
    title: "Connect with a Mentor",
    description: "Based on your learning goals, I found 3 mentors who could help you grow.",
    icon: Sparkles,
  },
]

// Mock responses for different query types
const mockResponses = {
  code: {
    question: "How do I center a div with Flexbox?",
    answer: `To center a div with Flexbox, you can use the following CSS:

\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh; /* Optional, for vertical centering in viewport */
}
\`\`\`

This sets the parent as a flex container and centers its children both horizontally and vertically.`,
  },
  career: {
    question: "What skills should I learn for frontend development?",
    answer: `For frontend development in 2025, I recommend focusing on:

1. **Core Skills**:
   - HTML, CSS, JavaScript (ES6+)
   - TypeScript
   - React or Vue.js

2. **Modern Practices**:
   - Component-driven development
   - State management (Redux, Zustand, Jotai)
   - CSS-in-JS or Tailwind CSS

3. **Performance & Accessibility**:
   - Web Vitals optimization
   - ARIA and semantic HTML
   - Responsive design principles

4. **Tools & Testing**:
   - Vite or Next.js
   - Jest and React Testing Library
   - Storybook for component documentation

Would you like me to suggest learning resources for any of these areas?`,
  },
  project: {
    question: "Can you suggest a project idea for my portfolio?",
    answer: `Based on your skills in React and your interest in AI, here are some project ideas:

1. **AI-Powered Task Manager**
   - Create a task management app that uses AI to categorize, prioritize, and suggest deadlines for tasks
   - Tech stack: React, TypeScript, OpenAI API

2. **Interactive Data Visualization Dashboard**
   - Build a dashboard that visualizes complex datasets with interactive charts and filters
   - Tech stack: React, D3.js, Tailwind CSS

3. **Collaborative Code Editor**
   - Develop a real-time collaborative code editor with syntax highlighting and AI code suggestions
   - Tech stack: React, WebSockets, CodeMirror, AI code completion API

Each of these would showcase different skills and could be extended with additional features as you learn more.`,
  },
}

interface AICopilotProps {
  initialTab?: string
  className?: string
}

export function AICopilot({ initialTab = "chat", className }: AICopilotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [activeTab, setActiveTab] = useState(initialTab)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string; isLoading?: boolean }>>(
    [
      {
        role: "assistant",
        content:
          "👋 Hi there! I'm your AI Co-Pilot. I can help with coding questions, career advice, project ideas, and more. How can I assist you today?",
      },
    ],
  )
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: input }])

    // Add loading message
    setMessages((prev) => [...prev, { role: "assistant", content: "", isLoading: true }])
    setInput("")

    // Simulate AI typing
    setIsTyping(true)

    // Determine response type based on input keywords
    let responseType = "code"
    if (input.toLowerCase().includes("career") || input.toLowerCase().includes("skill")) {
      responseType = "career"
    } else if (input.toLowerCase().includes("project") || input.toLowerCase().includes("portfolio")) {
      responseType = "project"
    }

    // Simulate AI response after a delay
    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) =>
        prev.map((msg, i) => {
          if (i === prev.length - 1) {
            return {
              role: "assistant",
              content: mockResponses[responseType as keyof typeof mockResponses].answer,
            }
          }
          return msg
        }),
      )
    }, 1500)
  }

  const handleSuggestionClick = (suggestion: (typeof mockSuggestions)[0]) => {
    // Add suggestion as user message
    setMessages((prev) => [...prev, { role: "user", content: suggestion.title }])

    // Add loading message
    setMessages((prev) => [...prev, { role: "assistant", content: "", isLoading: true }])

    // Simulate AI typing
    setIsTyping(true)

    // Determine response type based on suggestion
    let responseContent = ""
    if (suggestion.id === "s1") {
      responseContent = `Great choice! Here's how to improve your GitHub profile:

1. Create a README.md file in a repository with the same name as your username
2. Add these sections:
   - Brief introduction about yourself
   - Skills and technologies you know
   - Current projects you're working on
   - How to reach you (LinkedIn, Twitter, etc.)
   
3. Add some visual elements:
   - GitHub stats using shields.io
   - A banner image
   - Project screenshots

Would you like me to generate a template README for you based on your profile?`
    } else if (suggestion.id === "s2") {
      responseContent = `The React Innovation Hackathon starts in 2 weeks!

🗓️ Date: June 15-17, 2025
🏆 Prizes: $10,000 in total prizes
🔍 Theme: "AI-Enhanced User Experiences"

Based on your skills, I recommend:
1. Forming a team with a UI/UX designer and a backend developer
2. Exploring these project ideas:
   - AI-powered content recommendation system
   - Real-time collaborative editing tool
   - Accessibility enhancement tools using AI

Would you like me to help you find team members or register for the hackathon?`
    } else {
      responseContent = `I've found these mentors who match your learning goals:

1. **Sarah Chen** - AI Research Scientist
   - Expertise: Machine Learning, Neural Networks
   - 4.9/5 rating from 128 students
   - Available: Evenings and weekends

2. **Michael Rodriguez** - Senior Full-Stack Developer
   - Expertise: React, Node.js, AWS
   - 4.8/5 rating from 95 students
   - Available: Weekends

3. **Priya Sharma** - UX/UI Design Lead
   - Expertise: User Research, Figma, Design Systems
   - 4.7/5 rating from 76 students
   - Available: Weekday evenings

Would you like me to arrange an introduction with any of these mentors?`
    }

    // Simulate AI response after a delay
    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) =>
        prev.map((msg, i) => {
          if (i === prev.length - 1) {
            return {
              role: "assistant",
              content: responseContent,
            }
          }
          return msg
        }),
      )
    }, 1500)
  }

  return (
    <>
      {/* Floating button when closed */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg z-50"
          size="icon"
        >
          <Bot className="h-6 w-6" />
        </Button>
      )}

      {/* Main AI Co-Pilot component */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "fixed z-50 rounded-lg shadow-xl",
              isMinimized ? "bottom-6 right-6 w-auto" : "bottom-6 right-6 w-80 md:w-96 max-h-[80vh]",
              className,
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 rounded-t-lg bg-gray-900 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 border-2 border-purple-500">
                  <AvatarImage src="/placeholder.svg?height=32&width=32&text=AI" />
                  <AvatarFallback className="bg-purple-600">AI</AvatarFallback>
                </Avatar>
                {!isMinimized && (
                  <div>
                    <h3 className="font-medium text-sm">AI Co-Pilot</h3>
                    <p className="text-xs text-muted-foreground">Your coding assistant</p>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1">
                {!isMinimized && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setIsMinimized(false)}
                    title="Minimize"
                  >
                    <Minimize2 className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsOpen(false)} title="Close">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Content */}
            {!isMinimized && (
              <div className="bg-black/90 backdrop-blur-md border border-gray-800 rounded-b-lg flex flex-col h-[500px]">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                  <TabsList className="grid grid-cols-3 p-1 mx-3 mt-2">
                    <TabsTrigger value="chat" className="text-xs">
                      <MessageSquare className="h-4 w-4 mr-1" /> Chat
                    </TabsTrigger>
                    <TabsTrigger value="suggestions" className="text-xs">
                      <Lightbulb className="h-4 w-4 mr-1" /> Suggestions
                    </TabsTrigger>
                    <TabsTrigger value="code" className="text-xs">
                      <Code className="h-4 w-4 mr-1" /> Code Help
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="chat" className="flex-1 flex flex-col p-3 overflow-hidden">
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                      {messages.map((message, index) => (
                        <div
                          key={index}
                          className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
                        >
                          <div
                            className={cn(
                              "max-w-[80%] rounded-lg px-4 py-2",
                              message.role === "user"
                                ? "bg-purple-600 text-white"
                                : "bg-gray-800 border border-gray-700",
                            )}
                          >
                            {message.isLoading ? (
                              <div className="flex items-center space-x-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Thinking...</span>
                              </div>
                            ) : (
                              <div className="whitespace-pre-wrap">{message.content}</div>
                            )}
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>

                    <div className="mt-3 flex gap-2">
                      <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        className="bg-gray-800 border-gray-700"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleSend()
                          }
                        }}
                      />
                      <Button
                        onClick={handleSend}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        Send
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="suggestions" className="flex-1 p-3 overflow-y-auto">
                    <h3 className="text-sm font-medium mb-3">Personalized Suggestions</h3>
                    <div className="space-y-3">
                      {mockSuggestions.map((suggestion) => (
                        <div
                          key={suggestion.id}
                          className="bg-gray-800 border border-gray-700 rounded-lg p-3 cursor-pointer hover:bg-gray-700/50 transition-colors"
                          onClick={() => {
                            handleSuggestionClick(suggestion)
                            setActiveTab("chat")
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <div className="bg-purple-900/50 p-2 rounded-md">
                              <suggestion.icon className="h-5 w-5 text-purple-400" />
                            </div>
                            <div>
                              <h4 className="font-medium text-sm">{suggestion.title}</h4>
                              <p className="text-xs text-muted-foreground mt-1">{suggestion.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="code" className="flex-1 p-3 overflow-y-auto">
                    <h3 className="text-sm font-medium mb-3">Code Assistance</h3>
                    <div className="space-y-3">
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Quick Code Snippets</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: "React Component", icon: Code },
                            { name: "API Route", icon: Code },
                            { name: "Tailwind Card", icon: Code },
                            { name: "Auth Logic", icon: Code },
                          ].map((snippet, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              className="bg-gray-900 border-gray-700 h-auto py-2 justify-start text-xs"
                              onClick={() => {
                                setInput(`Generate a ${snippet.name} snippet`)
                                setActiveTab("chat")
                              }}
                            >
                              <snippet.icon className="h-3 w-3 mr-2" />
                              {snippet.name}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Code Review</h4>
                        <p className="text-xs text-muted-foreground mb-3">
                          Paste your code and I'll review it for improvements
                        </p>
                        <Button
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-xs"
                          onClick={() => {
                            setInput("Can you review this code for me?")
                            setActiveTab("chat")
                          }}
                        >
                          <Code className="h-3 w-3 mr-2" />
                          Start Code Review
                        </Button>
                      </div>

                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
                        <h4 className="font-medium text-sm mb-2">Debug Assistant</h4>
                        <p className="text-xs text-muted-foreground mb-3">
                          Describe your bug and I'll help you troubleshoot
                        </p>
                        <Button
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-xs"
                          onClick={() => {
                            setInput("I need help debugging an issue")
                            setActiveTab("chat")
                          }}
                        >
                          <Sparkles className="h-3 w-3 mr-2" />
                          Debug My Code
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
