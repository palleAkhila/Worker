import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Dimensions,
} from "react-native";
import {
  Clock,
  DollarSign,
  MessageSquare,
  CheckCircle,
  Calendar,
  Upload,
  AlertTriangle,
  ArrowRight,
  X,
} from "lucide-react-native";

const { height } = Dimensions.get("window");

// Mock Data from Source
const activeJobs = [
  {
    id: "1",
    title: "Electrical Panel Upgrade",
    client: "Mike Johnson",
    clientAvatar: "M",
    totalAmount: 2800,
    paidAmount: 1000,
    dueDate: "Dec 12, 2024",
    status: "in-progress",
    progress: 45,
    unreadMessages: 2,
    isOnline: true,
    milestones: [
      { id: "m1", title: "Initial inspection", amount: 500, status: "completed" },
      { id: "m2", title: "Panel installation", amount: 1200, status: "in-progress" },
    ],
  },
  {
    id: "2",
    title: "Kitchen Sink Installation",
    client: "Sarah Wilson",
    clientAvatar: "S",
    totalAmount: 200,
    paidAmount: 0,
    dueDate: "Dec 11, 2024",
    status: "upcoming",
    progress: 0,
    unreadMessages: 0,
    isOnline: false,
    milestones: [],
  },
];

export default function ActiveJobsScreen() {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedJob, setSelectedJob] = useState<any>(null);

  const StatusBadge = ({ status }: { status: string }) => {
    const styles_map: any = {
      "in-progress": { bg: "#eff6ff", text: "#2563eb", label: "In Progress" },
      upcoming: { bg: "#fffbeb", text: "#d97706", label: "Upcoming" },
      completed: { bg: "#f0fdf4", text: "#16a34a", label: "Completed" },
      disputed: { bg: "#fef2f2", text: "#dc2626", label: "Disputed" },
    };
    const config = styles_map[status] || styles_map["upcoming"];
    return (
      <View style={[styles.badge, { backgroundColor: config.bg }]}>
        <Text style={[styles.badgeText, { color: config.text }]}>{config.label}</Text>
      </View>
    );
  };

  const JobCard = ({ job }: { job: any }) => (
    <View style={[styles.card, job.status === "disputed" && styles.disputedCard]}>
      <View style={styles.cardHeader}>
        <View style={styles.clientInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{job.clientAvatar}</Text>
            {job.isOnline && <View style={styles.onlineIndicator} />}
          </View>
          <View>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.clientName}>{job.client}</Text>
          </View>
        </View>
        <StatusBadge status={job.status} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressLabelRow}>
          <Text style={styles.progressLabel}>Progress</Text>
          <Text style={styles.progressValue}>{job.progress}%</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${job.progress}%` }]} />
        </View>
      </View>

      {/* Meta Info */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <DollarSign size={14} color="#64748b" />
          <Text style={styles.metaText}>${job.paidAmount}/${job.totalAmount}</Text>
        </View>
        <View style={styles.metaItem}>
          <Calendar size={14} color="#64748b" />
          <Text style={styles.metaText}>{job.dueDate}</Text>
        </View>
        {job.unreadMessages > 0 && (
          <View style={styles.metaItem}>
            <MessageSquare size={14} color="#2563eb" />
            <Text style={[styles.metaText, { color: "#2563eb" }]}>{job.unreadMessages} new</Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.cardActions}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.iconAction}><MessageSquare size={18} color="#64748b" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconAction}><Upload size={18} color="#64748b" /></TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={styles.detailsBtn} 
          onPress={() => setSelectedJob(job)}
        >
          <Text style={styles.detailsBtnText}>Details</Text>
          <ArrowRight size={16} color="#2563eb" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollPadding}>
        <Text style={styles.pageTitle}>Active Jobs</Text>
        <Text style={styles.pageSubtitle}>Track and manage your current jobs</Text>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Clock size={20} color="#2563eb" />
            <Text style={styles.statNumber}>{activeJobs.length}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: "#fffbeb" }]}>
            <AlertTriangle size={20} color="#d97706" />
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Disputes</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          {["active", "upcoming", "completed"].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Jobs List */}
        <View style={styles.list}>
          {activeJobs
            .filter((j) => (activeTab === "active" ? j.status === "in-progress" : j.status === activeTab))
            .map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
        </View>
      </ScrollView>

      {/* Details Modal */}
      <Modal visible={!!selectedJob} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedJob?.title}</Text>
              <TouchableOpacity onPress={() => setSelectedJob(null)}><X size={24} color="#000" /></TouchableOpacity>
            </View>
            <ScrollView>
              <Text style={styles.modalSectionTitle}>Milestones</Text>
              {selectedJob?.milestones.map((m: any, i: number) => (
                <View key={m.id} style={styles.milestoneRow}>
                  <Text style={styles.milestoneIndex}>{i + 1}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.milestoneTitle}>{m.title}</Text>
                    <Text style={styles.milestoneAmount}>${m.amount}</Text>
                  </View>
                  <Text style={styles.milestoneStatus}>{m.status}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  scrollPadding: { padding: 20, paddingTop: 60 },
  pageTitle: { fontSize: 24, fontWeight: "bold", color: "#1e293b" },
  pageSubtitle: { fontSize: 14, color: "#64748b", marginBottom: 20 },
  statsGrid: { flexDirection: "row", gap: 12, marginBottom: 25 },
  statCard: { flex: 1, backgroundColor: "#eff6ff", padding: 15, borderRadius: 12, alignItems: "center" },
  statNumber: { fontSize: 20, fontWeight: "bold", marginTop: 5 },
  statLabel: { fontSize: 12, color: "#64748b" },
  tabBar: { flexDirection: "row", backgroundColor: "#e2e8f0", padding: 4, borderRadius: 8, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 8, alignItems: "center", borderRadius: 6 },
  activeTab: { backgroundColor: "#fff" },
  tabText: { fontSize: 13, color: "#64748b", fontWeight: "600" },
  activeTabText: { color: "#2563eb" },
  list: { gap: 16 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 16,  borderColor: "#e2e8f0" },
  disputedCard: { borderColor: "#fecaca", borderWidth: 1 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  clientInfo: { flexDirection: "row", gap: 12, flex: 1 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#f1f5f9", alignItems: "center", justifyContent: "center" },
  avatarText: { fontWeight: "bold", color: "#2563eb" },
  onlineIndicator: { position: "absolute", right: 0, bottom: 0, width: 10, height: 10, borderRadius: 5, backgroundColor: "#22c55e", borderWeight: 2, borderColor: "#fff" },
  jobTitle: { fontSize: 16, fontWeight: "bold", color: "#1e293b" },
  clientName: { fontSize: 13, color: "#64748b" },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { fontSize: 11, fontWeight: "bold" },
  progressSection: { marginVertical: 15 },
  progressLabelRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  progressLabel: { fontSize: 12, color: "#64748b" },
  progressValue: { fontSize: 12, fontWeight: "600" },
  progressBarBg: { height: 8, backgroundColor: "#f1f5f9", borderRadius: 4 },
  progressBarFill: { height: "100%", backgroundColor: "#2563eb", borderRadius: 4 },
  metaRow: { flexDirection: "row", gap: 15, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: "#f1f5f9" },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  metaText: { fontSize: 12, color: "#64748b" },
  cardActions: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 12 },
  leftActions: { flexDirection: "row", gap: 15 },
  iconAction: { padding: 5 },
  detailsBtn: { flexDirection: "row", alignItems: "center", gap: 5 },
  detailsBtnText: { color: "#2563eb", fontWeight: "600", fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, height: height * 0.7 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold" },
  modalSectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 15 },
  milestoneRow: { flexDirection: "row", gap: 12, padding: 12, backgroundColor: "#f8fafc", borderRadius: 10, marginBottom: 10 },
  milestoneIndex: { color: "#64748b", fontWeight: "bold" },
  milestoneTitle: { fontSize: 14, fontWeight: "500" },
  milestoneAmount: { fontSize: 12, color: "#64748b" },
  milestoneStatus: { fontSize: 11, color: "#2563eb", fontWeight: "bold" },
});