import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

const { height: SCREEN_H } = Dimensions.get("window");

type Status = "Not Uploaded" | "Approved" | "Submitted";

type ReqItem = {
  id: string;
  title: string;
  status: Status;
  note: string; // e.g. "PDF/JPG, max 5MB"
  action: "Upload" | "Replace";
};

export default function DocumentCenterScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const applicantType = route.params?.applicantType ?? "Freshman";

  const [items, setItems] = useState<ReqItem[]>(() => buildRequirements(applicantType));

  const tagColor = useMemo(() => {
    // small tag under "Document Center" like screenshot (Transferee pill)
    if (applicantType === "Transferee") return colors.primary;
    return colors.primary;
  }, [applicantType]);

  const updateItem = (id: string) => {
    // Frontend-only mock: toggle Not Uploaded -> Submitted -> Approved
    setItems((prev) =>
      prev.map((x) => {
        if (x.id !== id) return x;

        if (x.status === "Not Uploaded") return { ...x, status: "Submitted", action: "Replace" };
        if (x.status === "Submitted") return { ...x, status: "Approved", action: "Replace" };
        return x;
      })
    );
  };

  return (
    <View style={styles.page}>
      {/* top bar */}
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
          <Text style={styles.h1}>Document Center</Text>
          <Text style={styles.sub}>Upload required documents</Text>

          <View style={[styles.typePill, { backgroundColor: tagColor }]}>
            <Text style={styles.typePillText}>{String(applicantType)}</Text>
          </View>

          <View style={{ marginTop: 10 }}>
            {items.map((x) => (
              <View key={x.id} style={styles.reqCard}>
                <Text style={styles.reqTitle}>{x.title}</Text>

                <View style={styles.statusRow}>
                  <StatusChip status={x.status} />
                </View>

                <Text style={styles.reqNote}>{x.note}</Text>

                <TouchableOpacity
                  style={styles.primaryBtn}
                  activeOpacity={0.9}
                  onPress={() => updateItem(x.id)}
                >
                  <Ionicons
                    name={x.action === "Upload" ? "cloud-upload-outline" : "refresh-outline"}
                    size={16}
                    color="#111827"
                  />
                  <Text style={styles.primaryText}> {x.action}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.secondaryBtn}
            activeOpacity={0.9}
            onPress={() => nav.navigate("AdmissionResult", { applicantType })}
          >
            <Text style={styles.secondaryText}>View Admission Result</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function StatusChip({ status }: { status: Status }) {
  const { bg, fg, icon } =
    status === "Approved"
      ? { bg: "#DCFCE7", fg: "#166534", icon: "checkmark-circle" as const }
      : status === "Submitted"
      ? { bg: "#DBEAFE", fg: "#1D4ED8", icon: "time" as const }
      : { bg: "#E5E7EB", fg: "#374151", icon: "alert-circle" as const };

  return (
    <View style={[styles.chip, { backgroundColor: bg }]}>
      <Ionicons name={icon} size={14} color={fg} />
      <Text style={[styles.chipText, { color: fg }]}>{status}</Text>
    </View>
  );
}

function buildRequirements(applicantType: string): ReqItem[] {
  // Based on your note: transferee uses Transfer Credentials, freshmen uses Form 137 etc.
  // Frontend-only mock list (you can later make it dynamic from backend).
  if (applicantType === "Transferee") {
    return [
      { id: "r1", title: "Form 138 (Report Card)", status: "Not Uploaded", note: "PDF/JPG, max 5MB", action: "Upload" },
      { id: "r2", title: "Birth Certificate (PSA)", status: "Approved", note: "PDF/JPG, max 5MB", action: "Replace" },
      { id: "r3", title: "2×2 ID Picture", status: "Submitted", note: "PDF/JPG, max 5MB", action: "Replace" },
    ];
  }

  return [
    { id: "r1", title: "Form 137", status: "Not Uploaded", note: "PDF/JPG, max 5MB", action: "Upload" },
    { id: "r2", title: "Birth Certificate (PSA)", status: "Approved", note: "PDF/JPG, max 5MB", action: "Replace" },
    { id: "r3", title: "2×2 ID Picture", status: "Submitted", note: "PDF/JPG, max 5MB", action: "Replace" },
  ];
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

  h1: { fontSize: 16, fontWeight: "600", color: "#111827" },
  sub: { marginTop: 4, color: "#6B7280", fontSize: 12.5 },

  typePill: {
    alignSelf: "flex-start",
    marginTop: 10,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  typePillText: { fontWeight: "600", color: "#111827", fontSize: 12 },

  reqCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  reqTitle: { fontWeight: "600", color: "#111827" },

  statusRow: { marginTop: 8, flexDirection: "row", alignItems: "center" },

  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipText: { fontWeight: "600", fontSize: 12 },

  reqNote: { marginTop: 8, color: "#6B7280", fontSize: 12.2 },

  primaryBtn: {
    marginTop: 10,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryText: { fontWeight: "600", color: "#111827" },

  secondaryBtn: {
    marginTop: 8,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { fontWeight: "600", color: "#111827" },
});
