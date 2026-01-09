import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";

// Ensure these components exist in your @/components/dashboard/ folder
import { StatCard } from "@/components/dashboard/stat-card";
import { ProgressBar } from "@/components/dashboard/progress-bar";
import { QuickAction } from "@/components/dashboard/quick-action";

export default function DashboardScreen() {
  const router = useRouter();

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

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          title="Active Jobs"
          value={3}
          icon="briefcase"
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Proposals"
          value={8}
          icon="file-text"
          trend={{ value: 5, positive: true }}
        />
        <StatCard
          title="Earnings"
          value="$4,250"
          icon="dollar-sign"
          trend={{ value: 18, positive: true }}
        />
        <StatCard
          title="Rating"
          value="4.9"
          icon="star"
          trend={{ value: 2, positive: true }}
        />
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickGrid}>
        {/* <QuickAction
          title="Earnings"
          icon="dollar-sign"
          route="/(worker-tabs)/earnings"
        /> */}
        <QuickAction
          title="Browse"
          icon="search"
          route="/(worker-tabs)/browse"
        />
        <QuickAction
          title="Verify"
          icon="upload"
          route="/(worker-tabs)/verify"
        />
        {/* Reusing profile for settings as placeholder */}
        {/* <QuickAction
          title="Settings"
          icon="settings"
          route="/(worker-tabs)/profile"
        /> */}
         <QuickAction
          title="Portofolio"
          icon="plus-circle"
          route="/(worker-tabs)/portofolio"
        />
        <QuickAction
          title="Chat"
          icon="message-square"
          route="/(worker-tabs)/message"
        />
      </View>

      {/* Recent Messages */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Recent Messages</Text>
          <TouchableOpacity onPress={() => console.log("View all messages")}>
            <Text style={styles.link}>View all</Text>
          </TouchableOpacity>
        </View>

        {[
          {
            name: "Sarah Wilson",
            message: "Hi, can you start tomorrow?",
            time: "2m ago",
            unread: true,
          },
          {
            name: "Mike Johnson",
            message: "Thanks for the great work!",
            time: "1h ago",
            unread: false,
          },
        ].map((item, i) => (
          <View key={i} style={styles.messageRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{item.name[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.messageName}>{item.name}</Text>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <Text style={styles.mutedText} numberOfLines={1}>
                {item.message}
              </Text>
            </View>
            {item.unread && <View style={styles.unreadDot} />}
          </View>
        ))}
      </View>

      {/* Client Invites */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Client Invites</Text>
          <TouchableOpacity onPress={() => router.push("/earnings")}>
            <Text style={styles.link}>View all</Text>
          </TouchableOpacity>
        </View>

        {[
          {
            title: "Plumbing Repair",
            client: "ABC Corp",
            budget: "$200-$350",
            expires: "2 days",
          },
        ].map((item, i) => (
          <View key={i} style={styles.inviteCard}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.messageName}>{item.title}</Text>
                <Text style={styles.mutedText}>{item.client}</Text>
              </View>
              <Text style={styles.primaryText}>{item.budget}</Text>
            </View>
            <View style={styles.rowBetween}>
              <View style={styles.expiryRow}>
                <Feather name="clock" size={12} color="#6b7280" />
                <Text style={styles.timeText}>Expires in {item.expires}</Text>
              </View>
              <TouchableOpacity style={styles.applyButton}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 20,
    backgroundColor: "#fff",
    paddingBottom: 40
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
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    gap: 16,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2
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
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1f2937"
  },
  quickGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  messageRow: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    paddingVertical: 4
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: {
    fontWeight: "700",
    color: "#2563eb"
  },
  messageName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827"
  },
  timeText: {
    fontSize: 11,
    color: "#9ca3af"
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563eb"
  },
  link: {
    fontSize: 13,
    color: "#2563eb",
    fontWeight: "600"
  },
  inviteCard: {
    backgroundColor: "#f8fafc",
    padding: 14,
    borderRadius: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9"
  },
  expiryRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center"
  },
  applyButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8
  },
  applyText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600"
  },
});