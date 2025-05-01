"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Clock, Code, FileText, Play, Star, Users, Award, CheckCircle } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface CourseDetailModalProps {
  course: any
  open: boolean
  onClose: () => void
}

export function CourseDetailModal({ course, open, onClose }: CourseDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [expandedModule, setExpandedModule] = useState<string | null>("1")
  const { toast } = useToast()

  // Calculate total and completed lessons
  const totalLessons = course.modules?.reduce((acc, module) => acc + module.lessons?.length || 0, 0) || 0
  const completedLessons =
    course.modules?.reduce(
      (acc, module) => acc + (module.lessons?.filter((lesson) => lesson.completed)?.length || 0),
      0,
    ) || 0

  const handleUnlockCourse = () => {
    toast({
      title: "Course Unlocked",
      description: `You have successfully unlocked "${course.title}" for ${course.xpCost} XP!`,
      variant: "success",
    })
    onClose()
  }

  const handleContinueLearning = () => {
    toast({
      title: "Continuing Course",
      description: "Resuming your progress in the course.",
      variant: "default",
    })
    onClose()
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl border-border/50 bg-black/20 backdrop-blur-sm max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{course.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-2 text-sm">
            {course.rating && (
              <>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="ml-1 font-medium">{course.rating}</span>
                </div>
                <span className="text-muted-foreground">•</span>
              </>
            )}
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              <span>{course.students || "0"} students</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{course.duration}</span>
            </div>
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="bg-black/30 w-full justify-start">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="instructor">Instructor</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            {/* Course Banner */}
            <div className="relative h-48 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute text-white font-mono text-opacity-20"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      fontSize: `${Math.random() * 20 + 10}px`,
                      transform: `rotate(${Math.random() * 360}deg)`,
                    }}
                  >
                    &lt;/&gt;
                  </div>
                ))}
              </div>
              <Play className="h-16 w-16 text-white opacity-80" />
            </div>

            {/* Course Progress (if enrolled) */}
            {course.progress > 0 && (
              <Card className="border-border/50 bg-black/30">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>
                        {completedLessons} of {totalLessons} lessons completed
                      </span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">About This Course</h3>
              <p>{course.description}</p>
              <p>
                This comprehensive course will take you from the basics to advanced concepts, with hands-on projects and
                real-world examples. You'll gain practical experience that you can immediately apply to your own work.
              </p>

              {/* Course Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 mr-2 text-primary" />
                  <div>
                    <h4 className="font-medium">Self-Paced Learning</h4>
                    <p className="text-sm text-muted-foreground">Learn at your own pace with lifetime access</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <FileText className="h-5 w-5 mr-2 text-primary" />
                  <div>
                    <h4 className="font-medium">Comprehensive Resources</h4>
                    <p className="text-sm text-muted-foreground">Access to code samples and documentation</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Code className="h-5 w-5 mr-2 text-primary" />
                  <div>
                    <h4 className="font-medium">Hands-On Projects</h4>
                    <p className="text-sm text-muted-foreground">Build real applications as you learn</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="h-5 w-5 mr-2 text-primary" />
                  <div>
                    <h4 className="font-medium">Earn XP & Certificate</h4>
                    <p className="text-sm text-muted-foreground">Get {course.xpCost} XP upon completion</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {course.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="bg-black/30">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Action Button */}
            <div className="flex justify-center mt-6">
              {course.progress > 0 ? (
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  onClick={handleContinueLearning}
                >
                  Continue Learning
                </Button>
              ) : (
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  onClick={handleUnlockCourse}
                >
                  Unlock for {course.xpCost} XP
                </Button>
              )}
            </div>
          </TabsContent>

          <TabsContent value="curriculum" className="mt-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Course Content</h3>
                <div className="text-sm text-muted-foreground">
                  {course.modules?.length || 0} modules • {totalLessons} lessons • {course.duration} total
                </div>
              </div>

              {/* Modules Accordion */}
              <div className="space-y-2">
                {course.modules?.map((module, moduleIndex) => (
                  <Card key={moduleIndex} className={expandedModule === `${moduleIndex + 1}` ? "border-primary" : ""}>
                    <CardHeader className="py-3 cursor-pointer" onClick={() => toggleModule(`${moduleIndex + 1}`)}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {module.completed ? (
                            <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                          ) : (
                            <div className="h-5 w-5 mr-2 rounded-full border-2 border-muted-foreground flex items-center justify-center text-xs">
                              {moduleIndex + 1}
                            </div>
                          )}
                          <CardTitle className="text-base">{module.title}</CardTitle>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {module.duration}
                        </div>
                      </div>
                    </CardHeader>

                    {expandedModule === `${moduleIndex + 1}` && (
                      <CardContent className="pt-0">
                        <ul className="space-y-2">
                          {module.lessons?.map((lesson, lessonIndex) => (
                            <li
                              key={lessonIndex}
                              className={`flex items-center justify-between p-2 rounded-md ${
                                lesson.completed ? "bg-muted/30" : "hover:bg-muted/20"
                              } cursor-pointer`}
                            >
                              <div className="flex items-center">
                                {lesson.completed ? (
                                  <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                                ) : (
                                  <Play className="h-4 w-4 mr-2 text-primary" />
                                )}
                                <span className="text-sm">{lesson.title}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="instructor" className="mt-4">
            <div className="space-y-6">
              <h3 className="text-lg font-medium">Meet Your Instructor</h3>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <Card className="border-border/50 bg-black/30">
                    <CardContent className="p-6 flex flex-col items-center">
                      <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage
                          src={course.instructor?.avatarSrc || "/placeholder.svg?height=96&width=96"}
                          alt={course.instructor?.name}
                        />
                        <AvatarFallback>{course.instructor?.name?.charAt(0) || "I"}</AvatarFallback>
                      </Avatar>
                      <h4 className="text-xl font-medium">{course.instructor?.name}</h4>
                      <p className="text-sm text-muted-foreground">{course.instructor?.role}</p>
                      <div className="flex items-center mt-2">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="ml-1 text-sm">4.9 Instructor Rating</span>
                      </div>
                      <div className="flex items-center mt-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="ml-1 text-sm">3,245 Students</span>
                      </div>
                      <div className="flex items-center mt-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="ml-1 text-sm">6 Courses</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="md:w-2/3">
                  <Card className="border-border/50 bg-black/30 h-full">
                    <CardHeader>
                      <CardTitle className="text-lg">About the Instructor</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4">
                        {course.instructor?.name} is a passionate educator and industry expert with over 8 years of
                        professional experience. They specialize in {course.tags?.[0]} and have helped thousands of
                        students master complex technical concepts.
                      </p>
                      <p className="mb-4">
                        Their teaching approach focuses on practical, hands-on learning with real-world examples that
                        help students build job-ready skills. They're known for breaking down complex topics into
                        easy-to-understand lessons.
                      </p>
                      <p>
                        When not teaching, they work as a {course.instructor?.role} and contribute to open-source
                        projects. They're committed to helping students achieve their learning goals and advance their
                        careers.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Student Reviews</h3>
                <div className="flex items-center">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-5 w-5 ${
                          star <= Math.round(course.rating || 4.5) ? "text-yellow-500 fill-yellow-500" : "text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 font-medium">{course.rating || 4.5}</span>
                  <span className="ml-1 text-muted-foreground">({course.reviews?.length || 342} reviews)</span>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {[
                  {
                    id: "r1",
                    user: "Alex M.",
                    avatar: "/placeholder.svg?height=40&width=40&text=AM",
                    rating: 5,
                    date: "2 months ago",
                    comment:
                      "This course completely transformed my understanding of the subject. The projects are practical and the explanations are clear.",
                  },
                  {
                    id: "r2",
                    user: "Jamie L.",
                    avatar: "/placeholder.svg?height=40&width=40&text=JL",
                    rating: 4,
                    date: "3 months ago",
                    comment:
                      "Great content and well-structured. I would have liked more advanced topics, but overall it's excellent for beginners and intermediates.",
                  },
                  {
                    id: "r3",
                    user: "Taylor K.",
                    avatar: "/placeholder.svg?height=40&width=40&text=TK",
                    rating: 5,
                    date: "1 month ago",
                    comment:
                      "The instructor explains complex concepts in a way that's easy to understand. The hands-on approach really helped me learn quickly.",
                  },
                ].map((review) => (
                  <Card key={review.id} className="border-border/50 bg-black/30">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Avatar className="h-8 w-8 mr-2">
                            <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.user} />
                            <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-sm">{review.user}</CardTitle>
                            <CardDescription className="text-xs">{review.date}</CardDescription>
                          </div>
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{review.comment}</p>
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
