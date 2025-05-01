"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { FileCode, GitBranch, GitPullRequest, MessageSquare, Star, Users } from "lucide-react"
import { CodeEditor } from "@/components/code-editor"
import { useToast } from "@/components/ui/use-toast"

interface ProjectDetailModalProps {
  project: any
  open: boolean
  onClose: () => void
}

export function ProjectDetailModal({ project, open, onClose }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [message, setMessage] = useState("")
  const { toast } = useToast()

  const handleJoinProject = () => {
    toast({
      title: "Project Joined",
      description: "You have successfully joined the project!",
      variant: "success",
    })
    onClose()
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      toast({
        title: "Message Sent",
        description: "Your message has been sent to the project team.",
        variant: "success",
      })
      setMessage("")
    }
  }

  const sampleCode = `// Sample code from the project
import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    // Fetch data from API
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div className="app">
      <h1>${project.title}</h1>
      <div className="data-container">
        {data.map(item => (
          <div key={item.id} className="item">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;`

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl border-border/50 bg-black/20 backdrop-blur-sm max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="bg-black/30 w-full justify-start">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="discussion">Discussion</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <div className="space-y-4">
              <p className="text-muted-foreground">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string, index: number) => (
                  <Badge key={index} variant="outline" className="bg-black/30">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Card className="border-border/50 bg-black/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Project Progress</CardTitle>
                  <CardDescription>Current completion status</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2 bg-purple-950" />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-purple-900/50 flex items-center justify-center">
                      <Users className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Contributors</p>
                      <p className="text-xl font-bold">{project.contributors}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-pink-900/50 flex items-center justify-center">
                      <Star className="h-5 w-5 text-pink-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">XP Reward</p>
                      <p className="text-xl font-bold">{project.xp}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-900/50 flex items-center justify-center">
                      <GitPullRequest className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Pull Requests</p>
                      <p className="text-xl font-bold">24</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-center mt-4">
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  onClick={handleJoinProject}
                >
                  Join Project
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="code" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-1 space-y-2">
                <h3 className="font-medium">Project Files</h3>
                <div className="bg-black/30 rounded-md p-2 space-y-1">
                  <div className="flex items-center gap-2 p-2 rounded hover:bg-black/20 cursor-pointer">
                    <FileCode className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">App.js</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded hover:bg-black/20 cursor-pointer">
                    <FileCode className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">index.js</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded hover:bg-black/20 cursor-pointer">
                    <FileCode className="h-4 w-4 text-green-400" />
                    <span className="text-sm">styles.css</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded hover:bg-black/20 cursor-pointer">
                    <FileCode className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm">utils.js</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded hover:bg-black/20 cursor-pointer">
                    <FileCode className="h-4 w-4 text-pink-400" />
                    <span className="text-sm">components/</span>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileCode className="h-4 w-4 text-blue-400" />
                    <span>App.js</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="h-8 gap-1">
                      <GitBranch className="h-4 w-4" />
                      main
                    </Button>
                  </div>
                </div>
                <CodeEditor code={sampleCode} language="javascript" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="discussion" className="mt-4 space-y-4">
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40&text=JD" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">John Doe</span>
                      <span className="text-xs text-muted-foreground">2 days ago</span>
                    </div>
                    <p className="text-sm mt-1">
                      I've been working on the authentication module and I'm having some issues with the token refresh
                      logic. Has anyone else encountered this?
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 ml-10">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40&text=AS" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Alice Smith</span>
                      <span className="text-xs text-muted-foreground">1 day ago</span>
                    </div>
                    <p className="text-sm mt-1">
                      Yes, I had the same issue. You need to check the expiration time before attempting to refresh.
                      I'll send you a code snippet that worked for me.
                    </p>
                    <div className="mt-2 bg-black/20 p-2 rounded text-xs font-mono">
                      <pre>
                        {`const refreshToken = () => {
  const expTime = getTokenExpiration();
  if (Date.now() >= expTime - 60000) {
    // Refresh if less than 1 minute left
    return api.refreshToken();
  }
  return Promise.resolve(currentToken);
};`}
                      </pre>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40&text=RJ" />
                    <AvatarFallback>RJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Robert Johnson</span>
                      <span className="text-xs text-muted-foreground">12 hours ago</span>
                    </div>
                    <p className="text-sm mt-1">
                      I've created a PR for the new dashboard UI. Could someone please review it when they have time?
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Avatar>
                  <AvatarImage src="/placeholder.svg?height=40&width=40" />
                  <AvatarFallback>You</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea
                    placeholder="Write a message..."
                    className="bg-black/30 border-border/50 min-h-24"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <div className="flex justify-end mt-2">
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                      onClick={handleSendMessage}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="team" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Sarah Chen", role: "Project Lead", avatar: "SC" },
                { name: "Mike Johnson", role: "Backend Developer", avatar: "MJ" },
                { name: "Priya Sharma", role: "UI/UX Designer", avatar: "PS" },
                { name: "David Kim", role: "Frontend Developer", avatar: "DK" },
                { name: "Alex Rodriguez", role: "Data Scientist", avatar: "AR" },
                { name: "Emma Wilson", role: "QA Engineer", avatar: "EW" },
              ].map((member, index) => (
                <Card key={index} className="border-border/50 bg-black/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${member.avatar}`} />
                      <AvatarFallback>{member.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-4">
              <Button variant="outline" className="gap-2">
                <Users className="h-4 w-4" />
                Invite Team Member
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
