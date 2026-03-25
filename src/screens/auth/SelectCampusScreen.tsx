import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../theme/colors";
const colors = theme.colors;

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

// Mock school list (replace later with real list / API)
const SCHOOLS = [
  "University of Sto. Tomas",
  "Ateneo de Manila University",
  "De La Salle University",
  "University of the Philippines Diliman",
  "Far Eastern University",
  "Mapua University",
  "University of San Carlos",
  "Silliman University",
  "Polytechnic University of the Philippines",
];

export default function SelectCampusScreen({ navigation }: any) {
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const cardWidth = useMemo(() => {
    const max = 420;
    const w = Math.min(max, SCREEN_W - 40);
    return Math.max(320, w);
  }, []);

  const proceedEnabled = !!selected;

  return (
    <View style={styles.page}>
      <View style={styles.centerWrap}>
        <View style={[styles.card, { width: cardWidth }]}>
          {/* logo */}
          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}>
              <Ionicons name="school-outline" size={34} color={colors.dark} />
            </View>
          </View>

          <Text style={styles.title}>
            Select Your <Text style={styles.accent}>CAMPUS</Text>
          </Text>
          <Text style={styles.subtitle}>Choose your school to continue</Text>

          <Text style={styles.label}>University / College</Text>

          {/* dropdown */}
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.85}
            onPress={() => setOpen((v) => !v)}
          >
            <Text style={[styles.dropdownText, !selected && { color: "#9CA3AF" }]}>
              {selected ?? "Select your university"}
            </Text>
            <Ionicons name={open ? "chevron-up" : "chevron-down"} size={16} color="#6B7280" />
          </TouchableOpacity>

          {open ? (
            <View style={styles.dropdownListWrap}>
              <ScrollView style={styles.dropdownList} showsVerticalScrollIndicator>
                {SCHOOLS.map((s) => {
                  const isActive = s === selected;
                  return (
                    <TouchableOpacity
                      key={s}
                      style={[styles.optionRow, isActive && styles.optionRowActive]}
                      onPress={() => {
                        setSelected(s);
                        setOpen(false);
                      }}
                      activeOpacity={0.85}
                    >
                      <Text style={[styles.optionText, isActive && styles.optionTextActive]}>
                        {s}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.primaryBtn, !proceedEnabled && styles.primaryBtnDisabled]}
            activeOpacity={0.9}
            disabled={!proceedEnabled}
            onPress={() => {
              // Navigate to Landing screen where user can choose Student Login, Apply Now, or Alumni
              navigation.navigate("Landing");
            }}
          >
            <Text style={styles.primaryText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* keep spacing consistent on tall screens */}
      <View style={{ height: Platform.OS === "ios" ? 10 : 18 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F3F4F6" },

  centerWrap: {
    flex: 1,
    minHeight: SCREEN_H,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 24,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },

  logoWrap: { alignItems: "center", marginTop: 6, marginBottom: 10 },
  logoCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },

  title: { textAlign: "center", fontSize: 24, fontWeight: "700", color: "#111827" },
  accent: { color: colors.primary },
  subtitle: { textAlign: "center", fontSize: 12.5, color: "#6B7280", marginTop: 6 },

  label: { marginTop: 16, fontSize: 12.5, fontWeight: "600", color: "#111827" },

  dropdown: {
    marginTop: 8,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownText: { fontSize: 13, color: "#111827", fontWeight: "600" },

  dropdownListWrap: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    maxHeight: 220,
  },
  dropdownList: { maxHeight: 220 },

  optionRow: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  optionRowActive: { backgroundColor: "#FFF7ED" },
  optionText: { fontSize: 12.8, color: "#111827" },
  optionTextActive: { fontWeight: "800", color: "#111827" },

  primaryBtn: {
    marginTop: 16,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  primaryText: { fontWeight: "600", color: "#111827", fontSize: 13.5 },
});

