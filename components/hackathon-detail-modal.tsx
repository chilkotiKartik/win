"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Trophy, Users } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface HackathonDetailModalProps {
  hackathon: any
  open: boolean
  onClose: () => void
}

export function HackathonDetailModal({ hackathon, open, onClose }: HackathonDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast()

  const handleJoinHackathon = () => {
    toast({
      title: "Hackathon Joined",
      description: "You have successfully registered for the hackathon!",
      variant: "success",
    })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl border-border/50 bg-black/20 backdrop-blur-sm max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{hackathon.title}</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="bg-black/30 w-full justify-start">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="teams">Teams</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="prizes">Prizes</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {hackathon.tags.map((tag: string, index: number) => (
                  <Badge key={index} variant="outline" className="bg-black/30">
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-muted-foreground">{hackathon.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-purple-900/50 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{hackathon.date}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-pink-900/50 flex items-center justify-center">
                      <Users className="h-5 w-5 text-pink-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Participants</p>
                      <p className="font-medium">{hackathon.participants}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-yellow-900/50 flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Prizes</p>
                      <p className="font-medium">{hackathon.prizes}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-border/50 bg-black/30">
                <CardHeader>
                  <CardTitle className="text-lg">Organizer</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{hackathon.organizer}</p>
                  <p className="text-sm text-muted-foreground mt-1">Location: {hackathon.location}</p>
                </CardContent>
              </Card>

              <div className="flex justify-center mt-4">
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  onClick={handleJoinHackathon}
                >
                  Register for Hackathon
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="teams" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "Code Wizards",
                  members: [
                    { name: "Sarah Chen", role: "Team Lead", avatar: "SC" },
                    { name: "Mike Johnson", role: "Backend Developer", avatar: "MJ" },
                    { name: "Priya Sharma", role: "UI/UX Designer", avatar: "PS" },
                  ],
                  openings: ["Frontend Developer", "Data Scientist"],
                },
                {
                  name: "Byte Busters",
                  members: [
                    { name: "David Kim", role: "Full-Stack Developer", avatar: "DK" },
                    { name: "Emma Wilson", role: "ML Engineer", avatar: "EW" },
                  ],
                  openings: ["UI/UX Designer", "Backend Developer", "Mobile Developer"],
                },
                {
                  name: "Quantum Coders",
                  members: [
                    { name: "Alex Rodriguez", role: "Project Manager", avatar: "AR" },
                    { name: "James Wilson", role: "DevOps Engineer", avatar: "JW" },
                    { name: "Lisa Chen", role: "Frontend Developer", avatar: "LC" },
                  ],
                  openings: ["Backend Developer"],
                },
                {
                  name: "Tech Titans",
                  members: [
                    { name: "Robert Johnson", role: "AI Specialist", avatar: "RJ" },
                    { name: "Sophia Lee", role: "UI/UX Designer", avatar: "SL" },
                  ],
                  openings: ["Full-Stack Developer", "Mobile Developer", "Data Analyst"],
                },
              ].map((team, index) => (
                <Card key={index} className="border-border/50 bg-black/30">
                  <CardHeader>
                    <CardTitle className="text-lg">{team.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">Team Members</h4>
                      <div className="space-y-2">
                        {team.members.map((member, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={`/placeholder.svg?height=24&width=24&text=${member.avatar}`} />
                              <AvatarFallback>{member.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{member.name}</span>
                            <span className="text-xs text-muted-foreground">({member.role})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">Looking for</h4>
                      <div className="flex flex-wrap gap-1">
                        {team.openings.map((role, i) => (
                          <Badge key={i} variant="outline" className="bg-black/20">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button variant="outline" size="sm" className="w-full">
                      Request to Join
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-center mt-4">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                Create New Team
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="mt-4 space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-8">
                {hackathon.timeline.map((event: any, index: number) => (
                  <div key={index} className="relative pl-10">
                    <div className="absolute left-0 top-1.5 h-8 w-8 rounded-full bg-purple-900/50 flex items-center justify-center z-10">
                      <Clock className="h-4 w-4 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-medium">{event.event}</h3>
                      <p className="text-sm text-muted-foreground">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prizes" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-border/50 bg-gradient-to-b from-yellow-900/30 to-black/30">
                <CardHeader>
                  <CardTitle className="text-center">
                    <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                    1st Place
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold">$5,000</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Plus mentorship opportunities and featured project showcase
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-gradient-to-b from-slate-700/30 to-black/30">
                <CardHeader>
                  <CardTitle className="text-center">
                    <Trophy className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    2nd Place
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold">$3,000</p>
                  <p className="text-sm text-muted-foreground mt-2">Plus featured project showcase</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-gradient-to-b from-amber-900/30 to-black/30">
                <CardHeader>
                  <CardTitle className="text-center">
                    <Trophy className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                    3rd Place
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold">$1,500</p>
                  <p className="text-sm text-muted-foreground mt-2">Plus featured project showcase</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border/50 bg-black/30 mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Special Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Best UI/UX Design</h3>
                    <p className="text-sm text-muted-foreground">For the most intuitive and beautiful user interface</p>
                  </div>
                  <Badge className="bg-purple-900/50 hover:bg-purple-900/70">$500</Badge>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Most Innovative Use of AI</h3>
                    <p className="text-sm text-muted-foreground">For creative application of artificial intelligence</p>
                  </div>
                  <Badge className="bg-blue-900/50 hover:bg-blue-900/70">$500</Badge>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">Best Social Impact</h3>
                    <p className="text-sm text-muted-foreground">For projects addressing important social challenges</p>
                  </div>
                  <Badge className="bg-green-900/50 hover:bg-green-900/70">$500</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
