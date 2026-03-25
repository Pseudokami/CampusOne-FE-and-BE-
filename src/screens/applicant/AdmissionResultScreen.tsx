import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

const { height: SCREEN_H } = Dimensions.get("window");

export default function AdmissionResultScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const applicantType = route.params?.applicantType ?? "Freshman";

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>
        <Text style={styles.topTitle}>
          <Text style={styles.campusText}>CAMPUS</Text> Portal
        </Text>
        <Ionicons name="notifications-outline" size={20} color="white" />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.h1}>Admission Result</Text>

          {/* Accepted banner */}
          <View style={styles.acceptedBox}>
            <Ionicons name="checkmark-circle" size={28} color="#16A34A" />
            <Text style={styles.acceptedText}>Accepted</Text>
          </View>

          {/* NOA card */}
          <View style={styles.subCard}>
            <Text style={styles.subCardTitle}>Notice of Admission (NOA)</Text>

            <View style={styles.twoCol}>
              <Text style={styles.k}>Program:</Text>
              <Text style={styles.v}>BS Computer Science</Text>

              <Text style={styles.k}>Campus:</Text>
              <Text style={styles.v}>Blessed Pier Giorgio Frassati</Text>

              <Text style={styles.k}>Acceptance Date:</Text>
              <Text style={styles.v}>March 1, 2026</Text>
            </View>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.9}>
                <Ionicons name="eye-outline" size={16} color={colors.primary} />
                <Text style={styles.outlineText}> View NOA</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9}>
                <Ionicons name="download-outline" size={16} color="#111827" />
                <Text style={styles.primaryText}> Download PDF</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Exam Permit card */}
          <View style={styles.subCard}>
            <Text style={styles.subCardTitle}>Exam Test Permit</Text>

            <View style={styles.twoCol}>
              <Text style={styles.k}>Exam Date:</Text>
              <Text style={styles.v}>March 15, 2026</Text>

              <Text style={styles.k}>Venue:</Text>
              <Text style={styles.v}>Building A, Room 301</Text>

              <Text style={styles.k}>Permit Number:</Text>
              <Text style={styles.v}>2026-CS-001234</Text>
            </View>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.9}>
                <Ionicons name="eye-outline" size={16} color={colors.primary} />
                <Text style={styles.outlineText}> View Permit</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.9}>
                <Ionicons name="download-outline" size={16} color="#111827" />
                <Text style={styles.primaryText}> Download PDF</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.note}>
            <Text style={styles.noteText}>
              Applicant Type: <Text style={{ fontWeight: "600" }}>{String(applicantType)}</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#E5E7EB" },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    minHeight: SCREEN_H - 56,
  },
  topBar: {
    height: 56,
    backgroundColor: "#0B0F14",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: { color: "white", fontWeight: "900" },
  campusText: { color: colors.primary },

  card: {
    backgroundColor: "#FFFFFF",
    margin: 14,
    borderRadius: 14,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  h1: { fontSize: 16, fontWeight: "600", color: "#111827", marginBottom: 12 },

  acceptedBox: {
    backgroundColor: "#ECFDF5",
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  acceptedText: { fontSize: 18, fontWeight: "600", color: "#16A34A" },

  subCard: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#FFFFFF",
  },
  subCardTitle: { fontWeight: "600", color: "#111827", marginBottom: 10 },

  twoCol: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 8,
  },
  k: { width: "45%", color: "#6B7280", fontSize: 12.2, fontWeight: "800" },
  v: { width: "55%", color: "#111827", fontSize: 12.2, fontWeight: "700" },

  btnRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  outlineBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  outlineText: { fontWeight: "600", color: colors.primary },

  primaryBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  primaryText: { fontWeight: "600", color: "#111827" },

  note: { marginTop: 10, alignItems: "center" },
  noteText: { color: "#6B7280", fontSize: 12.2 },

  dashboardBtn: {
    marginTop: 16,
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  dashboardBtnText: { fontWeight: "600", color: "#111827", fontSize: 15 },
});
