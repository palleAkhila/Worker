// // import React, { useState } from "react"
// // import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Modal } from "react-native"
// // import { Card, CardContent } from "@/components/ui/card"
// // import { Button } from "@/components/ui/button"
// // import { Badge } from "@/components/ui/badge"
// // import { Colors } from "@/constants/Colors"
// // import { ArrowDownRight, ArrowUpRight, CreditCard, Calendar, TrendingUp, Download } from "lucide-react-native"


// // interface Transaction {
// //   id: string
// //   type: "earning" | "withdrawal" | "refund" | "fee"
// //   description: string
// //   amount: number
// //   date: string
// //   status: "completed" | "pending" | "failed"
// //   jobTitle?: string
// //   jobId?: string
// // }

// // const transactions: Transaction[] = [
// //   { id: "1", type: "earning", description: "Payment for Electrical Panel Upgrade", amount: 1000, date: "Dec 5, 2024", status: "completed", jobTitle: "Electrical Panel Upgrade", jobId: "2" },
// //   { id: "2", type: "withdrawal", description: "Withdrawal to Bank Account ****4532", amount: -500, date: "Dec 3, 2024", status: "completed" },
// //   { id: "3", type: "fee", description: "Platform service fee", amount: -50, date: "Dec 2, 2024", status: "completed" },
// //   { id: "4", type: "earning", description: "Payment for Bathroom Plumbing Repair", amount: 350, date: "Nov 30, 2024", status: "completed", jobTitle: "Bathroom Plumbing Repair", jobId: "3" },
// //   { id: "5", type: "earning", description: "Payment for HVAC Maintenance", amount: 75, date: "Nov 21, 2024", status: "pending", jobTitle: "HVAC Maintenance", jobId: "4" },
// //   { id: "6", type: "withdrawal", description: "Withdrawal to Bank Account ****4532", amount: -1000, date: "Nov 15, 2024", status: "completed" },
// // ]

// // const stats = {
// //   currentBalance: 1875,
// //   pendingPayouts: 75,
// //   thisMonth: 1425,
// //   lastMonth: 3200,
// //   totalEarned: 24500,
// //   nextPayout: "Dec 15, 2024",
// //   platformFee: "5%",
// // }

// // export default function EarningsPage() {
// //   const [isModalVisible, setIsModalVisible] = useState(false)
// //   const [withdrawAmount, setWithdrawAmount] = useState("")

// //   const getTransactionIcon = (type: Transaction["type"]) => {
// //     switch (type) {
// //       case "earning": return <ArrowDownRight color="green" size={20} />
// //       case "withdrawal": return <ArrowUpRight color={Colors.light.primary} size={20} />
// //       case "fee": return <ArrowUpRight color={Colors.light.muted} size={20} />
// //       case "refund": return <ArrowDownRight color="orange" size={20} />
// //     }
// //   }

// //   const getStatusColor = (status: Transaction["status"]) => {
// //     switch (status) {
// //       case "completed": return Colors.light.primary
// //       case "pending": return "orange"
// //       case "failed": return "red"
// //     }
// //   }

// //   const monthChange = ((stats.thisMonth - stats.lastMonth) / stats.lastMonth) * 100

// //   return (
// //     <ScrollView style={{ flex: 1, padding: 16, backgroundColor: Colors.light.background }}>
// //       {/* Page header */}
// //       <View style={{ marginBottom: 16 }}>
// //         <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.light.foreground }}>Earnings & Wallet</Text>
// //         <Text style={{ color: Colors.light.mutedForeground }}>Track your earnings and manage payouts</Text>
// //         <Button
// //           title="Withdraw Funds"
// //           onPress={() => setIsModalVisible(true)}
// //           style={{ marginTop: 8 }}
// //           textStyle={{ color: Colors.light.primaryForeground }}
// //         />
// //       </View>

// //       {/* Stats */}
// //       <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
// //         <Card style={{ flex: 1, backgroundColor: Colors.light.primary + "20" }}>
// //           <CardContent>
// //             <Text style={{ color: Colors.light.mutedForeground }}>Available Balance</Text>
// //             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.light.foreground }}>${stats.currentBalance.toLocaleString()}</Text>
// //           </CardContent>
// //         </Card>

// //         <Card style={{ flex: 1 }}>
// //           <CardContent>
// //             <Text style={{ color: Colors.light.mutedForeground }}>Pending Payouts</Text>
// //             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.light.foreground }}>${stats.pendingPayouts.toLocaleString()}</Text>
// //           </CardContent>
// //         </Card>

// //         <Card style={{ flex: 1 }}>
// //           <CardContent>
// //             <Text style={{ color: Colors.light.mutedForeground }}>This Month</Text>
// //             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.light.foreground }}>${stats.thisMonth.toLocaleString()}</Text>
// //             <Text style={{ color: monthChange >= 0 ? "green" : "red" }}>{monthChange >= 0 ? "+" : ""}{monthChange.toFixed(1)}% vs last month</Text>
// //           </CardContent>
// //         </Card>

// //         <Card style={{ flex: 1 }}>
// //           <CardContent>
// //             <Text style={{ color: Colors.light.mutedForeground }}>Total Earned</Text>
// //             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.light.foreground }}>${stats.totalEarned.toLocaleString()}</Text>
// //           </CardContent>
// //         </Card>
// //       </View>

// //       {/* Transactions */}
// //       <View style={{ marginTop: 16 }}>
// //         <Text style={{ fontWeight: "bold", fontSize: 18, color: Colors.light.foreground }}>Transaction History</Text>
// //         {transactions.map((tx) => (
// //           <Card key={tx.id} style={{ marginTop: 8 }}>
// //             <CardContent style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
// //               <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
// //                 <View style={{ padding: 8, borderRadius: 20, backgroundColor: Colors.light.muted }}>{getTransactionIcon(tx.type)}</View>
// //                 <View>
// //                   <Text style={{ fontWeight: "bold", color: Colors.light.foreground }}>{tx.description}</Text>
// //                   <Text style={{ fontSize: 12, color: Colors.light.mutedForeground }}>{tx.date}</Text>
// //                 </View>
// //               </View>
// //               <View style={{ alignItems: "flex-end" }}>
// //                 <Badge color={getStatusColor(tx.status)}>{tx.status}</Badge>
// //                 <Text style={{ fontWeight: "bold", color: tx.amount >= 0 ? "green" : Colors.light.foreground }}>
// //                   {tx.amount >= 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
// //                 </Text>
// //               </View>
// //             </CardContent>
// //           </Card>
// //         ))}
// //       </View>

// //       {/* Withdraw Modal */}
// //       <Modal visible={isModalVisible} transparent animationType="slide">
// //         <View style={{ flex: 1, backgroundColor: "#000000aa", justifyContent: "center", padding: 16 }}>
// //           <View style={{ backgroundColor: Colors.light.card, borderRadius: 12, padding: 16 }}>
// //             <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 8 }}>Withdraw Funds</Text>
// //             <Text>Available Balance: ${stats.currentBalance.toLocaleString()}</Text>
// //             <TextInput
// //               placeholder="Enter amount"
// //               keyboardType="numeric"
// //               value={withdrawAmount}
// //               onChangeText={setWithdrawAmount}
// //               style={{ borderWidth: 1, borderColor: Colors.light.border, padding: 8, borderRadius: 8, marginVertical: 8 }}
// //             />
// //             <Button title={`Withdraw $${withdrawAmount || "0"}`} onPress={() => {}} style={{ marginTop: 8 }} />
// //             <Button title="Cancel" onPress={() => setIsModalVisible(false)} variant="outline" style={{ marginTop: 8 }} />
// //           </View>
// //         </View>
// //       </Modal>
// //     </ScrollView>
// //   )
// // }


// // app/worker-tabs/earnings/page.tsx
// import React, { useState } from "react"
// import { View, Text, ScrollView, TextInput, Modal } from "react-native"
// import { Card, CardContent } from "@/components/ui/card"
// import Button from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { Colors } from "@/constants/Colors"
// import { ArrowDownRight, ArrowUpRight } from "lucide-react-native"

// interface Transaction {
//   id: string
//   type: "earning" | "withdrawal" | "refund" | "fee"
//   description: string
//   amount: number
//   date: string
//   status: "completed" | "pending" | "failed"
//   jobTitle?: string
//   jobId?: string
// }

// const transactions: Transaction[] = [
//   { id: "1", type: "earning", description: "Payment for Electrical Panel Upgrade", amount: 1000, date: "Dec 5, 2024", status: "completed", jobTitle: "Electrical Panel Upgrade", jobId: "2" },
//   { id: "2", type: "withdrawal", description: "Withdrawal to Bank Account ****4532", amount: -500, date: "Dec 3, 2024", status: "completed" },
//   { id: "3", type: "fee", description: "Platform service fee", amount: -50, date: "Dec 2, 2024", status: "completed" },
//   { id: "4", type: "earning", description: "Payment for Bathroom Plumbing Repair", amount: 350, date: "Nov 30, 2024", status: "completed", jobTitle: "Bathroom Plumbing Repair", jobId: "3" },
//   { id: "5", type: "earning", description: "Payment for HVAC Maintenance", amount: 75, date: "Nov 21, 2024", status: "pending", jobTitle: "HVAC Maintenance", jobId: "4" },
//   { id: "6", type: "withdrawal", description: "Withdrawal to Bank Account ****4532", amount: -1000, date: "Nov 15, 2024", status: "completed" },
// ]

// const stats = {
//   currentBalance: 1875,
//   pendingPayouts: 75,
//   thisMonth: 1425,
//   lastMonth: 3200,
//   totalEarned: 24500,
//   nextPayout: "Dec 15, 2024",
//   platformFee: "5%",
// }

// export default function EarningsPage() {
//   const [isModalVisible, setIsModalVisible] = useState(false)
//   const [withdrawAmount, setWithdrawAmount] = useState("")

//   /** Transaction icons */
//   const getTransactionIcon = (type: Transaction["type"]) => {
//     switch (type) {
//       case "earning":
//         return <ArrowDownRight color="green" size={20} />
//       case "withdrawal":
//         return <ArrowUpRight color={Colors.primary} size={20} />
//       case "fee":
//         return <ArrowUpRight color={Colors.gray[500]} size={20} />
//       case "refund":
//         return <ArrowDownRight color="orange" size={20} />
//     }
//   }

//   /** Transaction status color */
//   const getStatusColor = (status: Transaction["status"]) => {
//     switch (status) {
//       case "completed":
//         return Colors.primary
//       case "pending":
//         return "orange"
//       case "failed":
//         return "red"
//     }
//   }

//   const monthChange = ((stats.thisMonth - stats.lastMonth) / stats.lastMonth) * 100

//   return (
//     <ScrollView style={{ flex: 1, padding: 16, backgroundColor: Colors.background }}>
//       {/* Header */}
//       <View style={{ marginBottom: 16 }}>
//         <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.text }}>Earnings & Wallet</Text>
//         <Text style={{ color: Colors.textSecondary }}>Track your earnings and manage payouts</Text>
//         <Button
//           title="Withdraw Funds"
//           onPress={() => setIsModalVisible(true)}
//           style={{ marginTop: 8 }}
//         />
//       </View>

//       {/* Stats */}
//       <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
//         <Card style={{ flex: 1, backgroundColor: Colors.primary + "20" }}>
//           <CardContent>
//             <Text style={{ color: Colors.textSecondary }}>Available Balance</Text>
//             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.text }}>
//               ${stats.currentBalance.toLocaleString()}
//             </Text>
//           </CardContent>
//         </Card>

//         <Card style={{ flex: 1 }}>
//           <CardContent>
//             <Text style={{ color: Colors.textSecondary }}>Pending Payouts</Text>
//             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.text }}>
//               ${stats.pendingPayouts.toLocaleString()}
//             </Text>
//           </CardContent>
//         </Card>

//         <Card style={{ flex: 1 }}>
//           <CardContent>
//             <Text style={{ color: Colors.textSecondary }}>This Month</Text>
//             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.text }}>
//               ${stats.thisMonth.toLocaleString()}
//             </Text>
//             <Text style={{ color: monthChange >= 0 ? "green" : "red" }}>
//               {monthChange >= 0 ? "+" : ""}
//               {monthChange.toFixed(1)}% vs last month
//             </Text>
//           </CardContent>
//         </Card>

//         <Card style={{ flex: 1 }}>
//           <CardContent>
//             <Text style={{ color: Colors.textSecondary }}>Total Earned</Text>
//             <Text style={{ fontSize: 24, fontWeight: "bold", color: Colors.text }}>
//               ${stats.totalEarned.toLocaleString()}
//             </Text>
//           </CardContent>
//         </Card>
//       </View>

//       {/* Transactions */}
//       <View style={{ marginTop: 16 }}>
//         <Text style={{ fontWeight: "bold", fontSize: 18, color: Colors.text }}>Transaction History</Text>
//         {transactions.map((tx) => (
//           <Card key={tx.id} style={{ marginTop: 8 }}>
//             <CardContent style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
//               <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
//                 <View style={{ padding: 8, borderRadius: 20, backgroundColor: Colors.gray[200] }}>
//                   {getTransactionIcon(tx.type)}
//                 </View>
//                 <View>
//                   <Text style={{ fontWeight: "bold", color: Colors.text }}>{tx.description}</Text>
//                   <Text style={{ fontSize: 12, color: Colors.textSecondary }}>{tx.date}</Text>
//                 </View>
//               </View>
//               <View style={{ alignItems: "flex-end" }}>
//                 <Badge color={getStatusColor(tx.status)}>{tx.status}</Badge>
//                 <Text style={{ fontWeight: "bold", color: tx.amount >= 0 ? "green" : Colors.text }}>
//                   {tx.amount >= 0 ? "+" : ""}${Math.abs(tx.amount).toLocaleString()}
//                 </Text>
//               </View>
//             </CardContent>
//           </Card>
//         ))}
//       </View>

//       {/* Withdraw Modal */}
//       <Modal visible={isModalVisible} transparent animationType="slide">
//         <View style={{ flex: 1, backgroundColor: "#000000aa", justifyContent: "center", padding: 16 }}>
//           <View style={{ backgroundColor: Colors.surface, borderRadius: 12, padding: 16 }}>
//             <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 8 }}>Withdraw Funds</Text>
//             <Text>Available Balance: ${stats.currentBalance.toLocaleString()}</Text>
//             <TextInput
//               placeholder="Enter amount"
//               keyboardType="numeric"
//               value={withdrawAmount}
//               onChangeText={setWithdrawAmount}
//               style={{ borderWidth: 1, borderColor: Colors.border, padding: 8, borderRadius: 8, marginVertical: 8 }}
//             />
//             <Button title={`Withdraw $${withdrawAmount || "0"}`} onPress={() => {}} style={{ marginTop: 8 }} />
//             <Button title="Cancel" onPress={() => setIsModalVisible(false)} variant="outline" style={{ marginTop: 8 }} />
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   )
// }
