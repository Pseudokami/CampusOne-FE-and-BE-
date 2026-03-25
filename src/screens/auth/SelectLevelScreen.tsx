import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../theme/colors";

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

// School level divisions
const SCHOOL_LEVELS = [
  {
    id: "kindergarten",
    title: "Kindergarten",
    subtitle: "Early childhood education",
    icon: "happy-outline",
  },
  {
    id: "elementary",
    title: "Elementary School",
    subtitle: "Grades 1-6",
    icon: "book-outline",
  },
  {
    id: "juniorhigh",
    title: "Junior High School",
    subtitle: "Grades 7-10",
    icon: "school-outline",
  },
  {
    id: "seniorhigh",
    title: "Senior High School",
    subtitle: "Grades 11-12",
    icon: "library-outline",
  },
  {
    id: "college",
    title: "College",
    subtitle: "Undergraduate programs",
    icon: "graduation-cap-outline",
  },
];

export default function SelectLevelScreen({ navigation }: any) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleContinue = () => {
    if (selected) {
      // Pass the selected level to the next screen
      navigation.navigate("ApplicantType", { schoolLevel: selected });
    }
  };

  const handleBack = () => {
    // Go back to SelectCampus in RootNavigator
    navigation.navigate("SelectCampus");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()} 
            style={styles.backBtn}
          >
            <Ionicons name="chevron-back" size={24} color={colors.dark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select School Level</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Choose your current school level division
        </Text>

        {/* Level Options */}
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {SCHOOL_LEVELS.map((level) => {
            const isSelected = selected === level.id;
            return (
              <TouchableOpacity
                key={level.id}
                style={[
                  styles.levelCard,
                  isSelected && styles.levelCardSelected,
                ]}
                onPress={() => setSelected(level.id)}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.iconCircle,
                  isSelected && styles.iconCircleSelected,
                ]}>
                  <Ionicons
                    name={level.icon as any}
                    size={24}
                    color={isSelected ? "#FFFFFF" : colors.primary}
                  />
                </View>
                <View style={styles.levelInfo}>
                  <Text style={[
                    styles.levelTitle,
                    isSelected && styles.levelTitleSelected,
                  ]}>
                    {level.title}
                  </Text>
                  <Text style={styles.levelSubtitle}>{level.subtitle}</Text>
                </View>
                <View style={[
                  styles.radioOuter,
                  isSelected && styles.radioOuterSelected,
                ]}>
                  {isSelected && (
                    <View style={styles.radioInner} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueBtn,
            !selected && styles.continueBtnDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selected}
          activeOpacity={0.9}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.dark} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.light,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 10 : 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    paddingVertical: 10,
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.dark,
  },
  placeholder: {
    width: 40,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
  },
  scrollView: {
    flex: 1,
  },
  levelCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  levelCardSelected: {
    borderColor: colors.primary,
    backgroundColor: "#FFF7ED",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF7ED",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  iconCircleSelected: {
    backgroundColor: colors.primary,
  },
  levelInfo: {
    flex: 1,
  },
  levelTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.dark,
  },
  levelTitleSelected: {
    color: colors.primary,
  },
  levelSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: Platform.OS === "ios" ? 0 : 20,
    gap: 8,
  },
  continueBtnDisabled: {
    opacity: 0.5,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.dark,
  },
});

