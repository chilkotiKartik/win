"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Languages, MessageSquare, Star, Users } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface MentorDetailModalProps {
  mentor: any
  open: boolean
  onClose: () => void
}

export function MentorDetailModal({ mentor, open, onClose }: MentorDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedSession, setSelectedSession] = useState<string | null>(null)
  const { toast } = useToast()

  const handleConnectMentor = () => {
    toast({
      title: "Request Sent",
      description: "Your mentorship request has been sent!",
      variant: "success",
    })
    onClose()
  }

  const handleBookSession = () => {
    if (!selectedSession) {
      toast({
        title: "Please Select a Time",
        description: "You need to select a time slot to book a session.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Session Booked",
      description: `Your session has been booked for ${selectedSession}!`,
      variant: "success",
    })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl border-border/50 bg-black/20 backdrop-blur-sm max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{mentor.name}</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="bg-black/30 w-full justify-start">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sessions">Book a Session</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 flex flex-col items-center">
                <Avatar className="h-32 w-32 border-4 border-purple-500/30">
                  <AvatarImage src={mentor.avatarSrc || "/placeholder.svg"} />
                  <AvatarFallback className="text-3xl">{mentor.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="mt-4 text-center">
                  <h2 className="text-xl font-bold">{mentor.name}</h2>
                  <p className="text-muted-foreground">{mentor.role}</p>

                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm ml-1">{mentor.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm ml-1">{mentor.students} students</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
                      onClick={handleConnectMentor}
                    >
                      <MessageSquare className="h-4 w-4" />
                      Connect
                    </Button>
                  </div>
                </div>
              </div>

              <div className="md:w-2/3 space-y-4">
                <Card className="border-border/50 bg-black/30">
                  <CardHeader>
                    <CardTitle className="text-lg">About</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{mentor.bio}</p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-border/50 bg-black/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Expertise</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {mentor.expertise.map((skill: string, index: number) => (
                          <Badge key={index} variant="outline" className="bg-black/20">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 bg-black/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Languages</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <Languages className="h-4 w-4 text-muted-foreground" />
                        <span>{mentor.languages.join(", ")}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 bg-black/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Availability</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{mentor.availability}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border/50 bg-black/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">XP Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{mentor.xpCost} XP per session</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="sessions" className="mt-4 space-y-4">
            <Card className="border-border/50 bg-black/30">
              <CardHeader>
                <CardTitle className="text-lg">Book a Mentoring Session</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Select a time slot that works for you. Each session is 30 minutes long.
                </p>

                <div className="space-y-4">
                  <h4 className="font-medium text-sm">Available Time Slots</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                      "Mon, May 15 - 10:00 AM",
                      "Mon, May 15 - 2:00 PM",
                      "Tue, May 16 - 11:00 AM",
                      "Wed, May 17 - 3:00 PM",
                      "Thu, May 18 - 1:00 PM",
                      "Fri, May 19 - 9:00 AM",
                    ].map((slot) => (
                      <Button
                        key={slot}
                        variant={selectedSession === slot ? "default" : "outline"}
                        className={`justify-start ${selectedSession === slot ? "bg-purple-600 hover:bg-purple-700" : "bg-black/30"}`}
                        onClick={() => setSelectedSession(slot)}
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        <span className="text-xs">{slot}</span>
                      </Button>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <h4 className="font-medium text-sm mb-2">Session Details</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="bg-purple-900/30 text-purple-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mr-2">
                          1
                        </span>
                        <span>30-minute one-on-one video call</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-900/30 text-purple-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mr-2">
                          2
                        </span>
                        <span>Personalized advice and feedback</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-900/30 text-purple-400 rounded-full h-5 w-5 flex items-center justify-center text-xs mr-2">
                          3
                        </span>
                        <span>Follow-up resources and recommendations</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <p className="text-sm">Cost per session</p>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className="font-bold">{mentor.xpCost} XP</span>
                      </div>
                    </div>
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                      onClick={handleBookSession}
                    >
                      Book Session
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Student Reviews</h3>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="ml-1 font-medium">{mentor.rating}</span>
                  <span className="ml-1 text-muted-foreground">({mentor.students} students)</span>
                </div>
              </div>

              <Card className="border-border/50 bg-black/30">
                <CardContent className="p-4 space-y-4">
                  {[
                    {
                      name: "Alex Johnson",
                      avatar: "/placeholder.svg?height=40&width=40&text=AJ",
                      rating: 5,
                      date: "2 weeks ago",
                      comment:
                        "Incredible mentor! Helped me understand complex concepts in a simple way. Highly recommended!",
                    },
                    {
                      name: "Maria Garcia",
                      avatar: "/placeholder.svg?height=40&width=40&text=MG",
                      rating: 4,
                      date: "1 month ago",
                      comment:
                        "Very knowledgeable and patient. Gave me practical advice that I could immediately apply to my project.",
                    },
                    {
                      name: "David Kim",
                      avatar: "/placeholder.svg?height=40&width=40&text=DK",
                      rating: 5,
                      date: "3 months ago",
                      comment:
                        "One of the best mentors I've had. Explains things clearly and is always willing to help.",
                    },
                  ].map((review, index) => (
                    <div key={index} className="pb-4 border-b border-border/50 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Avatar className="h-8 w-8 mr-2">
                            <AvatarImage src={review.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{review.name}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3 w-3 ${star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm">{review.comment}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="mt-4 space-y-4">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Courses by {mentor.name}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: `${mentor.expertise[0]} Fundamentals`,
                    description: `A comprehensive introduction to ${mentor.expertise[0]} for beginners.`,
                    students: 245,
                    rating: 4.7,
                    xpCost: 800,
                    image: "/placeholder.svg?height=100&width=200&text=Course",
                  },
                  {
                    title: `Advanced ${mentor.expertise[0]}`,
                    description: `Take your ${mentor.expertise[0]} skills to the next level with advanced techniques.`,
                    students: 128,
                    rating: 4.9,
                    xpCost: 1200,
                    image: "/placeholder.svg?height=100&width=200&text=Course",
                  },
                ].map((course, index) => (
                  <Card key={index} className="border-border/50 bg-black/30 overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{course.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1 text-muted-foreground" />
                          <span>{course.students} students</span>
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500" />
                          <span>{course.rating}</span>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white mt-2">
                        Enroll for {course.xpCost} XP
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
