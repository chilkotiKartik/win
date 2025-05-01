"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, Download, Play, Save, Share2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

// Mock code snippets
const mockCodeSnippets = {
  javascript: `// Matrix-like animation in JavaScript
function createMatrixEffect(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const characters = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";
  const columns = Math.floor(canvas.width / 20);
  const drops = [];
  
  // Initialize drops
  for (let i = 0; i < columns; i++) {
    drops[i] = Math.floor(Math.random() * -canvas.height);
  }
  
  // Draw matrix rain
  function draw() {
    // Add semi-transparent black background
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set text color and font
    ctx.fillStyle = "#0F0"; // Matrix green
    ctx.font = "15px monospace";
    
    // Draw characters
    for (let i = 0; i < drops.length; i++) {
      const text = characters.charAt(Math.floor(Math.random() * characters.length));
      const x = i * 20;
      const y = drops[i] * 20;
      
      ctx.fillText(text, x, y);
      
      // Move the drop down
      drops[i]++;
      
      // Reset drop to top with random delay
      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
    }
    
    requestAnimationFrame(draw);
  }
  
  draw();
}`,
  typescript: `// Smart matchmaking algorithm in TypeScript
interface User {
  id: string;
  name: string;
  skills: string[];
  interests: string[];
  availability: string[];
  timezone: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  teamSize: number;
  currentMembers: User[];
}

function calculateMatchScore(user: User, project: Project): number {
  let score = 0;
  
  // Skill match (most important)
  const skillMatchCount = user.skills.filter(skill => 
    project.requiredSkills.includes(skill)
  ).length;
  
  const skillMatchPercentage = skillMatchCount / project.requiredSkills.length;
  score += skillMatchPercentage * 60; // Skills are 60% of the score
  
  // Team composition (complementary skills)
  const existingTeamSkills = project.currentMembers.flatMap(member => member.skills);
  const uniqueSkillsCount = user.skills.filter(skill => 
    !existingTeamSkills.includes(skill) && project.requiredSkills.includes(skill)
  ).length;
  
  score += (uniqueSkillsCount / project.requiredSkills.length) * 30; // 30% of the score
  
  // Interest alignment
  const projectKeywords = project.description.toLowerCase().split(' ');
  const interestMatchCount = user.interests.filter(interest =>
    projectKeywords.includes(interest.toLowerCase())
  ).length;
  
  score += (interestMatchCount / user.interests.length) * 10; // 10% of the score
  
  return Math.min(Math.round(score), 100); // Cap at 100%
}`,
  python: `# AI-powered project recommendation system
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class ProjectRecommender:
    def __init__(self):
        self.projects = []
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.project_vectors = None
        
    def add_project(self, project):
        """Add a project to the recommendation system."""
        self.projects.append(project)
        # Recalculate vectors when projects change
        self._calculate_vectors()
        
    def _calculate_vectors(self):
        """Calculate TF-IDF vectors for all projects."""
        if not self.projects:
            return
            
        # Combine title, description, and tags for better matching
        project_texts = [
            f"{p['title']} {p['description']} {' '.join(p['tags'])}"
            for p in self.projects
        ]
        
        self.project_vectors = self.vectorizer.fit_transform(project_texts)
        
    def get_recommendations(self, user_profile, top_n=5):
        """Get project recommendations for a user."""
        if not self.projects or self.project_vectors is None:
            return []
            
        # Create a user vector from their skills and interests
        user_text = f"{' '.join(user_profile['skills'])} {' '.join(user_profile['interests'])}"
        user_vector = self.vectorizer.transform([user_text])
        
        # Calculate similarity scores
        similarity_scores = cosine_similarity(user_vector, self.project_vectors).flatten()
        
        # Get top N project indices
        top_indices = similarity_scores.argsort()[-top_n:][::-1]
        
        # Return recommended projects with scores
        recommendations = [
            {
                **self.projects[i],
                'match_score': int(similarity_scores[i] * 100)
            }
            for i in top_indices
        ]
        
        return recommendations`,
}

interface CodeEditorProps {
  className?: string
}

export function CodeEditor({ className }: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState("javascript")
  const [code, setCode] = useState(mockCodeSnippets.javascript)
  const [isRunning, setIsRunning] = useState(false)
  const [output, setOutput] = useState("")
  const { toast } = useToast()

  // Update code when tab changes
  useEffect(() => {
    setCode(mockCodeSnippets[activeTab as keyof typeof mockCodeSnippets])
  }, [activeTab])

  const handleRun = () => {
    setIsRunning(true)
    setOutput("")

    // Simulate code execution with a typing effect
    let outputText = ""
    if (activeTab === "javascript") {
      outputText =
        "Running matrix animation...\n> Canvas initialized\n> Matrix effect started\n> Animation running at 60fps"
    } else if (activeTab === "typescript") {
      outputText =
        "Calculating match scores...\n> Processing 24 users\n> Processing 12 projects\n> Found 8 high-quality matches (score > 85%)\n> Recommendation engine ready"
    } else if (activeTab === "python") {
      outputText =
        "Initializing AI recommendation system...\n> Loading project database\n> Vectorizing project descriptions\n> Calculating TF-IDF matrices\n> Recommendation system ready\n> Top match: 'AI Co-Pilot Builder' (95% match)"
    }

    let i = 0
    const typingInterval = setInterval(() => {
      if (i < outputText.length) {
        setOutput((prev) => prev + outputText.charAt(i))
        i++
      } else {
        clearInterval(typingInterval)
        setIsRunning(false)
      }
    }, 30)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    toast({
      title: "Code Copied",
      description: "The code has been copied to your clipboard.",
      variant: "success",
    })
  }

  const handleSave = () => {
    toast({
      title: "Code Saved",
      description: "Your code has been saved to your workspace.",
      variant: "success",
    })
  }

  const handleShare = () => {
    toast({
      title: "Code Shared",
      description: "A shareable link has been copied to your clipboard.",
      variant: "success",
    })
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    const file = new Blob([code], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `code-snippet.${activeTab === "python" ? "py" : activeTab}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    toast({
      title: "Code Downloaded",
      description: `The ${activeTab} code has been downloaded.`,
      variant: "success",
    })
  }

  return (
    <div className={cn("space-y-6", className)} id="code-editor">
      <Card className="border-border/50 bg-black/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Collaborative Code Editor</CardTitle>
          <CardDescription>Write, run, and share code with your team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="javascript" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-black/30 border border-border/50">
              <TabsTrigger value="javascript" className="data-[state=active]:bg-purple-600">
                JavaScript
              </TabsTrigger>
              <TabsTrigger value="typescript" className="data-[state=active]:bg-purple-600">
                TypeScript
              </TabsTrigger>
              <TabsTrigger value="python" className="data-[state=active]:bg-purple-600">
                Python
              </TabsTrigger>
            </TabsList>

            <div className="mt-4 relative">
              <pre className="p-4 rounded-lg bg-black/50 text-sm font-mono overflow-x-auto max-h-80 overflow-y-auto">
                <code className="text-green-400">{code}</code>
              </pre>
              <div className="absolute top-2 right-2 flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7 bg-black/30" onClick={handleCopy}>
                  <Copy className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {output && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4">
                <div className="p-4 rounded-lg bg-black/30 border border-border/50">
                  <h4 className="text-sm font-medium mb-2">Output</h4>
                  <pre className="text-xs font-mono text-green-400 whitespace-pre-wrap">
                    {output}
                    {isRunning && <span className="inline-block w-2 h-4 bg-green-500 ml-1 animate-pulse"></span>}
                  </pre>
                </div>
              </motion.div>
            )}
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between border-t border-border/50 pt-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1" onClick={handleSave}>
              <Save className="h-3.5 w-3.5" />
              Save
            </Button>
            <Button variant="outline" size="sm" className="gap-1" onClick={handleShare}>
              <Share2 className="h-3.5 w-3.5" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="gap-1" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
          </div>
          <Button
            size="sm"
            className="gap-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            onClick={handleRun}
            disabled={isRunning}
          >
            <Play className="h-3.5 w-3.5" />
            Run Code
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
