"use client"

import { useState } from "react"
import { Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function ChatbotButton() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    {
      role: "assistant",
      content: "Hi there! I'm your AI Co-pilot. How can I help you with your projects today?",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: input }])
    setInput("")

    // Simulate AI typing
    setIsTyping(true)

    // Simulate AI response after a delay
    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: getAIResponse(input),
        },
      ])
    }, 1500)
  }

  // Simple response generator based on input keywords
  const getAIResponse = (userInput: string) => {
    const input = userInput.toLowerCase()

    if (input.includes("project") || input.includes("create")) {
      return "I can help you create a new project! Would you like to start with a template or build from scratch?"
    } else if (input.includes("team") || input.includes("collaborate")) {
      return "Collaboration is key! You can invite team members by sharing your project link or using the 'Invite' button on your project page."
    } else if (input.includes("learn") || input.includes("course")) {
      return "We have many learning resources available. Check out the Learn section for courses on web development, AI, and more!"
    } else if (input.includes("hackathon")) {
      return "There are 3 upcoming hackathons you might be interested in! Would you like me to show you the details?"
    } else if (input.includes("mentor")) {
      return "Finding a mentor can accelerate your growth! Browse our mentor directory to find someone with expertise in your area of interest."
    } else if (input.includes("hello") || input.includes("hi")) {
      return "Hello! I'm your AI assistant. I can help with projects, finding resources, or connecting with the community. What would you like to know?"
    } else {
      return "I'm here to help with your projects, learning, and collaboration needs. Could you provide more details about what you're looking for?"
    }
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg z-50"
        size="icon"
      >
        <Bot className="h-6 w-6" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px] h-[600px] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-purple-600" />
              AI Co-pilot
            </DialogTitle>
            <DialogDescription>Your personal assistant for projects and learning</DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[80%] rounded-lg px-4 py-2",
                    message.role === "user" ? "bg-purple-600 text-white" : "bg-muted",
                  )}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg px-4 py-2 bg-muted">
                  <div className="flex space-x-1">
                    <div
                      className="h-2 w-2 rounded-full bg-purple-400 animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="h-2 w-2 rounded-full bg-purple-400 animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="h-2 w-2 rounded-full bg-purple-400 animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex-row items-center space-x-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend()
                }
              }}
            />
            <Button onClick={handleSend} className="bg-purple-600 hover:bg-purple-700">
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
