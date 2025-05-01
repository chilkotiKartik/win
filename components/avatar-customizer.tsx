"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Shirt, Crown, Download, RefreshCw, Sparkles } from "lucide-react"

// Avatar parts
const avatarParts = {
  face: ["default", "round", "square", "alien", "robot"],
  hair: ["none", "short", "long", "curly", "mohawk", "space-buns"],
  eyes: ["default", "round", "narrow", "star", "cool", "cyber"],
  mouth: ["smile", "neutral", "surprised", "cool", "pixel"],
  accessories: ["none", "glasses", "sunglasses", "monocle", "vr-headset"],
  clothing: ["tshirt", "hoodie", "suit", "space-suit", "hacker"],
  background: ["gradient", "stars", "matrix", "circuit", "code"],
}

// Color options
const colorOptions = {
  skin: ["#FFD3B6", "#FFAAA5", "#D8B5FF", "#A8E6CF", "#FDFFAB", "#3D85C6", "#00FF00"],
  hair: ["#000000", "#A52A2A", "#FFD700", "#FF69B4", "#800080", "#4682B4", "#00FF00"],
  eyes: ["#000000", "#0000FF", "#008000", "#800080", "#FF0000", "#FFD700"],
  clothing: ["#3D85C6", "#674EA7", "#FF0000", "#000000", "#FFFFFF", "#45818E", "#F6B26B"],
  background: ["#8E7CC3", "#674EA7", "#351C75", "#20124D", "#073763", "#0C343D", "#134F5C"],
}

// XP levels and rewards
const xpLevels = [
  { level: 1, xp: 0, rewards: ["Basic Avatar"] },
  { level: 5, xp: 500, rewards: ["Hair Styles", "Basic Accessories"] },
  { level: 10, xp: 1500, rewards: ["Eye Styles", "Clothing Options"] },
  { level: 15, xp: 3000, rewards: ["Special Backgrounds", "Animated Effects"] },
  { level: 20, xp: 5000, rewards: ["Premium Accessories", "Custom Colors"] },
  { level: 30, xp: 10000, rewards: ["Legendary Items", "Full Customization"] },
]

export function AvatarCustomizer() {
  // User state (would normally come from context)
  const [userLevel, setUserLevel] = useState(15)
  const [userXP, setUserXP] = useState(3200)

  // Avatar state
  const [avatar, setAvatar] = useState({
    face: "default",
    hair: "short",
    hairColor: "#000000",
    skinColor: "#FFD3B6",
    eyes: "default",
    eyeColor: "#000000",
    mouth: "smile",
    accessories: "none",
    clothing: "tshirt",
    clothingColor: "#3D85C6",
    background: "gradient",
    backgroundColor: "#8E7CC3",
  })

  // Calculate available features based on user level
  const getAvailableFeatures = () => {
    const available = {
      face: ["default"],
      hair: ["none"],
      eyes: ["default"],
      mouth: ["smile"],
      accessories: ["none"],
      clothing: ["tshirt"],
      background: ["gradient"],
    }

    if (userLevel >= 5) {
      available.hair = avatarParts.hair
      available.accessories = ["none", "glasses"]
    }

    if (userLevel >= 10) {
      available.eyes = avatarParts.eyes
      available.clothing = avatarParts.clothing
    }

    if (userLevel >= 15) {
      available.background = avatarParts.background
      available.mouth = avatarParts.mouth
    }

    if (userLevel >= 20) {
      available.accessories = avatarParts.accessories
      available.face = avatarParts.face
    }

    return available
  }

  const availableFeatures = getAvailableFeatures()

  // Get next level info
  const getNextLevel = () => {
    const currentLevelInfo = xpLevels.find((l) => l.level === userLevel) || xpLevels[0]
    const nextLevelInfo = xpLevels.find((l) => l.level > userLevel) || xpLevels[xpLevels.length - 1]

    const xpForCurrentLevel = currentLevelInfo.xp
    const xpForNextLevel = nextLevelInfo.xp
    const xpProgress = Math.min(100, ((userXP - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100)

    return {
      level: nextLevelInfo.level,
      xpNeeded: xpForNextLevel - userXP,
      rewards: nextLevelInfo.rewards,
      progress: xpProgress,
    }
  }

  const nextLevel = getNextLevel()

  // Handle avatar part change
  const handlePartChange = (part, value) => {
    setAvatar((prev) => ({ ...prev, [part]: value }))
  }

  // Handle color change
  const handleColorChange = (part, color) => {
    setAvatar((prev) => ({ ...prev, [`${part}Color`]: color }))
  }

  // Randomize avatar
  const randomizeAvatar = () => {
    const getRandomItem = (array) => array[Math.floor(Math.random() * array.length)]

    setAvatar({
      face: getRandomItem(availableFeatures.face),
      hair: getRandomItem(availableFeatures.hair),
      hairColor: getRandomItem(colorOptions.hair),
      skinColor: getRandomItem(colorOptions.skin),
      eyes: getRandomItem(availableFeatures.eyes),
      eyeColor: getRandomItem(colorOptions.eyes),
      mouth: getRandomItem(availableFeatures.mouth),
      accessories: getRandomItem(availableFeatures.accessories),
      clothing: getRandomItem(availableFeatures.clothing),
      clothingColor: getRandomItem(colorOptions.clothing),
      background: getRandomItem(availableFeatures.background),
      backgroundColor: getRandomItem(colorOptions.background),
    })
  }

  // Save avatar (would normally save to backend)
  const saveAvatar = () => {
    // Simulate saving
    console.log("Avatar saved:", avatar)

    // In a real app, you would save to your backend or context
    if (typeof window !== "undefined") {
      localStorage.setItem("userAvatar", JSON.stringify(avatar))
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl mx-auto p-4">
      {/* Avatar Preview */}
      <div className="flex-1">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="mr-2" /> Avatar Preview
            </CardTitle>
            <CardDescription>
              Level {userLevel} • {userXP} XP
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-[400px]">
            <div
              className="w-64 h-64 rounded-full flex items-center justify-center relative overflow-hidden"
              style={{
                background:
                  avatar.background === "gradient"
                    ? `linear-gradient(135deg, ${avatar.backgroundColor}, rgba(0,0,0,0.3))`
                    : avatar.backgroundColor,
              }}
            >
              {/* This is a simplified avatar representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                {avatar.background === "stars" && (
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse"
                        style={{
                          width: `${Math.random() * 3 + 1}px`,
                          height: `${Math.random() * 3 + 1}px`,
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                          animationDuration: `${Math.random() * 3 + 2}s`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {avatar.background === "matrix" && (
                  <div className="absolute inset-0 overflow-hidden opacity-30">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute text-green-500 font-mono text-xs"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                        }}
                      >
                        {Math.random() > 0.5 ? "1" : "0"}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Face */}
              <div
                className="w-40 h-40 rounded-full relative"
                style={{
                  backgroundColor: avatar.skinColor,
                  borderRadius: avatar.face === "square" ? "15%" : avatar.face === "alien" ? "40% 40% 60% 60%" : "50%",
                }}
              >
                {/* Eyes */}
                <div className="absolute w-full flex justify-center" style={{ top: "30%" }}>
                  <div className="flex gap-8">
                    <div
                      className="w-6 h-6 rounded-full bg-white flex items-center justify-center"
                      style={{
                        borderRadius:
                          avatar.eyes === "narrow"
                            ? "50% 50% 50% 50% / 60% 60% 40% 40%"
                            : avatar.eyes === "star"
                              ? "50% 50% 50% 0%"
                              : "50%",
                        transform: avatar.eyes === "star" ? "rotate(45deg)" : "none",
                      }}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: avatar.eyeColor }}></div>
                    </div>
                    <div
                      className="w-6 h-6 rounded-full bg-white flex items-center justify-center"
                      style={{
                        borderRadius:
                          avatar.eyes === "narrow"
                            ? "50% 50% 50% 50% / 60% 60% 40% 40%"
                            : avatar.eyes === "star"
                              ? "50% 50% 50% 0%"
                              : "50%",
                        transform: avatar.eyes === "star" ? "rotate(45deg)" : "none",
                      }}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: avatar.eyeColor }}></div>
                    </div>
                  </div>
                </div>

                {/* Mouth */}
                <div className="absolute w-full flex justify-center" style={{ top: "60%" }}>
                  {avatar.mouth === "smile" && <div className="w-16 h-6 border-b-4 border-black rounded-b-full"></div>}
                  {avatar.mouth === "neutral" && <div className="w-12 h-1 bg-black rounded"></div>}
                  {avatar.mouth === "surprised" && <div className="w-8 h-8 bg-black rounded-full"></div>}
                  {avatar.mouth === "cool" && <div className="w-16 h-2 bg-black rounded transform rotate-12"></div>}
                </div>

                {/* Hair */}
                {avatar.hair !== "none" && (
                  <div
                    className="absolute"
                    style={{
                      backgroundColor: avatar.hairColor,
                      top: avatar.hair === "short" ? "-10%" : "-20%",
                      left: avatar.hair === "short" ? "10%" : "0%",
                      right: avatar.hair === "short" ? "10%" : "0%",
                      height:
                        avatar.hair === "short"
                          ? "30%"
                          : avatar.hair === "long"
                            ? "120%"
                            : avatar.hair === "curly"
                              ? "40%"
                              : avatar.hair === "mohawk"
                                ? "50%"
                                : "30%",
                      borderRadius: avatar.hair === "mohawk" ? "50% 50% 0 0" : "50% 50% 0 0",
                      clipPath:
                        avatar.hair === "mohawk"
                          ? "polygon(35% 0, 65% 0, 65% 100%, 35% 100%)"
                          : avatar.hair === "space-buns"
                            ? "polygon(0 0, 30% 0, 30% 50%, 0 50%, 70% 0, 100% 0, 100% 50%, 70% 50%)"
                            : "none",
                    }}
                  ></div>
                )}

                {/* Accessories */}
                {avatar.accessories === "glasses" && (
                  <div className="absolute w-full flex justify-center" style={{ top: "30%" }}>
                    <div className="w-36 h-6 border-2 border-black flex items-center">
                      <div className="w-12 h-6 rounded-full border-2 border-black mx-1"></div>
                      <div className="w-12 h-6 rounded-full border-2 border-black mx-1"></div>
                    </div>
                  </div>
                )}

                {avatar.accessories === "sunglasses" && (
                  <div className="absolute w-full flex justify-center" style={{ top: "30%" }}>
                    <div className="w-36 h-6 bg-black flex items-center rounded-lg"></div>
                  </div>
                )}
              </div>

              {/* Clothing */}
              <div
                className="absolute w-48 h-24 rounded-t-full"
                style={{
                  backgroundColor: avatar.clothingColor,
                  bottom: "-5%",
                  borderRadius: avatar.clothing === "suit" ? "0" : "50% 50% 0 0",
                  clipPath:
                    avatar.clothing === "hoodie"
                      ? "polygon(0 30%, 100% 30%, 100% 100%, 0 100%)"
                      : avatar.clothing === "space-suit"
                        ? "polygon(10% 0, 90% 0, 100% 100%, 0 100%)"
                        : "none",
                }}
              >
                {avatar.clothing === "suit" && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white"></div>
                )}
              </div>

              {/* Level indicator */}
              <div className="absolute top-0 right-0 bg-yellow-500 text-xs text-black font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-white">
                {userLevel}
              </div>

              {/* Special effects for higher levels */}
              {userLevel >= 30 && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-yellow-500">
                    <Sparkles className="animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* XP Progress */}
            <div className="w-full mt-8">
              <div className="flex justify-between text-sm mb-1">
                <span>Level {userLevel}</span>
                <span>Level {nextLevel.level}</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                  style={{ width: `${nextLevel.progress}%` }}
                ></div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">{nextLevel.xpNeeded} XP needed for next level</div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={randomizeAvatar}>
              <RefreshCw className="mr-2 h-4 w-4" /> Randomize
            </Button>
            <Button onClick={saveAvatar}>
              <Download className="mr-2 h-4 w-4" /> Save Avatar
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Customization Controls */}
      <div className="flex-1">
        <Card>
          <CardHeader>
            <CardTitle>Customize Your Avatar</CardTitle>
            <CardDescription>Unlock more options as you level up!</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="appearance">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="appearance">
                  <User className="mr-2 h-4 w-4" /> Appearance
                </TabsTrigger>
                <TabsTrigger value="style">
                  <Shirt className="mr-2 h-4 w-4" /> Style
                </TabsTrigger>
                <TabsTrigger value="extras">
                  <Crown className="mr-2 h-4 w-4" /> Extras
                </TabsTrigger>
              </TabsList>

              <TabsContent value="appearance" className="space-y-4">
                {/* Face */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Face Shape</label>
                  <Select value={avatar.face} onValueChange={(value) => handlePartChange("face", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select face shape" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.face.map((face) => (
                        <SelectItem key={face} value={face} className="capitalize">
                          {face}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Skin Color */}
                  <div className="space-y-2 mt-4">
                    <label className="text-sm font-medium">Skin Color</label>
                    <div className="flex flex-wrap gap-2">
                      {colorOptions.skin.map((color) => (
                        <button
                          key={color}
                          className={`w-6 h-6 rounded-full border-2 ${avatar.skinColor === color ? "border-primary" : "border-transparent"}`}
                          style={{ backgroundColor: color }}
                          onClick={() => handleColorChange("skin", color)}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Hair Style */}
                  <div className="space-y-2 mt-4">
                    <label className="text-sm font-medium">Hair Style</label>
                    <Select value={avatar.hair} onValueChange={(value) => handlePartChange("hair", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select hair style" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableFeatures.hair.map((hair) => (
                          <SelectItem key={hair} value={hair} className="capitalize">
                            {hair}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Hair Color */}
                  {avatar.hair !== "none" && (
                    <div className="space-y-2 mt-4">
                      <label className="text-sm font-medium">Hair Color</label>
                      <div className="flex flex-wrap gap-2">
                        {colorOptions.hair.map((color) => (
                          <button
                            key={color}
                            className={`w-6 h-6 rounded-full border-2 ${avatar.hairColor === color ? "border-primary" : "border-transparent"}`}
                            style={{ backgroundColor: color }}
                            onClick={() => handleColorChange("hair", color)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="style" className="space-y-4">
                {/* Eyes */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Eye Style</label>
                  <Select value={avatar.eyes} onValueChange={(value) => handlePartChange("eyes", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select eye style" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.eyes.map((eye) => (
                        <SelectItem key={eye} value={eye} className="capitalize">
                          {eye}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Eye Color */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Eye Color</label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.eyes.map((color) => (
                      <button
                        key={color}
                        className={`w-6 h-6 rounded-full border-2 ${avatar.eyeColor === color ? "border-primary" : "border-transparent"}`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleColorChange("eye", color)}
                      />
                    ))}
                  </div>
                </div>

                {/* Mouth */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Mouth Style</label>
                  <Select value={avatar.mouth} onValueChange={(value) => handlePartChange("mouth", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select mouth style" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.mouth.map((mouth) => (
                        <SelectItem key={mouth} value={mouth} className="capitalize">
                          {mouth}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Clothing */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Clothing</label>
                  <Select value={avatar.clothing} onValueChange={(value) => handlePartChange("clothing", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select clothing" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.clothing.map((clothing) => (
                        <SelectItem key={clothing} value={clothing} className="capitalize">
                          {clothing}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Clothing Color */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Clothing Color</label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.clothing.map((color) => (
                      <button
                        key={color}
                        className={`w-6 h-6 rounded-full border-2 ${avatar.clothingColor === color ? "border-primary" : "border-transparent"}`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleColorChange("clothing", color)}
                      />
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="extras" className="space-y-4">
                {/* Accessories */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Accessories</label>
                  <Select value={avatar.accessories} onValueChange={(value) => handlePartChange("accessories", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select accessories" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.accessories.map((accessory) => (
                        <SelectItem key={accessory} value={accessory} className="capitalize">
                          {accessory}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Background */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Background</label>
                  <Select value={avatar.background} onValueChange={(value) => handlePartChange("background", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select background" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFeatures.background.map((bg) => (
                        <SelectItem key={bg} value={bg} className="capitalize">
                          {bg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Background Color */}
                <div className="space-y-2 mt-4">
                  <label className="text-sm font-medium">Background Color</label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.background.map((color) => (
                      <button
                        key={color}
                        className={`w-6 h-6 rounded-full border-2 ${avatar.backgroundColor === color ? "border-primary" : "border-transparent"}`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleColorChange("background", color)}
                      />
                    ))}
                  </div>
                </div>

                {/* Unlockable Features */}
                <div className="mt-6 p-3 bg-muted/30 rounded-lg">
                  <h4 className="text-sm font-medium flex items-center">
                    <Crown className="mr-2 h-4 w-4 text-yellow-500" />
                    Unlockable Features
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm">
                    {xpLevels.map((level) => (
                      <li
                        key={level.level}
                        className={`flex items-center ${userLevel >= level.level ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center mr-2 text-xs ${userLevel >= level.level ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"}`}
                        >
                          {userLevel >= level.level ? "✓" : level.level}
                        </div>
                        <span>
                          Level {level.level}: {level.rewards.join(", ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AvatarCustomizer
