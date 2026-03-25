import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

const { height: SCREEN_H } = Dimensions.get("window");

type ApplicantType = "Freshman" | "Transferee" | "Shiftee" | "Returnee";

export default function ApplicantTypeScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const schoolLevel = route.params?.schoolLevel || "";

  const go = (type: ApplicantType) => {
    nav.navigate("CreateAccount", { applicantType: type, schoolLevel });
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
          <Text style={styles.title}>Select Applicant Type</Text>

          <View style={styles.grid}>
            <Tile title="Freshman" subtitle="First-time enroll" onPress={() => go("Freshman")} />
            <Tile title="Transferee" subtitle="New to campus" onPress={() => go("Transferee")} />
            <Tile title="Shiftee" subtitle="Shift course" onPress={() => go("Shiftee")} />
            <Tile title="Returnee" subtitle="Re-activate LOA" onPress={() => go("Returnee")} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Tile({
  title,
  subtitle,
  onPress,
}: {
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.tile} onPress={onPress} activeOpacity={0.9}>
      <Text style={styles.tileTitle}>{title}</Text>
      <Text style={styles.tileSub}>{subtitle}</Text>
    </TouchableOpacity>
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

  title: { fontSize: 16, fontWeight: "600", color: "#111827", marginBottom: 12 },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },

  tile: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  tileTitle: { fontWeight: "600", color: "#111827" },
  tileSub: { marginTop: 6, fontSize: 12, color: "#6B7280" },
});

