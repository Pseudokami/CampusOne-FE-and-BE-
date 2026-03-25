import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { colors } from "../../theme/colors";
import Card from "../../components/Card";

export default function MyCoursesScreen() {
  const nav = useNavigation<any>();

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

        <Ionicons name="notifications-outline" size={18} color="white" />
      </View>

      <View style={{ padding: 14 }}>
        <Text style={styles.h1}>My Courses</Text>
        <Text style={styles.sub}>Currently enrolled courses</Text>

        <Card>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryLabel}>Total Courses</Text>
              <Text style={styles.summaryValue}>1</Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.summaryLabel}>Total Units</Text>
              <Text style={styles.summaryValue}>3</Text>
            </View>
          </View>

          <View style={styles.courseCard}>
            <View style={{ flex: 1 }}>
              <View style={styles.courseTop}>
                <Text style={styles.courseTitle}>Software Engineering 2</Text>
                {/* changed here */}
                <View style={styles.badgePill}>
                  <Text style={styles.badgeText}>In Progress</Text>
                </View>
              </View>

              <Text style={styles.courseCode}>CS401</Text>

              <View style={styles.metaRow}>
                <Ionicons name="time-outline" size={14} color="#6B7280" />
                <Text style={styles.metaText}>Mon 1:00 PM</Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons name="person-outline" size={14} color="#6B7280" />
                <Text style={styles.metaText}>Prof. Smith</Text>
              </View>
            </View>

            <TouchableOpacity>
              <Ionicons name="trash-outline" size={18} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </Card>

        <View style={styles.toast}>
          <Ionicons name="checkmark-circle" size={16} color="#10B981" />
          <Text style={styles.toastText}>Enrollment submitted successfully!</Text>
        </View>
      </View>
    </View>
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

  h1: { fontSize: 18, fontWeight: "900", color: "#111827" },
  sub: { marginTop: 4, color: "#6B7280", fontSize: 12.5, marginBottom: 12 },

  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  summaryLabel: { color: "#6B7280", fontSize: 12.2, fontWeight: "700" },
  summaryValue: { color: "#111827", fontSize: 18, fontWeight: "900", marginTop: 4 },

  courseCard: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  courseTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  courseTitle: { fontWeight: "900", color: "#111827" },
  courseCode: { color: "#6B7280", fontSize: 12.2, marginTop: 2 },

  badgePill: {
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontWeight: "900", color: "#111827", fontSize: 11.5 },

  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  metaText: { marginLeft: 6, color: "#374151", fontSize: 12.5 },

  toast: {
    marginTop: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  toastText: { color: "#374151", fontSize: 12.5, fontWeight: "700" },
});

