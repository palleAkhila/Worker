import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Switch,
  Image,
  Modal,
  Alert,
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
  CheckCircle,
  AlertCircle,
  Upload,
} from "lucide-react-native";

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
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const documentsData = [
  { id: "1", name: "Government ID", status: "verified", uploadDate: "Nov 15, 2024" },
  { id: "2", name: "Plumbing License", status: "verified", uploadDate: "Nov 15, 2024" },
  { id: "3", name: "Electrical Certification", status: "pending", uploadDate: "Dec 1, 2024" },
  { id: "4", name: "Insurance Certificate", status: "rejected", uploadDate: "Nov 20, 2024" },
];

const portfolioItems = [
  { id: "1", title: "Kitchen Renovation", description: "Complete kitchen plumbing overhaul", image: null, category: "Plumbing" },
  { id: "2", title: "Bathroom Remodel", description: "Full bathroom pipe installation", image: null, category: "Plumbing" },
];

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState("profile");

  // Profile tab state
  const [selectedSkills, setSelectedSkills] = useState(["Plumbing", "Electrical", "HVAC"]);
  const [newSkill, setNewSkill] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [workingDays, setWorkingDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  const profileCompletion = 70;

  // Settings state
  const [notifications, setNotifications] = useState({
    emailMessages: true,
    smsUrgent: true,
    pushAll: true,
  });
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const addSkill = (skill: string) => {
    if (skill && !selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill));
  };

  const toggleDay = (day: string) => {
    if (workingDays.includes(day)) {
      setWorkingDays(workingDays.filter((d) => d !== day));
    } else {
      setWorkingDays([...workingDays, day]);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle size={16} color="green" />;
      case "pending":
        return <Star size={16} color="orange" />;
      case "rejected":
        return <AlertCircle size={16} color="red" />;
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Camera size={14} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userTitle}>Expert Plumber</Text>
          <View style={styles.ratingRow}>
            <Star size={16} color="#fbbf24" />
            <Text style={styles.ratingText}>4.9 • 128 reviews</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsList}>
        {[
          { id: "profile", label: "Profile", icon: User },
          { id: "verification", label: "Verify", icon: Shield },
          { id: "portfolio", label: "Work", icon: Briefcase },
           { id: "Reviews", label: "Reviews", icon: Star },
          { id: "settings", label: "Settings", icon: Settings },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={[styles.tabTrigger, activeTab === tab.id && styles.activeTab]}
          >
            <tab.icon size={14} color={activeTab === tab.id ? "#2563eb" : "#64748b"} />
            <Text style={[styles.tabLabel, activeTab === tab.id && styles.activeTabText]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Contents */}
      {activeTab === "profile" && (
        <View style={styles.content}>
          {/* Profile Completion */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Profile Completion</Text>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { width: `${profileCompletion}%` }]} />
            </View>
            <Text>{profileCompletion}% completed</Text>
          </View>

          {/* Skills */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Skills</Text>
            <View style={styles.skillsWrapper}>
              {selectedSkills.map((skill) => (
                <View key={skill} style={styles.skillBadge}>
                  <Text>{skill}</Text>
                  <TouchableOpacity onPress={() => removeSkill(skill)}>
                    <Trash2 size={14} color="red" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
            <View style={styles.addSkillContainer}>
              <Picker
                selectedValue={newSkill}
                onValueChange={(val) => setNewSkill(val)}
                style={{ flex: 1, height: 40 }}
              >
                <Picker.Item label="Select Skill" value="" />
                {availableSkills
                  .filter((s) => !selectedSkills.includes(s))
                  .map((s) => (
                    <Picker.Item key={s} label={s} value={s} />
                  ))}
              </Picker>
              <TouchableOpacity
                onPress={() => addSkill(newSkill)}
                disabled={!newSkill}
                style={[styles.addBtn, !newSkill && { backgroundColor: "#ccc" }]}
              >
                <Plus size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Availability */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Availability</Text>
            <View style={styles.rowBetween}>
              <Text>{isAvailable ? "Available" : "Busy"}</Text>
              <Switch value={isAvailable} onValueChange={setIsAvailable} />
            </View>
            <View style={styles.workingDays}>
              {days.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[
                    styles.dayBtn,
                    workingDays.includes(day) ? { backgroundColor: "#2563eb" } : { backgroundColor: "#f1f5f9" },
                  ]}
                  onPress={() => toggleDay(day)}
                >
                  <Text style={{ color: workingDays.includes(day) ? "#fff" : "#64748b" }}>{day}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.saveBtn}>
            <Save size={16} color="#fff" />
            <Text style={{ color: "#fff", marginLeft: 8 }}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      )}

      {activeTab === "verification" && (
        <View style={styles.content}>
          {documentsData.map((doc) => (
            <View key={doc.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <Text>{doc.name}</Text>
                {getStatusIcon(doc.status)}
              </View>
              <Text style={{ fontSize: 12, color: "#64748b" }}>Uploaded: {doc.uploadDate}</Text>
              <TouchableOpacity style={styles.uploadBtn}>
                <Upload size={16} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 4 }}>Upload</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {activeTab === "portfolio" && (
        <View style={styles.content}>
          {portfolioItems.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={{ height: 120, backgroundColor: "#f1f5f9", marginBottom: 8, justifyContent: "center", alignItems: "center" }}>
                <Text>Image Placeholder</Text>
                <TouchableOpacity style={{ position: "absolute", top: 4, right: 4 }}>
                  <Trash2 size={16} color="red" />
                </TouchableOpacity>
              </View>
              <Text style={{ fontWeight: "600" }}>{item.title}</Text>
              <Text style={{ color: "#64748b", fontSize: 12 }}>{item.description}</Text>
            </View>
          ))}
          <TouchableOpacity style={[styles.card, { alignItems: "center", justifyContent: "center", backgroundColor: "#f1f5f9" }]}>
            <Plus size={24} color="#64748b" />
            <Text>Add Work Sample</Text>
          </TouchableOpacity>
        </View>
      )}

      {activeTab === "settings" && (
        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Notifications</Text>
            {Object.keys(notifications).map((key) => (
              <View key={key} style={styles.rowBetween}>
                <Text>{key}</Text>
                <Switch
                  value={notifications[key as keyof typeof notifications]}
                  onValueChange={(val) => setNotifications({ ...notifications, [key]: val })}
                />
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.deleteBtnModal} onPress={() => setShowSignOutModal(true)}>
            <Text style={{ color: "#2563eb" }}>Sign Out</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteBtnModal} onPress={() => setShowDeleteModal(true)}>
            <Text style={{ color: "red" }}>Delete Account</Text>
          </TouchableOpacity>

          {/* Modals */}
          <Modal visible={showSignOutModal} transparent animationType="slide">
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={{ fontWeight: "700", fontSize: 16 }}>Sign Out?</Text>
                <Text>Are you sure you want to sign out?</Text>
                <View style={styles.rowBetween}>
                  <TouchableOpacity onPress={() => setShowSignOutModal(false)}>
                    <Text>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert("Signed out")}>
                    <Text style={{ color: "red" }}>Sign Out</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

          <Modal visible={showDeleteModal} transparent animationType="slide">
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={{ fontWeight: "700", fontSize: 16, color: "red" }}>Delete Account?</Text>
                <Text>This action cannot be undone.</Text>
                <View style={styles.rowBetween}>
                  <TouchableOpacity onPress={() => setShowDeleteModal(false)}>
                    <Text>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert("Account deleted")}>
                    <Text style={{ color: "red" }}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { flexDirection: "row", padding: 16, alignItems: "center" },
  avatarContainer: { position: "relative" },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#f1f5f9", justifyContent: "center", alignItems: "center" },
  avatarText: { fontSize: 24, fontWeight: "700", color: "#2563eb" },
  cameraBtn: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#2563eb", padding: 4, borderRadius: 12 },
  headerInfo: { marginLeft: 16, flex: 1 },
  userName: { fontSize: 18, fontWeight: "700", color: "#1e293b" },
  userTitle: { fontSize: 14, color: "#64748b" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  ratingText: { marginLeft: 4, fontSize: 12, color: "#64748b" },
  tabsList: { flexDirection: "row", margin: 16, borderRadius: 8, backgroundColor: "#f1f5f9", padding: 4 },
  tabTrigger: { flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center", paddingVertical: 6, gap: 4 },
  activeTab: { backgroundColor: "#fff", borderRadius: 6 },
  tabLabel: { fontSize: 12, color: "#64748b" },
  activeTabText: { color: "#2563eb", fontWeight: "700" },
  content: { paddingHorizontal: 16 },
  card: { backgroundColor: "#f9fafb", padding: 12, borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontWeight: "700", marginBottom: 6 },
  progressBarContainer: { height: 6, backgroundColor: "#e2e8f0", borderRadius: 4, marginBottom: 4 },
  progressBar: { height: 6, backgroundColor: "#2563eb", borderRadius: 4 },
  skillsWrapper: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  skillBadge: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, backgroundColor: "#dbeafe", marginRight: 6, marginBottom: 6 },
  addSkillContainer: { flexDirection: "row", gap: 8, alignItems: "center" },
  addBtn: { backgroundColor: "#2563eb", padding: 8, borderRadius: 8 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  workingDays: { flexDirection: "row", flexWrap: "wrap", marginTop: 8 },
  dayBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginRight: 6, marginBottom: 6 },
  saveBtn: { flexDirection: "row", backgroundColor: "#2563eb", padding: 12, borderRadius: 8, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  uploadBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#2563eb", padding: 6, borderRadius: 6, marginTop: 6 },
  deleteBtnModal: { padding: 12, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginBottom: 8, alignItems: "center" },
  modalContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: "#fff", padding: 16, borderRadius: 8, width: "80%" },
});



// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import {
//   Star,
//   User,
//   Shield,
//   Briefcase,
//   Settings,
//   Camera,
//   Trash2,
//   Plus,
// } from "lucide-react-native";

// // Custom UI Components
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { ProgressBar } from "@/components/dashboard/progress-bar";
// import { VerificationBadge } from "@/components/ui/verification-badge";

// export default function ProfileScreen() {
//   // State
//   const [activeTab, setActiveTab] = useState("profile");
//   const [selectedSkills, setSelectedSkills] = useState(["Plumbing", "Electrical", "HVAC"]);
//   const [newSkill, setNewSkill] = useState("");
//   const profileCompletion = 70;

//   // Dummy user data
//   const user = {
//     name: "John Doe",
//     avatar: "JD",
//     title: "Expert Plumber",
//     rating: 4.9,
//     reviewCount: 128,
//     verificationStatus: "verified",
//   };

//   const availableSkills = [
//     "Plumbing", "Electrical", "HVAC", "Carpentry", "Painting",
//     "Landscaping", "Cleaning", "Moving", "Appliance Repair", "Roofing",
//   ];

//   // Add/Remove Skills
//   const addSkill = (skill: string) => {
//     if (skill && !selectedSkills.includes(skill)) {
//       setSelectedSkills([...selectedSkills, skill]);
//       setNewSkill("");
//     }
//   };
//   const removeSkill = (skill: string) => {
//     setSelectedSkills(selectedSkills.filter((s) => s !== skill));
//   };

//   // Tab Components
//   const ProfileTab = () => (
//     <View>
//       {/* Profile Completion */}
//       <Card style={{ backgroundColor: "#eff6ff", marginBottom: 16 }}>
//         <CardContent style={{ paddingVertical: 16 }}>
//           <View style={styles.rowBetween}>
//             <Text style={styles.completionLabel}>Profile Completion</Text>
//             <Text style={styles.completionValue}>{profileCompletion}%</Text>
//           </View>
//           <ProgressBar value={profileCompletion} />
//         </CardContent>
//       </Card>

//       {/* Skills Section */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Skills</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <View style={styles.skillsWrapper}>
//             {selectedSkills.map((skill) => (
//               <View key={skill} style={styles.skillBadge}>
//                 <Badge color="#dbeafe">{skill}</Badge>
//                 <TouchableOpacity onPress={() => removeSkill(skill)} style={styles.deleteBtn}>
//                   <Trash2 size={14} color="#ef4444" />
//                 </TouchableOpacity>
//               </View>
//             ))}
//           </View>

//           {/* Add Skill Picker */}
//           <View style={styles.pickerContainer}>
//             <View style={styles.pickerWrapper}>
//               <Picker
//                 selectedValue={newSkill}
//                 onValueChange={(val) => setNewSkill(val)}
//                 style={styles.picker}
//               >
//                 <Picker.Item label="Select Skill" value="" />
//                 {availableSkills
//                   .filter((s) => !selectedSkills.includes(s))
//                   .map((s) => (
//                     <Picker.Item key={s} label={s} value={s} />
//                   ))}
//               </Picker>
//             </View>
//             <TouchableOpacity
//               style={[styles.addBtn, !newSkill && styles.disabledBtn]}
//               onPress={() => addSkill(newSkill)}
//               disabled={!newSkill}
//             >
//               <Plus size={20} color="#fff" />
//             </TouchableOpacity>

//           </View>
//         </CardContent>
//       </Card>
//     </View>

//   );

//   const VerificationTab = () => (
//     <View style={{ paddingVertical: 16 }}>
//       <Text>Verification content goes here</Text>
//     </View>
//   );

//   const PortfolioTab = () => (
//     <View style={{ paddingVertical: 16 }}>
//       <Text>Portfolio content goes here</Text>
//     </View>
//   );

//    const ReviewsTab = () => (
//     <View style={{ paddingVertical: 16 }}>
//       <Text>Review content goes here</Text>
//     </View>
//   );

//   const SettingsTab = () => (
//     <View style={{ paddingVertical: 16 }}>
//       <Text>Settings content goes here</Text>
//     </View>
//   );

//   return (
//     <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
//       {/* Profile Header */}
//       <View style={styles.header}>
//         <View style={styles.avatarContainer}>
//           <View style={styles.avatar}>
//             <Text style={styles.avatarText}>{user.avatar}</Text>
//           </View>
//           <TouchableOpacity style={styles.cameraBtn}>
//             <Camera size={14} color="#fff" />
//           </TouchableOpacity>
//         </View>

//         <View style={styles.headerInfo}>
//           <View style={styles.nameRow}>
//             <Text style={styles.userName}>{user.name}</Text>
//             <VerificationBadge status={user.verificationStatus} size="md" />
//           </View>
//           <Text style={styles.userTitle}>{user.title}</Text>
//           <View style={styles.ratingRow}>
//             <Star size={16} color="#fbbf24" fill="#fbbf24" />
//             <Text style={styles.ratingText}>{user.rating}</Text>
//             <Text style={styles.dot}>•</Text>
//             <Text style={styles.reviewText}>{user.reviewCount} reviews</Text>
//           </View>
//         </View>
//       </View>

//       {/* Tabs List */}
//       <View style={styles.tabsList}>
//         {[
//           { id: "profile", icon: User, label: "Profile" },
//           { id: "verification", icon: Shield, label: "Verification" },
//           { id: "portfolio", icon: Briefcase, label: "Portfolio" },
//            { id: "reviews", icon: Star, label: "Reviews" },
//           { id: "settings", icon: Settings, label: "Settings" },
//         ].map((tab) => {
//           const Icon = tab.icon;
//           const isActive = activeTab === tab.id;
//           return (
//             <TouchableOpacity
//               key={tab.id}
//               onPress={() => setActiveTab(tab.id)}
//               style={[styles.tabTrigger, isActive && styles.activeTab]}
//             >
//               <Icon size={16} color={isActive ? "#2563eb" : "#64748b"} />
//               <Text style={[styles.tabLabel, isActive && styles.activeTabText]}>{tab.label}</Text>
//             </TouchableOpacity>
//           );
//         })}
//       </View>

//       {/* Tab Content */}
//       <View style={styles.content}>
//         {activeTab === "profile" && <ProfileTab />}
//         {activeTab === "verification" && <VerificationTab />}
//         {activeTab === "portfolio" && <PortfolioTab />}
//         {activeTab === "reviews" && <ReviewsTab />}
//         {activeTab === "settings" && <SettingsTab />}
//       </View>
//     </ScrollView>
//   );
// }

// // Styles
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },
//   header: { flexDirection: "row", padding: 20, alignItems: "center" },
//   avatarContainer: { position: "relative" },
//   avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#f1f5f9", justifyContent: "center", alignItems: "center" },
//   avatarText: { fontSize: 24, fontWeight: "700", color: "#2563eb" },
//   cameraBtn: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#2563eb", borderRadius: 15, padding: 6, borderWidth: 2, borderColor: "#fff" },
//   headerInfo: { marginLeft: 16, flex: 1 },
//   nameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
//   userName: { fontSize: 20, fontWeight: "700", color: "#1e293b" },
//   userTitle: { fontSize: 14, color: "#64748b", marginTop: 2 },
//   ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
//   ratingText: { marginLeft: 4, fontWeight: "600", fontSize: 14 },
//   dot: { marginHorizontal: 6, color: "#94a3b8" },
//   reviewText: { fontSize: 14, color: "#64748b" },
//   tabsList: { flexDirection: "row", backgroundColor: "#f1f5f9", marginHorizontal: 16, borderRadius: 10, padding: 4 },
//   tabTrigger: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 8, borderRadius: 8, gap: 4 },
//   activeTab: { backgroundColor: "#fff" },
//   tabLabel: { fontSize: 12, fontWeight: "500", color: "#64748b" },
//   activeTabText: { color: "#2563eb" },
//   content: { paddingHorizontal: 16, paddingTop: 16 },
//   rowBetween: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
//   completionLabel: { fontWeight: "600", fontSize: 14, color: "#1e293b" },
//   completionValue: { fontWeight: "700", color: "#2563eb" },
//   skillsWrapper: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
//   skillBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#dbeafe", borderRadius: 20, paddingRight: 8 },
//   deleteBtn: { marginLeft: 4 },
//   pickerContainer: { flexDirection: "row", gap: 10, marginTop: 16, alignItems: "center" },
//   pickerWrapper: { flex: 1, borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 8, height: 45, justifyContent: "center" },
//   picker: { width: "100%" },
//   addBtn: { backgroundColor: "#2563eb", width: 45, height: 45, borderRadius: 8, justifyContent: "center", alignItems: "center" },
//   disabledBtn: { backgroundColor: "#94a3b8" }
// });
