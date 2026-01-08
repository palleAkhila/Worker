
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter, useSegments } from "expo-router";

// Define valid tab routes
type WorkerTabsRoutes = "dashboard" | "search" | "jobs" | "profile";

type NavItem = {
  route: WorkerTabsRoutes;
  label: string;
  icon: keyof typeof Feather.glyphMap;
};

const navItems: NavItem[] = [
  { route: "dashboard", label: "Home", icon: "home" },
  { route: "search", label: "Search", icon: "search" },
  { route: "jobs", label: "Jobs", icon: "briefcase" },
  { route: "profile", label: "Profile", icon: "user" },
];

type Props = {
  verificationStatus?: string;
};

export default function BottomNav({ verificationStatus }: Props) {
  const router = useRouter();
  const segments = useSegments(); // current route path segments
  const currentRoute = segments[segments.length - 1] as WorkerTabsRoutes;

  return (
    <View style={styles.container}>
      <View style={styles.topIndicator} />
      <View style={styles.tabContainer}>
        {navItems.map((item) => {
          const isActive = currentRoute === item.route;

          return (
            <TouchableOpacity
              key={item.route}
              style={styles.tab}
              onPress={() => {
                // Only navigate if it's not the current page
                if (!isActive) {
                //   router.push(`/(worker-tabs)/${item.route}`);
                router.push(`/(worker-tabs)/${item.route}/page`);
                }
              }}
            >

              <Feather
                name={item.icon}
                size={22}
                color={isActive ? "#2563eb" : "#9ca3af"}
              />
              <Text
                style={[
                  styles.label,
                  { color: isActive ? "#2563eb" : "#9ca3af" },
                  isActive ? styles.activeLabel : {},
                ]}
              >
                {item.label}
              </Text>
              {isActive && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  topIndicator: {
    height: 2,
    backgroundColor: "#2563eb",
    width: "100%",
  },
  tabContainer: {
    flexDirection: "row",
    height: 64,
    justifyContent: "space-around",
    alignItems: "center",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
  activeLabel: {
    fontWeight: "700",
  },
  activeIndicator: {
    position: "absolute",
    top: 0,
    height: 2,
    width: "100%",
    backgroundColor: "#2563eb",
  },
});
