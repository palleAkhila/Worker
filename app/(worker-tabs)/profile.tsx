import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import {
  Star,
  User,
  Shield,
  Briefcase,
  Settings,
  Camera,
  Trash2,
  Plus,
  Save,
  Clock,
} from "lucide-react-native";

// Custom UI Components (Ensure these paths are correct in your project)
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/dashboard/progress-bar";
import { VerificationBadge } from "@/components/ui/verification-badge";

export default function ProfileScreen() {
  // Logic State
  const [activeTab, setActiveTab] = useState("profile");
  const [selectedSkills, setSelectedSkills] = useState(["Plumbing", "Electrical", "HVAC"]);
  const [newSkill, setNewSkill] = useState("");
  const profileCompletion = 70;

  const user = {
    name: "John Doe",
    avatar: "JD",
    title: "Expert Plumber",
    rating: 4.9,
    reviewCount: 128,
    verificationStatus: "verified",
  };

  const availableSkills = [
    "Plumbing", "Electrical", "HVAC", "Carpentry", "Painting",
    "Landscaping", "Cleaning", "Moving", "Appliance Repair", "Roofing",
  ];

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.avatar}</Text>
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Camera size={14} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.userName}>{user.name}</Text>
            <VerificationBadge status={user.verificationStatus} size="md" />
          </View>
          <Text style={styles.userTitle}>{user.title}</Text>
          <View style={styles.ratingRow}>
            <Star size={16} color="#fbbf24" fill="#fbbf24" />
            <Text style={styles.ratingText}>{user.rating}</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.reviewText}>{user.reviewCount} reviews</Text>
          </View>
        </View>
      </View>

      {/* Custom Tabs List */}
      <View style={styles.tabsList}>
        {[
          { id: "profile", icon: User, label: "Profile" },
          { id: "verification", icon: Shield, label: "Verify" },
          { id: "portfolio", icon: Briefcase, label: "Work" },
          { id: "settings", icon: Settings, label: "Settings" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={[styles.tabTrigger, activeTab === tab.id && styles.activeTab]}
          >
            <tab.icon size={14} color={activeTab === tab.id ? "#2563eb" : "#64748b"} />
            <Text style={[styles.tabLabel, activeTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      {activeTab === "profile" && (
        <View style={styles.content}>
          {/* Profile Completion */}
          <Card style={{ backgroundColor: "#eff6ff", marginBottom: 16 }}>
            <CardContent style={{ paddingVertical: 16 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.completionLabel}>Profile Completion</Text>
                <Text style={styles.completionValue}>{profileCompletion}%</Text>
              </View>
              <ProgressBar value={profileCompletion} />
            </CardContent>
          </Card>

          {/* Skills Section */}
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <View style={styles.skillsWrapper}>
                {selectedSkills.map((skill) => (
                  <View key={skill} style={styles.skillBadge}>
                    <Badge color="#dbeafe">{skill}</Badge>
                    <TouchableOpacity onPress={() => removeSkill(skill)} style={styles.deleteBtn}>
                      <Trash2 size={14} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              {/* Add Skill Picker */}
              <View style={styles.pickerContainer}>
                <View style={styles.pickerWrapper}>
                  <Picker
                    selectedValue={newSkill}
                    onValueChange={(val) => setNewSkill(val)}
                    style={styles.picker}
                  >
                    <Picker.Item label="Select Skill" value="" />
                    {availableSkills
                      .filter((s) => !selectedSkills.includes(s))
                      .map((s) => (
                        <Picker.Item key={s} label={s} value={s} />
                      ))}
                  </Picker>
                </View>
                <TouchableOpacity
                  style={[styles.addBtn, !newSkill && styles.disabledBtn]}
                  onPress={() => addSkill(newSkill)}
                  disabled={!newSkill}
                >
                  <Plus size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </CardContent>
          </Card>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { flexDirection: "row", padding: 20, alignItems: "center" },
  avatarContainer: { position: "relative" },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#f1f5f9", justifyContent: "center", alignItems: "center" },
  avatarText: { fontSize: 24, fontWeight: "700", color: "#2563eb" },
  cameraBtn: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#2563eb", borderRadius: 15, padding: 6, borderWidth: 2, borderColor: "#fff" },
  headerInfo: { marginLeft: 16, flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  userName: { fontSize: 20, fontWeight: "700", color: "#1e293b" },
  userTitle: { fontSize: 14, color: "#64748b", marginTop: 2 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  ratingText: { marginLeft: 4, fontWeight: "600", fontSize: 14 },
  dot: { marginHorizontal: 6, color: "#94a3b8" },
  reviewText: { fontSize: 14, color: "#64748b" },
  tabsList: { flexDirection: "row", backgroundColor: "#f1f5f9", margin: 16, borderRadius: 10, padding: 4 },
  tabTrigger: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 8, borderRadius: 8, gap: 4 },
  activeTab: { backgroundColor: "#fff" },
  tabLabel: { fontSize: 12, fontWeight: "500", color: "#64748b" },
  activeTabText: { color: "#2563eb" },
  content: { paddingHorizontal: 16 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  completionLabel: { fontWeight: "600", fontSize: 14, color: "#1e293b" },
  completionValue: { fontWeight: "700", color: "#2563eb" },
  skillsWrapper: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  skillBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#dbeafe", borderRadius: 20, paddingRight: 8 },
  deleteBtn: { marginLeft: 4 },
  pickerContainer: { flexDirection: "row", gap: 10, marginTop: 16, alignItems: "center" },
  pickerWrapper: { flex: 1, borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 8, height: 45, justifyContent: "center" },
  picker: { width: "100%" },
  addBtn: { backgroundColor: "#2563eb", width: 45, height: 45, borderRadius: 8, justifyContent: "center", alignItems: "center" },
  disabledBtn: { backgroundColor: "#94a3b8" }
});