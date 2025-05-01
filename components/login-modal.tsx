"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { useUser } from "@/components/user-provider"

interface LoginModalProps {
  open: boolean
  onClose: () => void
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [tab, setTab] = useState("login")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { login } = useUser()

  const handleDemoLogin = () => {
    setLoading(true)
    setTimeout(() => {
      login({
        id: "1",
        name: "Alex Developer",
        email: "demo@collabsphere.com",
        avatar: "/placeholder.svg?height=96&width=96",
      })
      setLoading(false)
      onClose()
      router.push("/dashboard")
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-border/50 bg-black/20 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Welcome to Collab-Sphere X</DialogTitle>
        </DialogHeader>

        <Tabs value={tab} onValueChange={setTab} className="mt-4">
          <TabsList className="grid grid-cols-2 bg-black/30">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="Enter your email"
                defaultValue="demo@collabsphere.com"
                className="bg-black/30 border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                defaultValue="1234"
                className="bg-black/30 border-border/50"
              />
            </div>
            <Button
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={handleDemoLogin}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              <span>Demo credentials are pre-filled for you</span>
            </div>
          </TabsContent>

          <TabsContent value="register" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your name" className="bg-black/30 border-border/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-email">Email</Label>
              <Input id="register-email" placeholder="Enter your email" className="bg-black/30 border-border/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-password">Password</Label>
              <Input
                id="register-password"
                type="password"
                placeholder="Create a password"
                className="bg-black/30 border-border/50"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              Create Account
            </Button>
          </TabsContent>
        </Tabs>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" className="bg-black/30">
              GitHub
            </Button>
            <Button variant="outline" className="bg-black/30">
              Google
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
