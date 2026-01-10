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
  SafeAreaView,
} from "react-native";
import {
  Search,
  Filter,
  SlidersHorizontal,
  MapPin,
  Clock,
  Star,
  X,
  Zap,
  DollarSign,
  ChevronDown,
  Check,
  Briefcase,
  Users,
} from "lucide-react-native";

const { height, width } = Dimensions.get("window");

// --- MOCK DATA ---
const RECOMMENDED_JOBS = [
  {
    id: "1",
    title: "Kitchen Sink Installation",
    description: "Need a professional plumber to install a new kitchen sink with garbage disposal. Must have experience with modern fixtures.",
    client: { name: "Sarah Wilson", rating: 4.8, jobs: 12 },
    budget: { min: 150, max: 250, type: "fixed" },
    location: "San Francisco, CA",
    distance: 2,
    skills: ["Plumbing", "Installation"],
    postedAt: "2 hours ago",
    proposals: 5,
    matchScore: 95,
    isUrgent: true,
    category: "Plumbing",
  },
  {
    id: "2",
    title: "Electrical Panel Upgrade",
    description: "Looking for licensed electrician to upgrade 100A panel to 200A. Must pull permits and pass inspection.",
    client: { name: "Mike Johnson", rating: 4.9, jobs: 28 },
    budget: { min: 2000, max: 3500, type: "fixed" },
    location: "Oakland, CA",
    distance: 8,
    skills: ["Electrical", "Panel Upgrade"],
    postedAt: "5 hours ago",
    proposals: 8,
    matchScore: 88,
    category: "Electrical",
  },
];

const ALL_JOBS = [
  ...RECOMMENDED_JOBS,
  {
    id: "5",
    title: "Ceiling Fan Installation",
    description: "Need electrician to install 3 ceiling fans in bedrooms. Wiring already in place.",
    client: { name: "Lisa Chen", rating: 4.6, jobs: 5 },
    budget: { min: 75, max: 150, type: "hourly" },
    location: "Palo Alto, CA",
    distance: 20,
    skills: ["Electrical", "Installation"],
    postedAt: "3 days ago",
    proposals: 9,
    category: "Electrical",
  },
];

const CATEGORIES = ["All Categories", "Plumbing", "Electrical", "HVAC", "Carpentry", "Painting"];
const JOB_TYPES = ["All Types", "On-site", "Remote"];
const DISTANCES = [5, 10, 15, 25, 50, 100];

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("recommended");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null); // State for Details

  const [category, setCategory] = useState("All Categories");
  const [jobType, setJobType] = useState("All Types");
  const [distance, setDistance] = useState(25);
  const [activePicker, setActivePicker] = useState<"category" | "jobType" | null>(null);

  const filteredJobs = useMemo(() => {
    let list = activeTab === "recommended" ? [...RECOMMENDED_JOBS] : [...ALL_JOBS];
    if (searchQuery) {
      list = list.filter((j) => j.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return list;
  }, [searchQuery, activeTab]);

  // --- MODAL COMPONENTS ---

  const DetailsModal = () => (
    <Modal visible={!!selectedJob} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { height: height * 0.85 }]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Job Details</Text>
            <TouchableOpacity onPress={() => setSelectedJob(null)}>
              <X size={24} color="#0f172a" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <Text style={[styles.jobTitle, { fontSize: 22 }]}>{selectedJob?.title}</Text>
              {selectedJob?.isUrgent && (
                <View style={styles.urgentBadge}>
                  <Zap size={12} color="#ea580c" fill="#ea580c" />
                  <Text style={styles.urgentText}>Urgent</Text>
                </View>
              )}
            </View>

            <View style={styles.detailsMetaRow}>
              <View style={styles.metaItem}>
                <MapPin size={16} color="#64748b" />
                <Text style={styles.metaText}>{selectedJob?.location}</Text>
              </View>
              <View style={styles.metaItem}>
                <Clock size={16} color="#64748b" />
                <Text style={styles.metaText}>Posted {selectedJob?.postedAt}</Text>
              </View>
            </View>

            <View style={styles.detailsPricingCard}>
              <View>
                <Text style={styles.detailsLabel}>Budget</Text>
                <Text style={styles.detailsValue}>${selectedJob?.budget.min} - ${selectedJob?.budget.max}</Text>
              </View>
              <View style={styles.dividerVertical} />
              <View>
                <Text style={styles.detailsLabel}>Type</Text>
                <Text style={styles.detailsValue}>{selectedJob?.budget.type === 'fixed' ? 'Fixed Price' : 'Hourly'}</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionFull}>{selectedJob?.description}</Text>

            <Text style={styles.sectionTitle}>Required Skills</Text>
            <View style={styles.skillWrap}>
              {selectedJob?.skills.map((skill: string) => (
                <View key={skill} style={styles.distChip}>
                  <Text style={styles.distText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.clientDetailsCard}>
              <Text style={styles.sectionTitle}>About Client</Text>
              <Text style={styles.clientName}>{selectedJob?.client.name}</Text>
              <View style={styles.detailsMetaRow}>
                <Star size={14} color="#eab308" fill="#eab308" />
                <Text style={styles.clientMetaText}>{selectedJob?.client.rating} Rating • {selectedJob?.client.jobs} jobs posted</Text>
              </View>
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.submitFilter} onPress={() => alert("Application Sent!")}>
            <Text style={styles.submitFilterText}>Submit Proposal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const PickerModal = ({ title, options, selected, onSelect, visible }: any) => (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.pickerOverlay}>
        <View style={styles.pickerContent}>
          <Text style={styles.pickerTitle}>{title}</Text>
          {options.map((opt: string) => (
            <TouchableOpacity key={opt} style={styles.pickerItem} onPress={() => onSelect(opt)}>
              <Text style={[styles.pickerItemText, selected === opt && styles.activePickerItemText]}>{opt}</Text>
              {selected === opt && <Check size={18} color="#2563eb" />}
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={() => setActivePicker(null)} style={styles.pickerClose}>
            <Text style={styles.pickerCloseText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.paddingBox}>
        <Text style={styles.pageTitle}>Browse Jobs</Text>
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Search size={18} color="#64748b" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search jobs..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterTrigger} onPress={() => setIsFilterOpen(true)}>
            <Filter size={20} color="#0f172a" />
          </TouchableOpacity>
        </View>

        <View style={styles.tabsContainer}>
          {["recommended", "all"].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setActiveTab(t)}
              style={[styles.tab, activeTab === t && styles.activeTab]}
            >
              <Text style={[styles.tabText, activeTab === t && styles.activeTabText]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredJobs.map(job => (
          <View key={job.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <View style={styles.titleRow}>
                  <Text style={styles.jobTitle} numberOfLines={1}>{job.title}</Text>
                  {job.isUrgent && (
                    <View style={styles.urgentBadge}>
                      <Zap size={10} color="#ea580c" fill="#ea580c" />
                      <Text style={styles.urgentText}>Urgent</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.clientMeta}>{job.client.name} • ⭐ {job.client.rating}</Text>
              </View>
              <View style={styles.matchBadge}><Text style={styles.matchText}>{job.matchScore || 80}% Match</Text></View>
            </View>
            <Text style={styles.description} numberOfLines={2}>{job.description}</Text>
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <DollarSign size={14} color="#0f172a" />
                <Text style={styles.priceText}>${job.budget.min}-${job.budget.max}</Text>
              </View>
              <View style={styles.metaItem}>
                <MapPin size={14} color="#64748b" />
                <Text style={styles.metaText}>{job.location}</Text>
              </View>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.proposals}>{job.proposals} proposals</Text>
              <TouchableOpacity
                style={styles.applyBtn}
                onPress={() => setSelectedJob(job)} // Here is the fix
              >
                <Text style={styles.applyBtnText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* MODALS */}
      <DetailsModal />

      <Modal visible={isFilterOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setIsFilterOpen(false)}><X size={24} color="#0f172a" /></TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.label}>Category</Text>
              <TouchableOpacity style={styles.dropdown} onPress={() => setActivePicker("category")}>
                <Text style={styles.dropdownValue}>{category}</Text>
                <ChevronDown size={18} color="#64748b" />
              </TouchableOpacity>
              <View style={styles.spacer} />
              <Text style={styles.label}>Distance (Miles)</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.distanceRow}>
                {DISTANCES.map(d => (
                  <TouchableOpacity
                    key={d}
                    onPress={() => setDistance(d)}
                    style={[styles.distChip, distance === d && styles.activeDistChip]}
                  >
                    <Text style={[styles.distText, distance === d && styles.activeDistText]}>{d} mi</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <View style={styles.spacer} />
              <Text style={styles.label}>Job Type</Text>
              <TouchableOpacity style={styles.dropdown} onPress={() => setActivePicker("jobType")}>
                <Text style={styles.dropdownValue}>{jobType}</Text>
                <ChevronDown size={18} color="#64748b" />
              </TouchableOpacity>
            </ScrollView>
            <TouchableOpacity style={styles.submitFilter} onPress={() => setIsFilterOpen(false)}>
              <Text style={styles.submitFilterText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
        <PickerModal
          title="Select Category"
          options={CATEGORIES}
          selected={category}
          visible={activePicker === "category"}
          onSelect={(val: string) => { setCategory(val); setActivePicker(null); }}
        />
        <PickerModal
          title="Select Job Type"
          options={JOB_TYPES}
          selected={jobType}
          visible={activePicker === "jobType"}
          onSelect={(val: string) => { setJobType(val); setActivePicker(null); }}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  paddingBox: { padding: 16 },
  pageTitle: { fontSize: 24, fontWeight: "bold", color: "#0f172a", marginBottom: 12 },
  searchRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  searchBar: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#fff", paddingHorizontal: 12, height: 44, borderRadius: 10, borderWidth: 1, borderColor: "#e2e8f0" },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16 },
  filterTrigger: { width: 44, height: 44, backgroundColor: "#fff", borderRadius: 10, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#e2e8f0" },
  tabsContainer: { flexDirection: "row", backgroundColor: "#e2e8f0", padding: 4, borderRadius: 10 },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
  activeTab: { backgroundColor: "#fff" },
  tabText: { fontWeight: "600", color: "#64748b" },
  activeTabText: { color: "#0f172a" },
  listContainer: { padding: 16 },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#e2e8f0" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: 'wrap' },
  jobTitle: { fontSize: 16, fontWeight: "bold", color: "#0f172a", maxWidth: width * 0.6 },
  urgentBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#fff7ed", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  urgentText: { color: "#ea580c", fontSize: 10, fontWeight: "bold" },
  matchBadge: { backgroundColor: "#eff6ff", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  matchText: { color: "#2563eb", fontSize: 11, fontWeight: "bold" },
  clientMeta: { fontSize: 13, color: "#64748b", marginTop: 2 },
  description: { fontSize: 14, color: "#475569", lineHeight: 20, marginVertical: 10 },
  metaRow: { flexDirection: "row", gap: 16, marginBottom: 12 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  metaText: { fontSize: 12, color: "#64748b" },
  priceText: { fontSize: 13, fontWeight: "bold", color: "#0f172a" },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: "#f1f5f9", paddingTop: 12 },
  proposals: { fontSize: 12, color: "#94a3b8" },
  applyBtn: { backgroundColor: "#0f172a", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  applyBtnText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: "bold" },
  label: { fontSize: 15, fontWeight: "bold", marginBottom: 10 },
  dropdown: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, backgroundColor: "#f8fafc", borderRadius: 12, borderWidth: 1, borderColor: "#e2e8f0" },
  dropdownValue: { color: "#0f172a" },
  spacer: { height: 24 },
  distanceRow: { gap: 10 },
  distChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: "#f1f5f9", borderWidth: 1, borderColor: "#e2e8f0", marginRight: 8 },
  activeDistChip: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  distText: { color: "#64748b", fontWeight: "600", fontSize: 12 },
  activeDistText: { color: "#fff" },
  submitFilter: { backgroundColor: "#0f172a", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 10 },
  submitFilterText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  pickerOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  pickerContent: { width: width * 0.8, backgroundColor: "#fff", borderRadius: 20, padding: 20 },
  pickerTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  pickerItem: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "#f1f5f9" },
  pickerItemText: { fontSize: 16, color: "#475569" },
  activePickerItemText: { color: "#2563eb", fontWeight: "bold" },
  pickerClose: { marginTop: 15, alignItems: "center" },
  pickerCloseText: { color: "#ef4444", fontWeight: "bold" },

  // --- DETAIL MODAL STYLES ---
  detailsMetaRow: { flexDirection: 'row', gap: 15, marginTop: 10, alignItems: 'center' },
  detailsPricingCard: { flexDirection: 'row', backgroundColor: '#f8fafc', padding: 16, borderRadius: 12, marginVertical: 20, justifyContent: 'space-around', alignItems: 'center' },
  detailsLabel: { fontSize: 12, color: '#64748b', textTransform: 'uppercase', marginBottom: 4 },
  detailsValue: { fontSize: 16, fontWeight: 'bold', color: '#0f172a' },
  dividerVertical: { width: 1, height: 30, backgroundColor: '#e2e8f0' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a', marginTop: 15, marginBottom: 10 },
  descriptionFull: { fontSize: 15, color: '#475569', lineHeight: 24 },
  skillWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  clientDetailsCard: { padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', marginTop: 20, backgroundColor: '#fff' },
  clientName: { fontSize: 16, fontWeight: 'bold', color: '#0f172a' },
  clientMetaText: { fontSize: 14, color: '#64748b', marginLeft: 5 }
});