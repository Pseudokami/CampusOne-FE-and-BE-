import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import Card from "../../components/Card";

type Subject = {
  id: string;
  title: string;
  code: string;
  day: string;
  time: string;
  prof: string;
  slots: string;
  units: number;
};

const MOCK: Subject[] = [
  { id: "1", title: "Software Engineering 2", code: "CS401", day: "Mon", time: "1:00 PM", prof: "Prof. Smith", slots: "15 / 40 slots available", units: 3 },
  { id: "2", title: "Software Engineering 1", code: "CS201", day: "Thu", time: "2:00 PM", prof: "Dr. Brown", slots: "12 / 40 slots available", units: 3 },
  { id: "3", title: "Statistics Essentials for Analytics", code: "MATH301", day: "Tue", time: "9:00 AM", prof: "Dr. Johnson", slots: "8 / 35 slots available", units: 3 },
];

export default function SubjectSearchScreen() {
  const nav = useNavigation<any>();
  const [q, setQ] = useState("");

  const data = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return MOCK;
    return MOCK.filter((x) => (x.title + x.code + x.prof).toLowerCase().includes(s));
  }, [q]);

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.dispatch(DrawerActions.openDrawer())}>
          <Ionicons name="menu" size={22} color="white" />
        </TouchableOpacity>

        <Text style={styles.topTitle}>
          <Text style={{ color: colors.primary, fontWeight: "900" }}>CAMPUS</Text>{" "}
          <Text style={{ color: "white", fontWeight: "900" }}>Portal</Text>
        </Text>

        <View style={styles.topIcons}>
          <Ionicons name="search" size={18} color="white" />
          <View style={{ width: 14 }} />
          <View>
            <Ionicons name="notifications" size={18} color="white" />
            <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
          </View>
          <View style={{ width: 14 }} />
          <Ionicons name="cart-outline" size={18} color="white" />
        </View>
      </View>

      <View style={{ padding: 14 }}>
        <Card>
          <Text style={styles.h1}>Welcome Username</Text>
          <Text style={styles.sub}>Find and enroll in your subjects</Text>

          <View style={styles.searchRow}>
            <Ionicons name="search" size={16} color="#6B7280" />
            <TextInput
              value={q}
              onChangeText={setQ}
              placeholder="Search subjects..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
          </View>

          <View style={styles.filterRow}>
            <Ionicons name="funnel-outline" size={16} color="#6B7280" />
            <Text style={styles.filterText}>All Departments</Text>
            <Ionicons name="chevron-down" size={16} color="#6B7280" style={{ marginLeft: "auto" }} />
          </View>

          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Available Subjects</Text>
            <Text style={styles.sectionMeta}>{data.length} results</Text>
          </View>
        </Card>

        <FlatList
          data={data}
          keyExtractor={(x) => x.id}
          contentContainerStyle={{ paddingTop: 10, paddingBottom: 30 }}
          renderItem={({ item }) => <SubjectCard item={item} />}
        />
      </View>
    </View>
  );
}

function SubjectCard({ item }: { item: Subject }) {
  return (
    <Card style={{ marginBottom: 10 }}>
      <View style={styles.subjectTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.subjectTitle}>{item.title}</Text>
          <Text style={styles.subjectCode}>{item.code}</Text>

          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={14} color="#6B7280" />
            <Text style={styles.metaText}>{item.day}</Text>

            <Ionicons name="time-outline" size={14} color="#6B7280" style={{ marginLeft: 10 }} />
            <Text style={styles.metaText}>{item.time}</Text>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="person-outline" size={14} color="#6B7280" />
            <Text style={styles.metaText}>{item.prof}</Text>
          </View>

          <View style={styles.metaRow}>
            <Ionicons name="people-outline" size={14} color="#6B7280" />
            <Text style={styles.metaText}>{item.slots}</Text>
          </View>
        </View>

        <View style={{ alignItems: "flex-end", justifyContent: "space-between" }}>
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.9}>
            <Ionicons name="add" size={18} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.units}>{item.units}</Text>
        </View>
      </View>

      <Text style={styles.unitsLabel}>Units</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F3F4F6" },

  topBar: {
    height: 56,
    backgroundColor: "#0B0F14",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: { fontSize: 13.5 },
  topIcons: { flexDirection: "row", alignItems: "center" },
  badge: {
    position: "absolute",
    right: -8,
    top: -6,
    backgroundColor: "#EF4444",
    borderRadius: 999,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "white", fontSize: 10, fontWeight: "900" },

  h1: { fontSize: 16, fontWeight: "900", color: "#111827" },
  sub: { marginTop: 4, color: "#6B7280", fontSize: 12.5 },

  searchRow: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  searchInput: { flex: 1, color: "#111827", fontSize: 13 },

  filterRow: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  filterText: { color: "#111827", fontWeight: "700", fontSize: 12.8 },

  sectionHead: { marginTop: 12, flexDirection: "row", justifyContent: "space-between" },
  sectionTitle: { fontWeight: "900", color: "#111827" },
  sectionMeta: { color: "#6B7280", fontSize: 12.5 },

  subjectTop: { flexDirection: "row", gap: 10 },
  subjectTitle: { fontWeight: "900", color: "#111827" },
  subjectCode: { color: "#6B7280", marginTop: 2, fontSize: 12.2 },

  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  metaText: { marginLeft: 6, color: "#374151", fontSize: 12.5 },

  addBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  units: { fontWeight: "900", color: "#111827", fontSize: 14 },
  unitsLabel: { color: "#6B7280", fontSize: 12.2, marginTop: 6 },
});

