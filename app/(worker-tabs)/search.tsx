// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TextInput,
//   TouchableOpacity,
//   Dimensions,
//   Modal,
// } from "react-native";
// import { Search, Filter, SlidersHorizontal, MapPin, Clock, Star } from "lucide-react-native";

// // Mock Data
// const jobs = [
//   {
//     id: "1",
//     title: "Kitchen Sink Installation",
//     client: "Sarah Wilson",
//     rating: 4.8,
//     budget: "$150 - $250",
//     distance: "2.5 mi",
//     postedAt: "2h ago",
//     isUrgent: true,
//   },
//   {
//     id: "2",
//     title: "Electrical Panel Upgrade",
//     client: "Mike Johnson",
//     rating: 4.9,
//     budget: "$2000 - $3500",
//     distance: "8 mi",
//     postedAt: "5h ago",
//     isUrgent: false,
//   },
// ];

// export default function JobsScreen() {
//   const [activeTab, setActiveTab] = useState("recommended");
//   const [searchQuery, setSearchQuery] = useState("");

//   const JobCard = ({ item }: { item: typeof jobs[0] }) => (
//     <TouchableOpacity style={styles.card}>
//       <View style={styles.cardHeader}>
//         <Text style={styles.jobTitle}>{item.title}</Text>
//         {item.isUrgent && (
//           <View style={styles.urgentBadge}>
//             <Text style={styles.urgentText}>Urgent</Text>
//           </View>
//         )}
//       </View>

//       <View style={styles.clientRow}>
//         <Text style={styles.clientName}>{item.client}</Text>
//         <View style={styles.ratingRow}>
//           <Star size={12} color="#fbbf24" fill="#fbbf24" />
//           <Text style={styles.ratingText}>{item.rating}</Text>
//         </View>
//       </View>

//       <View style={styles.metaRow}>
//         <View style={styles.metaItem}>
//           <MapPin size={14} color="#64748b" />
//           <Text style={styles.metaText}>{item.distance}</Text>
//         </View>
//         <View style={styles.metaItem}>
//           <Clock size={14} color="#64748b" />
//           <Text style={styles.metaText}>{item.postedAt}</Text>
//         </View>
//         <Text style={styles.priceText}>{item.budget}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Browse Jobs</Text>
//           <Text style={styles.subtitle}>Find opportunities that match your skills</Text>
//         </View>

//         {/* Search Bar */}
//         <View style={styles.searchRow}>
//           <View style={styles.searchContainer}>
//             <Search size={18} color="#64748b" style={styles.searchIcon} />
//             <TextInput
//               placeholder="Search jobs..."
//               value={searchQuery}
//               onChangeText={setSearchQuery}
//               style={styles.input}
//             />
//           </View>
//           <TouchableOpacity style={styles.filterBtn}>
//             <Filter size={20} color="#1e293b" />
//           </TouchableOpacity>
//         </View>

//         {/* Sort Toggle */}
//         <TouchableOpacity style={styles.sortBtn}>
//           <SlidersHorizontal size={16} color="#64748b" />
//           <Text style={styles.sortBtnText}>Sort by: Relevance</Text>
//         </TouchableOpacity>

//         {/* Custom Tabs */}
//         <View style={styles.tabContainer}>
//           <TouchableOpacity
//             onPress={() => setActiveTab("recommended")}
//             style={[styles.tab, activeTab === "recommended" && styles.activeTab]}
//           >
//             <Text style={[styles.tabText, activeTab === "recommended" && styles.activeTabText]}>Recommended</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={() => setActiveTab("all")}
//             style={[styles.tab, activeTab === "all" && styles.activeTab]}
//           >
//             <Text style={[styles.tabText, activeTab === "all" && styles.activeTabText]}>All Jobs</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Jobs List */}
//         <View style={styles.list}>
//           {jobs.map((item) => (
//             <JobCard key={item.id} item={item} />
//           ))}
//         </View>
        
//         <TouchableOpacity style={styles.loadMore}>
//           <Text style={styles.loadMoreText}>Load More Jobs</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },
//   scrollContent: { padding: 20, paddingTop: 60 },
//   header: { marginBottom: 20 },
//   title: { fontSize: 24, fontWeight: "bold", color: "#1e293b" },
//   subtitle: { fontSize: 14, color: "#64748b", marginTop: 4 },
//   searchRow: { flexDirection: "row", gap: 10, marginBottom: 15 },
//   searchContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#f1f5f9", borderRadius: 10, paddingHorizontal: 12 },
//   searchIcon: { marginRight: 8 },
//   input: { flex: 1, height: 45, fontSize: 14 },
//   filterBtn: { width: 45, height: 45, backgroundColor: "#fff", borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 10, justifyContent: "center", alignItems: "center" },
//   sortBtn: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 20, padding: 8, borderRadius: 8, borderColor: '#e2e8f0', backgroundColor: '#f8fafc', alignSelf: 'flex-start' },
//   sortBtnText: { fontSize: 13, color: "#64748b" },
//   tabContainer: { flexDirection: "row", backgroundColor: "#f1f5f9", borderRadius: 8, padding: 4, marginBottom: 20 },
//   tab: { flex: 1, paddingVertical: 8, alignItems: "center", borderRadius: 6 },
//   activeTab: { backgroundColor: "#fff", elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 1 },
//   tabText: { fontSize: 14, color: "#64748b", fontWeight: "500" },
//   activeTabText: { color: "#2563eb", fontWeight: "700" },
//   list: { gap: 12 },
//   card: { padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#e2e8f0", backgroundColor: "#fff" },
//   cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
//   jobTitle: { fontSize: 16, fontWeight: "bold", color: "#1e293b", flex: 1 },
//   urgentBadge: { backgroundColor: "#fef2f2", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
//   urgentText: { color: "#ef4444", fontSize: 11, fontWeight: "bold" },
//   clientRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 },
//   clientName: { fontSize: 13, color: "#475569" },
//   ratingRow: { flexDirection: "row", alignItems: "center", gap: 2 },
//   ratingText: { fontSize: 12, fontWeight: "600", color: "#fbbf24" },
//   metaRow: { flexDirection: "row", alignItems: "center", gap: 12, borderTopWidth: 1, borderTopColor: "#f1f5f9", paddingTop: 12 },
//   metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
//   metaText: { fontSize: 12, color: "#64748b" },
//   priceText: { marginLeft: "auto", fontWeight: "bold", color: "#2563eb" },
//   loadMore: { marginTop: 20, padding: 15, borderRadius: 10, borderWidth: 1, borderColor: "#e2e8f0", alignItems: "center" },
//   loadMoreText: { color: "#64748b", fontWeight: "600" }
// });


import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  Dimensions,
} from "react-native";
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  MapPin, 
  Clock, 
  Star, 
  X,
  ChevronRight
} from "lucide-react-native";

const { height, width } = Dimensions.get("window");

// Full Job Data
const ALL_JOBS = [
  { id: "1", title: "Kitchen Sink Installation", client: "Sarah Wilson", rating: 4.8, budget: 200, category: "plumbing", distance: 2.5, postedAt: "2h ago", isUrgent: true },
  { id: "2", title: "Electrical Panel Upgrade", client: "Mike Johnson", rating: 4.9, budget: 2500, category: "electrical", distance: 8, postedAt: "5h ago", isUrgent: false },
  { id: "3", title: "HVAC Maintenance Service", client: "ABC Properties", rating: 4.7, budget: 150, category: "hvac", distance: 5, postedAt: "1d ago", isUrgent: false },
  { id: "4", title: "Bathroom Plumbing Repair", client: "John Smith", rating: 4.5, budget: 220, category: "plumbing", distance: 15, postedAt: "2d ago", isUrgent: false },
];

export default function JobsScreen() {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState<"recommended" | "all">("recommended");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [maxDistance, setMaxDistance] = useState(50);
  const [sortBy, setSortBy] = useState("relevance");

  // Filtering Logic
  const filteredJobs = useMemo(() => {
    return ALL_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = category === "all" || job.category === category;
      const matchesDistance = job.distance <= maxDistance;
      return matchesSearch && matchesCategory && matchesDistance;
    });
  }, [searchQuery, category, maxDistance]);

  const recommendedJobs = useMemo(() => {
    return filteredJobs.filter(job => job.rating >= 4.7 || job.isUrgent);
  }, [filteredJobs]);

  const displayJobs = activeTab === "recommended" ? recommendedJobs : filteredJobs;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Page Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Browse Jobs</Text>
          <Text style={styles.subtitle}>Find opportunities that match your skills</Text>
        </View>

        {/* Search & Filter Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Search size={18} color="#64748b" style={styles.searchIcon} />
            <TextInput
              placeholder="Search jobs..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.input}
            />
          </View>
          <TouchableOpacity 
            style={[styles.filterBtn, category !== 'all' && styles.filterBtnActive]} 
            onPress={() => setIsFilterOpen(true)}
          >
            <Filter size={20} color={category !== 'all' ? "#fff" : "#1e293b"} />
          </TouchableOpacity>
        </View>

        {/* Sort Toggle */}
        <View style={styles.sortContainer}>
          <SlidersHorizontal size={14} color="#64748b" />
          <Text style={styles.sortLabel}>Sort by: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            onPress={() => setActiveTab("recommended")}
            style={[styles.tab, activeTab === "recommended" && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === "recommended" && styles.activeTabText]}>Recommended</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab("all")}
            style={[styles.tab, activeTab === "all" && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === "all" && styles.activeTabText]}>All Jobs</Text>
          </TouchableOpacity>
        </View>

        {/* Jobs List */}
        <View style={styles.list}>
          {displayJobs.length > 0 ? (
            displayJobs.map((job) => (
              <TouchableOpacity key={job.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  {job.isUrgent && <View style={styles.urgentBadge}><Text style={styles.urgentText}>Urgent</Text></View>}
                </View>

                <View style={styles.clientRow}>
                  <Text style={styles.clientName}>{job.client}</Text>
                  <View style={styles.ratingRow}>
                    <Star size={12} color="#fbbf24" fill="#fbbf24" />
                    <Text style={styles.ratingText}>{job.rating}</Text>
                  </View>
                </View>

                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <MapPin size={14} color="#64748b" />
                    <Text style={styles.metaText}>{job.distance} mi</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Clock size={14} color="#64748b" />
                    <Text style={styles.metaText}>{job.postedAt}</Text>
                  </View>
                  <Text style={styles.priceText}>${job.budget}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No jobs found matching your criteria.</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* --- Filter Bottom Sheet (Modal) --- */}
      <Modal visible={isFilterOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setIsFilterOpen(false)}>
                <X size={24} color="#1e293b" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.filterLabel}>Category</Text>
              <View style={styles.categoryGrid}>
                {['all', 'plumbing', 'electrical', 'hvac', 'painting'].map((cat) => (
                  <TouchableOpacity 
                    key={cat} 
                    onPress={() => setCategory(cat)}
                    style={[styles.catChip, category === cat && styles.catChipActive]}
                  >
                    <Text style={[styles.catChipText, category === cat && styles.catChipTextActive]}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.filterLabel}>Max Distance ({maxDistance} miles)</Text>
              {/* Note: In a real app, use @react-native-community/slider here */}
              <View style={styles.distanceBar}>
                <TouchableOpacity onPress={() => setMaxDistance(10)} style={styles.distBtn}><Text>10mi</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setMaxDistance(25)} style={styles.distBtn}><Text>25mi</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setMaxDistance(50)} style={styles.distBtn}><Text>50mi</Text></TouchableOpacity>
              </View>
            </ScrollView>

            <TouchableOpacity style={styles.applyBtn} onPress={() => setIsFilterOpen(false)}>
              <Text style={styles.applyBtnText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { padding: 20, paddingTop: 60, paddingBottom: 100 },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1e293b" },
  subtitle: { fontSize: 14, color: "#64748b", marginTop: 4 },
  
  searchRow: { flexDirection: "row", gap: 10, marginBottom: 15 },
  searchContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#f1f5f9", borderRadius: 12, paddingHorizontal: 12 },
  searchIcon: { marginRight: 8 },
  input: { flex: 1, height: 48, fontSize: 15 },
  filterBtn: { width: 48, height: 48, backgroundColor: "#fff", borderWidth: 1, borderColor: "#e2e8f0", borderRadius: 12, justifyContent: "center", alignItems: "center" },
  filterBtnActive: { backgroundColor: '#2563eb', borderColor: '#2563eb' },

  sortContainer: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 20 },
  sortLabel: { fontSize: 13, color: "#64748b", fontWeight: "500" },

  tabContainer: { flexDirection: "row", backgroundColor: "#f1f5f9", borderRadius: 10, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
  activeTab: { backgroundColor: "#fff", shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  tabText: { fontSize: 14, color: "#64748b", fontWeight: "600" },
  activeTabText: { color: "#2563eb" },

  list: { gap: 14 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, borderColor: "#e2e8f0", backgroundColor: "#fff" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", gap: 10, marginBottom: 8 },
  jobTitle: { fontSize: 17, fontWeight: "bold", color: "#1e293b", flex: 1 },
  urgentBadge: { backgroundColor: "#fef2f2", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  urgentText: { color: "#ef4444", fontSize: 11, fontWeight: "800", textTransform: "uppercase" },
  
  clientRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 15 },
  clientName: { fontSize: 14, color: "#475569" },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 2, backgroundColor: '#fffbeb', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  ratingText: { fontSize: 12, fontWeight: "700", color: "#b45309" },

  metaRow: { flexDirection: "row", alignItems: "center", gap: 15, borderTopWidth: 1, borderTopColor: "#f1f5f9", paddingTop: 12 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 13, color: "#64748b" },
  priceText: { marginLeft: "auto", fontSize: 16, fontWeight: "800", color: "#2563eb" },

  emptyState: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#94a3b8' },

  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, height: height * 0.7 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 25 },
  modalTitle: { fontSize: 20, fontWeight: "bold" },
  modalBody: { flex: 1 },
  filterLabel: { fontSize: 16, fontWeight: "700", marginTop: 20, marginBottom: 12 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  catChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0' },
  catChipActive: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  catChipText: { color: '#475569' },
  catChipTextActive: { color: '#fff', fontWeight: 'bold' },
  distanceBar: { flexDirection: 'row', gap: 10, marginTop: 10 },
  distBtn: { padding: 10, backgroundColor: '#f1f5f9', borderRadius: 8, flex: 1, alignItems: 'center' },
  applyBtn: { backgroundColor: "#2563eb", padding: 16, borderRadius: 14, alignItems: "center", marginTop: 20 },
  applyBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});