import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

// components
import { ProgressBar } from "@/components/dashboard/progress-bar";

export default function DashboardScreen() {
  const router = useRouter();
  
  // Added missing state for the toggle
  const [isAvailable, setIsAvailable] = useState(true);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome back, John!</Text>
        <Text style={styles.subtitle}>
          Here's what's happening today.
        </Text>
      </View>

      {/* Profile Completion Card */}
      <View style={styles.profileCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Profile Completion</Text>
          <Text style={styles.primaryText}>70%</Text>
        </View>

        <ProgressBar value={70} />

        <Text style={styles.mutedText}>
          Add 2 more skills to increase your visibility
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/profile")}
        >
          <Text style={styles.primaryButtonText}>
            Complete Profile
          </Text>
          <Feather name="arrow-right" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Today's Status Card */}
      <View style={[
        styles.statusCard, 
        { 
          borderColor: isAvailable ? "#bbf7d0" : "#e5e7eb", 
          backgroundColor: isAvailable ? "#f0fdf4" : "#f9fafb" 
        }
      ]}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.sectionTitle}>📅 Today – Work Status</Text>
            <Text style={styles.mutedText}>⏰ 9 AM – 7 PM</Text>
          </View>
          <Switch
            value={isAvailable}
            onValueChange={setIsAvailable}
            trackColor={{ false: "#d1d5db", true: "#059669" }}
            thumbColor={Platform.OS === 'ios' ? undefined : "#fff"}
          />
        </View>
        <View style={styles.statusIndicator}>
          <View style={[styles.dot, { backgroundColor: isAvailable ? "#059669" : "#9ca3af" }]} />
          <Text style={[styles.statusText, { color: isAvailable ? "#065f46" : "#4b5563" }]}>
            {isAvailable ? "Available Today" : "Not Available"}
          </Text>
        </View>
      </View>

      {/* New Job Requests */}
      <Text style={styles.sectionHeading}>🔥 New Job Requests</Text>
      
      {/* Job Card 1 */}
      <View style={styles.jobCard}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <View style={styles.jobInfoRow}>
              <Feather name="map-pin" size={14} color="#6b7280" />
              <Text style={styles.jobLocation}>Madhapur <Text style={styles.mutedSmall}>(2.1 km)</Text></Text>
            </View>
            <View style={styles.jobInfoRow}>
              <Feather name="briefcase" size={14} color="#6b7280" />
              <Text style={styles.jobTitle}>Bathroom leakage repair</Text>
            </View>
            <View style={styles.jobInfoRow}>
              <MaterialCommunityIcons name="clock-outline" size={14} color="#b45309" />
              <Text style={styles.urgencyText}>Urgency: Today</Text>
            </View>
          </View>
          <Text style={styles.priceText}>₹900</Text>
        </View>
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.declineButton}>
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptButton}>
            <Text style={styles.acceptText}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Ongoing Job */}
      <View style={styles.ongoingContainer}>
        <Text style={styles.sectionTitle}>🔧 Ongoing Job</Text>
        <View style={styles.activeJobInner}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.customerName}>Rajesh Kumar</Text>
              <Text style={styles.mutedText}>Plot 45, Gachibowli</Text>
            </View>
            <TouchableOpacity style={styles.mapButton}>
              <Text style={styles.mapButtonText}>Map</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.callButton}>
              <Feather name="phone" size={16} color="#fff" />
              <Text style={styles.whiteBtnText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.chatButton}>
              <Feather name="message-circle" size={16} color="#fff" />
              <Text style={styles.whiteBtnText}>Chat</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.completeButton}>
            <Text style={styles.whiteBtnText}>Mark as Completed</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Performance Snapshot */}
      <View style={styles.whiteCard}>
        <Text style={styles.sectionTitle}>📊 Your Performance</Text>
        <View style={styles.perfRow}>
          <View style={styles.perfItem}>
            <Feather name="star" size={18} color="#f59e0b" />
            <Text style={styles.perfLabel}>Rating</Text>
            <Text style={styles.perfValue}>4.7</Text>
          </View>
          <View style={styles.perfItem}>
            <Feather name="briefcase" size={18} color="#6b7280" />
            <Text style={styles.perfLabel}>Completed</Text>
            <Text style={styles.perfValue}>42</Text>
          </View>
          <View style={styles.perfItem}>
            <Feather name="clock" size={18} color="#10b981" />
            <Text style={styles.perfLabel}>On-time</Text>
            <Text style={styles.perfValue}>96%</Text>
          </View>
        </View>
        <View >
          <ProgressBar value={85} />
          <Text style={styles.perfHint}>Complete 8 more jobs to reach ⭐ 4.8</Text>
        </View>
      </View>

      {/* Earnings Summary */}
      <View style={styles.whiteCard}>
        <Text style={styles.sectionTitle}>💰 Earnings</Text>
        <View style={styles.earningsGrid}>
          <View style={styles.earningBox}>
            <Text style={styles.mutedText}>Today</Text>
            <Text style={styles.earningAmount}>₹900</Text>
          </View>
          <View style={styles.earningBox}>
            <Text style={styles.mutedText}>This Week</Text>
            <Text style={styles.earningAmount}>₹5,400</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.darkButton}>
          <Text style={styles.darkButtonText}>View Earnings Details</Text>
          <Feather name="chevron-right" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Portfolio Section */}
      <View style={styles.whiteCard}>
        <TouchableOpacity style={styles.darkButton}>
          <Feather name="camera" size={18} color="#fff" />
          <Text style={styles.darkButtonText}>Add Work Photos</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 20,
    backgroundColor: "#fff",
    paddingBottom: 60
  },
  header: {
    marginBottom: 4
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f2937"
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4
  },
  profileCard: {
    backgroundColor: "#eef2ff",
    borderRadius: 16,
    padding: 16,
    gap: 12
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151"
  },
  primaryText: {
    color: "#2563eb",
    fontWeight: "700"
  },
  mutedText: {
    fontSize: 13,
    color: "#6b7280"
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 4
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  // New Styles for Today's Status
  statusCard: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1f2937"
  },
  statusIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4
  },
  statusText: {
    fontSize: 15,
    fontWeight: "600"
  },
  // New Styles for Job Cards
  sectionHeading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8
  },
  jobCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    ...Platform.select({
        ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
        android: { elevation: 2 }
    })
  },
  jobInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6
  },
  jobLocation: {
    fontWeight: "700",
    fontSize: 15,
    color: "#1f2937"
  },
  jobTitle: {
    fontSize: 14,
    color: "#4b5563"
  },
  urgencyText: {
    fontSize: 13,
    color: "#b45309",
    fontWeight: "600"
  },
  priceText: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827"
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12
  },
  declineButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f9fafb",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db"
  },
  acceptButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#111827",
    alignItems: "center"
  },
  declineText: { fontWeight: "600", color: "#4b5563" },
  acceptText: { fontWeight: "600", color: "#fff" },
  // Ongoing Job Styles
  ongoingContainer: {
    backgroundColor: "#eff6ff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#bfdbfe"
  },
  activeJobInner: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginTop: 12
  },
  customerName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827"
  },
  mapButton: {
    backgroundColor: "#111827",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6
  },
  mapButtonText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  callButton: {
    flex: 1,
    backgroundColor: "#059669",
    flexDirection: "row",
    gap: 8,
    padding: 10,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center"
  },
  chatButton: {
    flex: 1,
    backgroundColor: "#2563eb",
    flexDirection: "row",
    gap: 8,
    padding: 10,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center"
  },
  completeButton: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },
  whiteBtnText: { color: "#fff", fontWeight: "600" },
  // Performance Styles
  statsGrid: {
    flexDirection: "row",
    gap: 12
  },
  miniStatCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb"
  },
  // Performance & Earnings Styles
  whiteCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  perfRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 16,
  },
  perfItem: {
    alignItems: "center",
    gap: 4,
  },
  perfLabel: {
    fontSize: 12,
    color: "#6b7280",
    fontWeight: "500",
  },
  perfValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  progressContainer: {
    marginTop: 4,
  },
  perfHint: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 8,
    fontStyle: "italic",
  },
  earningsGrid: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 16,
  },
  earningBox: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  earningAmount: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    marginTop: 4,
  },
  secondaryButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    gap: 8,
  },
  secondaryButtonText: { fontWeight: "700", color: "#111827" },
  darkButton: { backgroundColor: "#111827", flexDirection: "row", justifyContent: "center", alignItems: "center", padding: 14, borderRadius: 12, gap: 8 },
  darkButtonText: { color: "#fff", fontWeight: "700" },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginTop: 4
  },
  mutedSmall: { fontSize: 12, color: "#9ca3af", fontWeight: "400" }
});