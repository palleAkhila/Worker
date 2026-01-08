import React from "react"
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Feather } from "@expo/vector-icons"
import { StatCard } from "@/components/dashboard/stat-card"
import { ProgressBar } from "@/components/dashboard/progress-bar"
import { QuickAction } from "@/components/dashboard/quick-action"


export default function DashboardScreen() {
  const navigation = useNavigation()

  return (

    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View>
        <Text style={styles.title}>Welcome back, John!</Text>
        <Text style={styles.subtitle}>
          Here's what's happening today.
        </Text>
      </View>

      {/* Profile Completion */}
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
          onPress={() => navigation.navigate("EditProfile" as never)}
        >
          <Text style={styles.primaryButtonText}>
            Complete Profile
          </Text>
          <Feather name="arrow-right" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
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
        <QuickAction title="Browse" icon="search" route="Jobs" />
        <QuickAction title="Verify" icon="upload" route="Proofs" />
        <QuickAction title="Portfolio" icon="plus-circle" route="Portfolio" />
        <QuickAction title="Chat" icon="message-square" route="Messages" />
      </View>

      {/* Recent Messages */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Recent Messages</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Messages" as never)}
          >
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
          {
            name: "Emily Chen",
            message: "Project completed successfully",
            time: "3h ago",
            unread: false,
          },
        ].map((item, i) => (
          <View key={i} style={styles.messageRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name[0]}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.messageName}>
                  {item.name}
                </Text>
                <Text style={styles.timeText}>
                  {item.time}
                </Text>
              </View>
              <Text style={styles.mutedText}>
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
          <TouchableOpacity
            onPress={() => navigation.navigate("Proposals" as never)}
          >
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
          {
            title: "Electrical Work",
            client: "Home Services",
            budget: "$150-$300",
            expires: "5 days",
          },
        ].map((item, i) => (
          <View key={i} style={styles.inviteCard}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.messageName}>
                  {item.title}
                </Text>
                <Text style={styles.mutedText}>
                  {item.client}
                </Text>
              </View>
              <Text style={styles.primaryText}>
                {item.budget}
              </Text>
            </View>

            <View style={styles.rowBetween}>
              <View style={styles.expiryRow}>
                <Feather
                  name="clock"
                  size={12}
                  color="#6b7280"
                />
                <Text style={styles.timeText}>
                  Expires in {item.expires}
                </Text>
              </View>

              <TouchableOpacity style={styles.applyButton}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280",
  },
  profileCard: {
    backgroundColor: "#eef2ff",
    borderRadius: 14,
    padding: 14,
    gap: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    gap: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
  },
  primaryText: {
    color: "#4f46e5",
    fontWeight: "700",
  },
  mutedText: {
    fontSize: 12,
    color: "#6b7280",
  },
  primaryButton: {
    backgroundColor: "#4f46e5",
    padding: 10,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sectionTitle: {
    fontWeight: "600",
  },
  quickGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  messageRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e7ff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontWeight: "700",
    color: "#4f46e5",
  },
  messageName: {
    fontSize: 13,
    fontWeight: "600",
  },
  timeText: {
    fontSize: 10,
    color: "#9ca3af",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4f46e5",
  },
  link: {
    fontSize: 12,
    color: "#4f46e5",
    fontWeight: "600",
  },
  inviteCard: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 10,
    gap: 10,
  },
  expiryRow: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  applyButton: {
    backgroundColor: "#4f46e5",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  applyText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
})
