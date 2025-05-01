"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Check, Code, GitPullRequest, MessageSquare, Star, Trophy, X } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock notifications data
const mockNotifications = [
  {
    id: "n1",
    type: "achievement",
    title: "Achievement Unlocked",
    message: "You've earned the 'First Contribution' achievement!",
    icon: Trophy,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/20",
    time: "Just now",
    read: false,
  },
  {
    id: "n2",
    type: "project",
    title: "Project Update",
    message: "Your pull request for 'AI Co-Pilot Builder' has been approved!",
    icon: GitPullRequest,
    color: "text-green-500",
    bgColor: "bg-green-500/20",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: "n3",
    type: "message",
    title: "New Message",
    message: "Sarah Chen sent you a message about the UI design project.",
    icon: MessageSquare,
    color: "text-blue-500",
    bgColor: "bg-blue-500/20",
    time: "1 hour ago",
    read: false,
    user: {
      name: "Sarah Chen",
      avatar: "/placeholder.svg?height=40&width=40&text=SC",
    },
  },
  {
    id: "n4",
    type: "xp",
    title: "XP Earned",
    message: "You've earned 150 XP for completing the 'Fix a Bug' quest!",
    icon: Star,
    color: "text-purple-500",
    bgColor: "bg-purple-500/20",
    time: "2 hours ago",
    read: true,
  },
  {
    id: "n5",
    type: "challenge",
    title: "Challenge Completed",
    message: "You've successfully completed the 'Optimize API Performance' challenge!",
    icon: Code,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/20",
    time: "Yesterday",
    read: true,
  },
]

interface NotificationSystemProps {
  className?: string
}

export function NotificationSystem({ className }: NotificationSystemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  const [activeNotification, setActiveNotification] = useState<string | null>(null)
  const [showPopup, setShowPopup] = useState(false)
  const [popupNotification, setPopupNotification] = useState<(typeof mockNotifications)[0] | null>(null)

  const unreadCount = notifications.filter((n) => !n.read).length

  // Simulate receiving a new notification
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotification = {
        id: `n${notifications.length + 1}`,
        type: "project",
        title: "New Project Match",
        message: "We've found a new project that matches your skills: 'Web3 Wallet Integration'",
        icon: Code,
        color: "text-pink-500",
        bgColor: "bg-pink-500/20",
        time: "Just now",
        read: false,
      }

      setNotifications([newNotification, ...notifications])
      setPopupNotification(newNotification)
      setShowPopup(true)

      // Hide popup after 5 seconds
      setTimeout(() => {
        setShowPopup(false)
      }, 5000)
    }, 10000)

    return () => clearTimeout(timer)
  }, [notifications])

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleClearNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  return (
    <>
      {/* Notification Bell */}
      <div className={cn("relative", className)}>
        <button
          className="relative p-2 rounded-full hover:bg-black/20 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Notification Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-80 sm:w-96 bg-black/90 backdrop-blur-md border border-border rounded-lg shadow-xl z-50"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-medium">Notifications</h3>
                <div className="flex items-center gap-2">
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                    onClick={handleMarkAllAsRead}
                  >
                    Mark all as read
                  </button>
                </div>
              </div>
              <div className="max-h-[60vh] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">
                    <p>No notifications</p>
                  </div>
                ) : (
                  <div>
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={cn(
                          "p-4 border-b border-border hover:bg-black/30 transition-colors relative",
                          !notification.read && "bg-black/40",
                          activeNotification === notification.id && "bg-black/50",
                        )}
                        onMouseEnter={() => setActiveNotification(notification.id)}
                        onMouseLeave={() => setActiveNotification(null)}
                      >
                        <div className="flex gap-3">
                          {notification.user ? (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={notification.user.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {notification.user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          ) : (
                            <div
                              className={cn(
                                "h-10 w-10 rounded-full flex items-center justify-center",
                                notification.bgColor,
                              )}
                            >
                              <notification.icon className={cn("h-5 w-5", notification.color)} />
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <h4 className="text-sm font-medium">{notification.title}</h4>
                              <span className="text-xs text-muted-foreground">{notification.time}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                          </div>
                        </div>
                        {activeNotification === notification.id && (
                          <div className="absolute top-2 right-2 flex gap-1">
                            {!notification.read && (
                              <button
                                className="h-6 w-6 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
                                onClick={() => handleMarkAsRead(notification.id)}
                                title="Mark as read"
                              >
                                <Check className="h-3 w-3" />
                              </button>
                            )}
                            <button
                              className="h-6 w-6 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
                              onClick={() => handleClearNotification(notification.id)}
                              title="Clear notification"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Notification Popup */}
      <AnimatePresence>
        {showPopup && popupNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            transition={{ duration: 0.3, type: "spring" }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-md border border-border rounded-lg shadow-xl z-50 p-4 w-80 sm:w-96"
          >
            <div className="flex gap-3">
              <div className={cn("h-10 w-10 rounded-full flex items-center justify-center", popupNotification.bgColor)}>
                <popupNotification.icon className={cn("h-5 w-5", popupNotification.color)} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="text-sm font-medium">{popupNotification.title}</h4>
                  <button onClick={() => setShowPopup(false)}>
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">{popupNotification.message}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
