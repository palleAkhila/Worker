import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, User, Shield, Briefcase, Settings, Bell, Clock, Camera, Trash2, Plus, Save } from "lucide-react-native"
import { ProgressBar } from "@/components/dashboard/progress-bar"
import { VerificationBadge } from "@/components/ui/verification-badge"
import { useUser } from "@/lib/user-context"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Picker } from '@react-native-picker/picker';

 


interface ProfileProps {
  isVisible: boolean
}

export const Profile: React.FC<ProfileProps> = ({ isVisible }) => {
  const { user } = useUser()

  // Do not render anything if profile is not visible
  if (!isVisible) return null

  // State
  const [activeTab, setActiveTab] = useState("profile")
  const [selectedSkills, setSelectedSkills] = useState(["Plumbing", "Electrical", "HVAC"])
  const [newSkill, setNewSkill] = useState("")
  const [isAvailable, setIsAvailable] = useState(true)
  const [workingDays, setWorkingDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri"])
  const profileCompletion = 70

  const availableSkills = [
    "Plumbing",
    "Electrical",
    "HVAC",
    "Carpentry",
    "Painting",
    "Landscaping",
    "Cleaning",
    "Moving",
    "Appliance Repair",
    "Roofing",
  ]

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill])
      setNewSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill))
  }

  const toggleDay = (day: string) => {
    if (workingDays.includes(day)) {
      setWorkingDays(workingDays.filter((d) => d !== day))
    } else {
      setWorkingDays([...workingDays, day])
    }
  }

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-5 w-5 ${star <= rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`}
        />
      ))}
    </div>
  )

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">{user.avatar}</span>
          </div>
          <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full">
            <Camera className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
            <VerificationBadge status={user.verificationStatus} size="md" />
          </div>
          <p className="text-sm text-muted-foreground">{user.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{user.rating}</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">{user.reviewCount} reviews</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full h-auto flex-wrap justify-start gap-1 bg-muted/50 p-1 rounded-lg mb-4">
          <TabsTrigger value="profile" className="flex items-center gap-1.5 text-xs px-3 py-2 data-[state=active]:bg-white">
            <User className="h-3.5 w-3.5" />
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="verification"
            className="flex items-center gap-1.5 text-xs px-3 py-2 data-[state=active]:bg-white"
          >
            <Shield className="h-3.5 w-3.5" />
            Verification
          </TabsTrigger>
          <TabsTrigger
            value="portfolio"
            className="flex items-center gap-1.5 text-xs px-3 py-2 data-[state=active]:bg-white"
          >
            <Briefcase className="h-3.5 w-3.5" />
            Portfolio
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-1.5 text-xs px-3 py-2 data-[state=active]:bg-white">
            <Settings className="h-3.5 w-3.5" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab Content */}
        <TabsContent value="profile">
          {/* Profile completion */}
          {/* <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardContent>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm text-foreground">Profile Completion</h3>
                <span className="text-sm font-bold text-primary">{profileCompletion}%</span>
              </div>
              <ProgressBar value={profileCompletion} showPercentage={false} />
            </CardContent>
          </Card> */}
                  <Card style={{ backgroundColor: "#E0F2FE" }}>
                      <CardHeader>
                          <CardTitle>Profile Completion</CardTitle>
                          <CardDescription>Keep your profile updated</CardDescription>
                      </CardHeader>
                      <CardContent>
                          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                              <Text style={{ fontWeight: "600" }}>Profile Completion</Text>
                              <Text style={{ fontWeight: "700", color: "#3B82F6" }}>{profileCompletion}%</Text>
                          </View>
                          {/* Use your ProgressBar here */}
                      </CardContent>
                  </Card>

          {/* Skills */}
          {/* <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((skill) => (
                  <Badge key={skill} className="px-3 py-1 text-xs bg-primary/10 text-primary">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="ml-2 hover:text-destructive">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2 mt-2">
                <select
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="flex-1 h-8 px-2 border rounded"
                >
                  <option value="">Add a skill</option>
                  {availableSkills
                    .filter((s) => !selectedSkills.includes(s))
                    .map((skill) => (
                      <option key={skill} value={skill}>
                        {skill}
                      </option>
                    ))}
                </select>
                <Button onClick={() => addSkill(newSkill)} disabled={!newSkill}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card> */}
          <Card>
  <CardHeader>
    <CardTitle>Skills</CardTitle>
  </CardHeader>
  <CardContent>
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {selectedSkills.map((skill) => (
        <View
          key={skill}
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Badge color="#DBEAFE">{skill}</Badge>
          <TouchableOpacity onPress={() => removeSkill(skill)} style={{ marginLeft: 4 }}>
            <Trash2 width={16} height={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      ))}
    </View>

    {/* Add new skill */}
    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8, gap: 8 }}>
      <Picker
        selectedValue={newSkill}
        onValueChange={(itemValue) => setNewSkill(itemValue)}
        style={{ flex: 1, height: 40, borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 8 }}
      >
        <Picker.Item label="Add a skill" value="" />
        {availableSkills
          .filter((s) => !selectedSkills.includes(s))
          .map((skill) => (
            <Picker.Item key={skill} label={skill} value={skill} />
          ))}
      </Picker>

      {/* <Button onPress={() => addSkill(newSkill)} disabled={!newSkill} style={{ paddingHorizontal: 12 }}>
        <Plus width={16} height={16} color="#fff" />
      </Button> */}
      <Button onPress={() => addSkill(newSkill)} disabled={!newSkill} title="Add" />

    </View>
  </CardContent>
</Card>

        </TabsContent>
      </Tabs>
    </div>
  )
}
