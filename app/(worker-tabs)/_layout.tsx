// import React from "react"
// import { View, Text } from "react-native"
// import { Tabs } from "expo-router"
// import { Feather } from "@expo/vector-icons"

// import Header from "@/components/layout/header" // adjust path if needed

// export default function WorkerTabsLayout() {
//   return (
//     <Tabs
//       screenOptions={{
//         // ✅ USE CUSTOM HEADER
//         header: () => <Header />,

//         tabBarActiveTintColor: "#2563eb",
//         tabBarInactiveTintColor: "#9ca3af",

//         tabBarStyle: {
//           height: 64,
//           paddingBottom: 8,
//           paddingTop: 6,
//           borderTopColor: "#f1f5f9",
//         },

//         tabBarLabelStyle: {
//           fontSize: 10,
//           fontWeight: "600",
//         },
//       }}
//     >
//       <Tabs.Screen
//         name="dashboard"
//         options={{
//           title: "Home",
//           tabBarIcon: ({ color }) => (
//             <Feather name="home" size={22} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="jobs"
//         options={{
//           title: "Jobs",
//           tabBarIcon: ({ color }) => (
//             <Feather name="briefcase" size={22} color={color} />
//           ),
//         }}
//       />

//       <Tabs.Screen
//         name="profile"
//         options={{
//           title: "Profile",
//           tabBarIcon: ({ color }) => (
//             <Feather name="user" size={22} color={color} />
//           ),
//         }}
//       />
//     </Tabs>
//   )
// }

import React from "react";
import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";

import Header from "@/components/layout/header";
import BottomNav from "@/components/layout/bottom-nav";

export default function WorkerTabsLayout() {
  return (
    <View style={styles.container}>
      {/* <Header notificationCount={3} status="verified" /> */}
      <Header />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        {/* Lazy load each tab only when clicked */}
        <Tabs.Screen name="dashboard" options={{ lazy: true }} />
        <Tabs.Screen name="jobs" options={{ lazy: true }} />
        <Tabs.Screen name="profile" options={{ lazy: true }} />
      </Tabs>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
