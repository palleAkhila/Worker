import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Feather } from "@expo/vector-icons"

type VerificationStatus = "pending" | "verified" | "warning"

type Props = {
  notificationCount?: number
  status?: VerificationStatus
}

const STATUS_CONFIG = {
  pending: { label: "Pending", bg: "#FEF3C7", text: "#92400E" },
  verified: { label: "Verified", bg: "#DCFCE7", text: "#166534" },
  warning: { label: "Warning", bg: "#FEE2E2", text: "#991B1B" },
} as const

export default function Header({
  notificationCount = 3,
  status = "pending",
}: Props) {
  const statusConfig = STATUS_CONFIG[status]

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <View style={styles.header}>
        {/* LEFT */}
        <View style={styles.left}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>W</Text>
          </View>
          <Text style={styles.title}>WorkerHub</Text>
        </View>

        {/* RIGHT */}
        <View style={styles.right}>
          {/* Status Badge */}
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusConfig.bg },
            ]}
          >
            <Text style={[styles.statusText, { color: statusConfig.text }]}>
              {statusConfig.label}
            </Text>
          </View>

          {/* Wallet */}
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="credit-card" size={20} color="#6b7280" />
          </TouchableOpacity>

          {/* Notifications */}
          <TouchableOpacity style={styles.iconButton}>
            <Feather name="bell" size={20} color="#6b7280" />
            {notificationCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{notificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "#fff",
  },

  header: {
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  logo: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },

  iconButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
})
